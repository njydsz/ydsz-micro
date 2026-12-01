/**
 * WebSocket 连接底层：生命周期 / 重连退避 / 心跳 / 消息分发
 *
 * <p>从 use-websocket.ts 抽出的关注点，仅供同目录 use-websocket.ts 组装使用：
 * <ul>
 *   <li>WebSocket 实例生命周期（connectInternal / disconnect / reconnect）</li>
 *   <li>指数退避重连调度（带 ±20% 随机抖动、后台降频）</li>
 *   <li>心跳 Ping/Pong 检测与僵死连接强制断开</li>
 *   <li>消息解析与按 type 分发、connect() Promise resolver 队列</li>
 * </ul>
 *
 * @path comm/effects/notification/src/websocket-connection.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { createLogger } from '@ydsz-core/shared/utils';

import { buildWsUrl, calculateBackoffDelay } from './websocket-state';
import type { UseWebSocketOptions, WebSocketState } from './websocket-state';

/** 模块级日志器 */
const logger = createLogger('useWebSocket');

/** WebSocket 连接控制器（由 useWebSocket 组装并对外暴露） */
export interface WebSocketConnection {
  /** 手动连接（返回 Promise，首次连接成功后 resolve） */
  connect: () => Promise<void>;
  /** 内部连接逻辑（供自动连接与重连调度器使用，不返回 Promise） */
  connectInternal: () => void;
  /** 手动断开连接（幂等） */
  disconnect: () => void;
  /** 手动触发重连：立即断开并重新连接 */
  reconnect: () => Promise<void>;
  /** 发送消息 */
  send: (data: unknown) => boolean;
  /** 当前重连尝试次数（0 表示未在重连中） */
  retryCount: () => number;
  /** 页面可见性变化处理 */
  handleVisibilityChange: () => void;
}

/**
 * 创建 WebSocket 连接控制器
 *
 * @param url - WebSocket URL（相对路径，自动拼接 VITE_GLOB_WS_URL）
 * @param options - Composable 配置选项
 * @param state - 响应式状态容器
 */
export function createWebSocketConnection<T = unknown>(
  url: string,
  options: UseWebSocketOptions<T>,
  state: WebSocketState,
): WebSocketConnection {
  const {
    token,
    protocols,
    reconnectBaseDelay = 1000,
    reconnectMaxDelay = 30_000,
    reconnectDelayBackground = 60_000,
    maxReconnectAttempts = 10,
    heartbeatInterval = 30_000,
    onMessage,
    onTypedMessage,
    onOpen,
    onClose,
    onError,
    onReconnectAttempt,
    onReconnectFailed,
  } = options;

  const { status, connectCount, syncStatus } = state;

  /** WebSocket 实例 */
  let ws: WebSocket | null = null;

  /** 重连次数（当前退避轮次） */
  let reconnectAttempts = 0;

  /** 重连定时器 */
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  /** 心跳定时器 */
  let heartbeatTimer: ReturnType<typeof setInterval> | null = null;

  /** 上次收到 pong 的时间戳 */
  let lastPongTime = 0;

  /** 是否页面可见 */
  let isPageVisible = typeof document === 'undefined' ? true : !document.hidden;

  /** 是否手动断开（手动断开不触发重连） */
  let manualClosed = false;

  /** connect() 等待连接成功的 resolver 队列 */
  const connectResolvers: Array<{ resolve: () => void; reject: (err: unknown) => void }> = [];

  /**
   * 发送心跳
   */
  function sendPing(): void {
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'ping', timestamp: Date.now() }));
    }
  }

  /**
   * 启动心跳检测（含 pong 超时自动断开）
   */
  function startHeartbeat(): void {
    if (heartbeatInterval <= 0) return;
    stopHeartbeat();
    lastPongTime = Date.now();
    heartbeatTimer = setInterval(() => {
      // pong 超时检测：超过 2 倍心跳间隔仍未收到 pong，判定为连接僵死
      if (lastPongTime > 0 && Date.now() - lastPongTime > heartbeatInterval * 2) {
        logger.warn('[WebSocket] Pong timeout, forcing reconnect');
        // 强制关闭触发 onclose -> 重连逻辑
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.close(4001, 'pong-timeout');
        }
        return;
      }
      sendPing();
    }, heartbeatInterval);
  }

  /**
   * 停止心跳检测
   */
  function stopHeartbeat(): void {
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
  }

  /**
   * 解析收到的消息并按 type 分发
   */
  function dispatchMessage(rawData: string): void {
    try {
      const parsed = JSON.parse(rawData) as { type?: string };

      // 心跳回复：更新最后 pong 时间
      if (parsed.type === 'pong') {
        lastPongTime = Date.now();
        return;
      }

      // 按 type 分发
      const eventType = parsed.type;
      if (eventType && onTypedMessage?.[eventType]) {
        onTypedMessage[eventType](parsed);
        return;
      }

      // 默认消息处理器
      if (onMessage) {
        (onMessage as (data: unknown) => void)(parsed);
      }
    } catch {
      // 非 JSON 消息，直接传给默认处理器
      if (onMessage) {
        (onMessage as (data: unknown) => void)(rawData);
      }
    }
  }

  /**
   * 通知所有等待 connect() Promise 的 resolver
   */
  function resolveConnectPromises(): void {
    while (connectResolvers.length > 0) {
      const r = connectResolvers.shift()!;
      r.resolve();
    }
  }

  /**
   * 拒绝所有等待 connect() Promise 的 resolver
   */
  function rejectConnectPromises(err: unknown): void {
    while (connectResolvers.length > 0) {
      const r = connectResolvers.shift()!;
      r.reject(err);
    }
  }

  /**
   * 建立连接
   */
  function connect(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      // 防止重复连接：如果已连接或正在连接，直接 resolve
      if (ws && (ws.readyState === WebSocket.CONNECTING || ws.readyState === WebSocket.OPEN)) {
        resolve();
        return;
      }

      // 注册 resolver
      connectResolvers.push({ resolve, reject });

      manualClosed = false;
      syncStatus('CONNECTING');

      const wsUrl = buildWsUrl(url, token);

      try {
        ws = protocols ? new WebSocket(wsUrl, protocols) : new WebSocket(wsUrl);

        ws.onopen = () => {
          logger.info('[WebSocket] Connected: {}', url);
          syncStatus('OPEN');
          reconnectAttempts = 0;
          connectCount.value++;
          startHeartbeat();
          resolveConnectPromises();
          onOpen?.();
        };

        ws.onmessage = (event: MessageEvent) => {
          dispatchMessage(event.data);
        };

        ws.onerror = (event: Event) => {
          logger.warn('[WebSocket] Error');
          // 错误不直接改状态，等 onclose 处理
          onError?.(event);
        };

        ws.onclose = (event: CloseEvent) => {
          logger.info('[WebSocket] Closed: code={}, reason={}', event.code, event.reason);
          const wasOpen = status.value === 'OPEN';
          syncStatus('CLOSED');
          stopHeartbeat();
          onClose?.(event);

          // 如果从 OPEN 状态断开且非手动关闭，reject 等待中的 promise
          if (wasOpen && !manualClosed) {
            rejectConnectPromises(new Error(`WebSocket closed unexpectedly (code=${event.code})`));
          }

          // 手动断开不重连
          if (manualClosed) return;

          // 超出最大重连次数则放弃
          if (reconnectAttempts >= maxReconnectAttempts) {
            logger.warn(
              '[WebSocket] Max reconnect attempts ({}) reached, giving up',
              maxReconnectAttempts,
            );
            rejectConnectPromises(new Error('Max reconnect attempts exceeded'));
            onReconnectFailed?.();
            return;
          }

          scheduleReconnect();
        };
      } catch (error) {
        logger.error('[WebSocket] Failed to create connection: {}', error);
        syncStatus('CLOSED');
        rejectConnectPromises(error);
        scheduleReconnect();
      }
    });
  }

  /**
   * 指数退避重连调度（带 ±20% 随机抖动）
   */
  function scheduleReconnect(): void {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
    }

    if (reconnectAttempts >= maxReconnectAttempts) {
      syncStatus('CLOSED');
      return;
    }

    syncStatus('RECONNECTING');
    reconnectAttempts++;

    const baseDelay = calculateBackoffDelay(reconnectBaseDelay, reconnectMaxDelay, reconnectAttempts - 1);
    const actualDelay = isPageVisible ? baseDelay : Math.max(baseDelay, reconnectDelayBackground);

    // 触发重连尝试事件
    logger.info(
      '[WebSocket] Reconnecting (attempt {}, delay={}ms, visible={})',
      reconnectAttempts,
      actualDelay,
      isPageVisible,
    );
    onReconnectAttempt?.(reconnectAttempts);

    reconnectTimer = setTimeout(() => {
      // 使用内部连接逻辑，但不需要 Promise
      connectInternal();
    }, actualDelay);
  }

  /**
   * 内部连接逻辑（供重连调度器使用，不返回 Promise）
   */
  function connectInternal(): void {
    if (ws && (ws.readyState === WebSocket.CONNECTING || ws.readyState === WebSocket.OPEN)) {
      return;
    }

    manualClosed = false;
    syncStatus('CONNECTING');

    const wsUrl = buildWsUrl(url, token);

    try {
      ws = protocols ? new WebSocket(wsUrl, protocols) : new WebSocket(wsUrl);

      ws.onopen = () => {
        logger.info('[WebSocket] Connected: {}', url);
        syncStatus('OPEN');
        reconnectAttempts = 0;
        connectCount.value++;
        startHeartbeat();
        resolveConnectPromises();
        onOpen?.();
      };

      ws.onmessage = (event: MessageEvent) => {
        dispatchMessage(event.data);
      };

      ws.onerror = (event: Event) => {
        logger.warn('[WebSocket] Error');
        onError?.(event);
      };

      ws.onclose = (event: CloseEvent) => {
        logger.info('[WebSocket] Closed: code={}, reason={}', event.code, event.reason);
        const wasOpen = status.value === 'OPEN';
        syncStatus('CLOSED');
        stopHeartbeat();
        onClose?.(event);

        if (wasOpen && !manualClosed) {
          rejectConnectPromises(new Error(`WebSocket closed unexpectedly (code=${event.code})`));
        }

        if (manualClosed) return;

        if (reconnectAttempts >= maxReconnectAttempts) {
          logger.warn(
            '[WebSocket] Max reconnect attempts ({}) reached, giving up',
            maxReconnectAttempts,
          );
          rejectConnectPromises(new Error('Max reconnect attempts exceeded'));
          onReconnectFailed?.();
          return;
        }

        scheduleReconnect();
      };
    } catch (error) {
      logger.error('[WebSocket] Failed to create connection: {}', error);
      syncStatus('CLOSED');
      scheduleReconnect();
    }
  }

  /**
   * 手动断开连接（幂等）
   */
  function disconnect(): void {
    manualClosed = true;

    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }

    stopHeartbeat();

    if (ws) {
      // 清除所有处理器，防止 onclose 时触发回调导致重连
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      // 仅对已连接或连接中的 socket 执行 close
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close(1000, 'manual-disconnect');
      }
      ws = null;
    }

    syncStatus('CLOSED');
    reconnectAttempts = 0;
  }

  /**
   * 手动触发重连：立即断开并重新连接
   */
  function reconnect(): Promise<void> {
    // 清除已有重连定时器
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }

    // 关闭现有连接（不设置 manualClosed，因为我们要重连）
    const prevManualClosed = manualClosed;
    manualClosed = false;

    stopHeartbeat();

    if (ws) {
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close(1000, 'manual-reconnect');
      }
      ws = null;
    }

    syncStatus('CLOSED');
    reconnectAttempts = 0;

    // 恢复 manualClosed 状态（应该为 false，因为我们要重连）
    manualClosed = prevManualClosed;

    return connect();
  }

  /**
   * 发送消息
   *
   * @param data - 要发送的数据（自动 JSON 序列化）
   * @returns 是否发送成功
   */
  function send(data: unknown): boolean {
    if (ws?.readyState !== WebSocket.OPEN) {
      logger.warn('[WebSocket] Cannot send: connection not open (status={})', status.value);
      return false;
    }

    try {
      const payload = typeof data === 'string' ? data : JSON.stringify(data);
      ws.send(payload);
      return true;
    } catch (error) {
      logger.error('[WebSocket] Send failed: {}', error);
      return false;
    }
  }

  /**
   * 页面可见性变化处理
   */
  function handleVisibilityChange(): void {
    if (typeof document === 'undefined') return;
    isPageVisible = !document.hidden;

    if (!document.hidden && status.value === 'CLOSED' && !manualClosed && !reconnectTimer) {
      // 页面恢复且连接断开：立即重新连接
      reconnectAttempts = 0;
      connectInternal();
    }
  }

  return {
    connect,
    connectInternal,
    disconnect,
    reconnect,
    send,
    retryCount: () => reconnectAttempts,
    handleVisibilityChange,
  };
}
