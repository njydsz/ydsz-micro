/**
 * WebSocket 连接状态与共享契约
 *
 * <p>从 use-websocket.ts 抽出的关注点：
 * <ul>
 *   <li>对外契约类型（WebSocketStatus / ConnectionStatus / UseWebSocketOptions / UseWebSocketReturn）</li>
 *   <li>双状态 ref 同步（大写兼容态 + 小写实态）</li>
 *   <li>退避延迟计算与 WS URL 构造等纯函数</li>
 * </ul>
 *
 * @path comm/effects/notification/src/websocket-state.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import type { ComputedRef, Ref } from 'vue';
import { computed, ref } from 'vue';

/** WebSocket 连接状态（大写，兼容旧版 API） */
export type WebSocketStatus = 'CLOSED' | 'CONNECTING' | 'OPEN' | 'RECONNECTING';

/** 小写连接状态（新版 API，用于 connectionStatus ref） */
export type ConnectionStatus = 'connecting' | 'open' | 'closing' | 'closed' | 'reconnecting';

/** 消息处理器类型 */
type MessageHandler<T> = (data: T) => void;

/** Composable 配置选项 */
export interface UseWebSocketOptions<T = unknown> {
  /** 是否自动连接（组件挂载时），默认 true */
  autoConnect?: boolean;
  /** 自定义鉴权令牌（不传则尝试从 authStore 取） */
  token?: string;
  /** 子协议（如 'v1.chat'） */
  protocols?: string[];
  /** 重连基础延迟（ms），默认 1000 */
  reconnectBaseDelay?: number;
  /** 重连最大延迟（ms），默认 30000 */
  reconnectMaxDelay?: number;
  /** 页面失焦时重连延迟（ms），默认 60000 */
  reconnectDelayBackground?: number;
  /** 最大重连次数，默认 10 */
  maxReconnectAttempts?: number;
  /** 心跳间隔（ms），默认 30000；设为 0 禁用心跳 */
  heartbeatInterval?: number;
  /** 收到任意消息的处理器 */
  onMessage?: MessageHandler<T>;
  /** 按 event type 分发的消息处理器映射 */
  onTypedMessage?: Record<string, MessageHandler<unknown>>;
  /** 连接成功回调 */
  onOpen?: () => void;
  /** 连接关闭回调 */
  onClose?: (event: CloseEvent) => void;
  /** 连接错误回调 */
  onError?: (event: Event) => void;
  /** 重连尝试回调（参数为当前重试次数，从 1 开始） */
  onReconnectAttempt?: (retryCount: number) => void;
  /** 重连彻底失败回调（超过最大重连次数后触发） */
  onReconnectFailed?: () => void;
}

/** Composable 返回值 */
export interface UseWebSocketReturn {
  /** 当前连接状态（大写，向后兼容） */
  status: () => WebSocketStatus;
  /** 当前连接状态（小写新版，实时 ref 值） */
  connectionStatus: () => ConnectionStatus;
  /** 是否已连接 */
  isConnected: () => boolean;
  /** 连接次数统计 */
  connectCount: () => number;
  /** 当前重连尝试次数（0 表示未在重连中） */
  retryCount: () => number;
  /** 发送消息 */
  send: (data: unknown) => boolean;
  /** 手动连接（返回 Promise，首次连接成功后 resolve） */
  connect: () => Promise<void>;
  /** 手动断开（幂等：重复调用安全） */
  disconnect: () => void;
  /** 手动触发重连：立即断开并重新连接 */
  reconnect: () => Promise<void>;
}

/** WebSocket 运行时状态（由 connection 层写入，由 composable 层读取） */
export interface WebSocketState {
  /** 当前状态（大写，向后兼容） */
  status: Ref<WebSocketStatus>;
  /** 当前状态（小写新版） */
  connectionStatus: Ref<ConnectionStatus>;
  /** 连接次数统计 */
  connectCount: Ref<number>;
  /** 是否已连接 */
  isConnected: ComputedRef<boolean>;
  /** 同步两个状态 ref */
  syncStatus: (statusValue: WebSocketStatus) => void;
}

/**
 * 创建 WebSocket 响应式状态容器
 */
export function createWebSocketState(): WebSocketState {
  /** 当前状态（大写，向后兼容） */
  const status = ref<WebSocketStatus>('CLOSED');

  /** 当前状态（小写新版） */
  const connectionStatus = ref<ConnectionStatus>('closed');

  /** 连接次数统计 */
  const connectCount = ref(0);

  /** 同步两个状态 ref */
  function syncStatus(statusValue: WebSocketStatus): void {
    status.value = statusValue;
    switch (statusValue) {
      case 'CONNECTING':
        connectionStatus.value = 'connecting';
        break;
      case 'OPEN':
        connectionStatus.value = 'open';
        break;
      case 'RECONNECTING':
        connectionStatus.value = 'reconnecting';
        break;
      case 'CLOSED':
        connectionStatus.value = 'closed';
        break;
    }
  }

  /** 是否已连接 */
  const isConnected = computed(() => status.value === 'OPEN');

  return { status, connectionStatus, connectCount, isConnected, syncStatus };
}

/**
 * 计算带随机抖动的退避延迟
 * 公式：min(baseDelay * 2^attempt, maxDelay) * (1 ± 20% jitter)
 */
export function calculateBackoffDelay(
  reconnectBaseDelay: number,
  reconnectMaxDelay: number,
  attempt: number,
): number {
  const exponentialDelay = Math.min(reconnectBaseDelay * Math.pow(2, attempt), reconnectMaxDelay);
  // ±20% 随机抖动
  const jitterFactor = 0.8 + Math.random() * 0.4;
  return Math.round(exponentialDelay * jitterFactor);
}

/**
 * 构造 WebSocket URL（拼接 WS 基础 URL 与鉴权 token）
 */
export function buildWsUrl(url: string, token?: string): string {
  const wsBaseUrl = import.meta.env?.VITE_GLOB_WS_URL ?? '';
  const fullUrl = wsBaseUrl ? `${wsBaseUrl}${url}` : url;

  // 传递 auth token 作为 query 参数
  const authToken = token;
  if (!authToken) return fullUrl;

  const separator = fullUrl.includes('?') ? '&' : '?';
  return `${fullUrl}${separator}token=${encodeURIComponent(authToken)}`;
}
