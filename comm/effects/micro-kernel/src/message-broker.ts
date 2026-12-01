/**
 * 子应用点对点通信（请求-响应模型）
 *
 * 在现有 globalState pub/sub 基础上，提供 request/response 式的点对点通信：
 * - 主应用调用 sendToApp(appName, payload, awaitResponse?)
 * - 子应用通过 onAppMessage 注册处理器
 * - 可选 await 对方响应 Promise（基于随机 correlationId 关联）
 *
 * @path comm/effects/micro-kernel/src/message-broker.ts
 * @author ydsz-team
 * @since 3.7.0
 */

import type { DisposableManager } from './manager-registry';
import { createLogger } from '@ydsz-core/shared/utils';
import { mark } from './performance-utils';
import { recordMessageMetric } from './message-metrics';

const logger = createLogger('MicroKernel');

/** 点对点消息结构 */
export interface MicroMessage<T = unknown> {
  /** 发送方应用名 */
  from: string;
  /** 接收方应用名（或 'main'） */
  to: string;
  /** 业务 action */
  action: string;
  /** 业务数据 */
  payload: T;
  /** 消息唯一 id（自动用于响应关联） */
  correlationId: string;
  /** 是否为响应消息 */
  isResponse?: boolean;
}

/** 消息处理器 */
export type MessageHandler<T = unknown, R = unknown> = (message: MicroMessage<T>) => R | Promise<R>;

/** 待确认的请求 */
interface PendingRequest {
  resolve: (value: unknown) => void;
  reject: (reason: unknown) => void;
  timer: ReturnType<typeof setTimeout>;
}

/** 默认请求超时（ms） */
const REQUEST_TIMEOUT = 10_000;

/** 点对点通信事件名 */
const MESSAGE_EVENT = 'micro-kernel:message';

/**
 * P1-4: 统一协议标记。
 *
 * 与 iframe 沙箱的 `__MICRO_KERNEL_BRIDGE__` 对齐风格，
 * 所有 message-broker 派发的 CustomEvent detail 均携带此标记，
 * 便于 DevTools / 第三方代码统一识别微内核的通信事件。
 */
const BROKER_MARK = '__MICRO_BROKER__';

/** P1-4: 统一消息结构（含协议标记） */
interface BrokerMessage<T = unknown> extends MicroMessage<T> {
  [BROKER_MARK]: true;
}

/** 消息处理器注册表（接收方应用名 → 处理器集合，v4.2.1 N10 支持多 handler） */
const handlers = new Map<string, Set<MessageHandler>>();

/**
 * 消息监听停止函数（幂等启动守卫）
 *
 * v4.3.2：记录已注册的停止函数，重复调用 startMessageListener 直接复用，
 * 避免重复注册 window 监听导致消息被重复投递。
 */
let stopMessageListener: (() => void) | null = null;

/** 待确认的请求表 */
const pendingRequests = new Map<string, PendingRequest>();

/**
 * 生成随机 correlationId。
 */
function generateCorrelationId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * 注册应用的消息处理器。
 *
 * v4.2.1 N10: 同一应用支持注册多个处理器（按注册顺序分发）。
 * 返回值语义：第一个返回非 undefined 的处理器作为请求响应。
 *
 * @param appName - 应用名
 * @param handler - 消息处理器，返回值将作为响应发回
 * @returns 取消注册函数
 */
export function registerAppMessageHandler<T = unknown, R = unknown>(
  appName: string,
  handler: MessageHandler<T, R>,
): () => void {
  let set = handlers.get(appName);
  if (!set) {
    set = new Set<MessageHandler>();
    handlers.set(appName, set);
  }
  set.add(handler as MessageHandler);
  logger.debug(`Message handler registered for "${appName}" (total: ${set.size})`);
  return () => {
    set.delete(handler as MessageHandler);
    if (set.size === 0) {
      handlers.delete(appName);
    }
  };
}

/**
 * P1-4: 判断是否为 broker 统一协议消息。
 *
 * 用于第三方代码或 DevTools 识别微内核派发的通信事件。
 */
export function isBrokerMessage(data: unknown): data is BrokerMessage {
  return (
    typeof data === 'object' &&
    data !== null &&
    (data as Record<string, unknown>)[BROKER_MARK] === true
  );
}

/**
 * 发送消息到指定子应用。
 *
 * @param to - 目标应用名
 * @param action - 业务 action
 * @param payload - 业务数据
 * @returns 消息 id（用于调试跟踪）
 */
export function sendMessage(to: string, action: string, payload?: unknown): string {
  const correlationId = generateCorrelationId();
  // P1-4: 所有消息携带统一协议标记
  const message: BrokerMessage = {
    [BROKER_MARK]: true,
    from: 'main',
    to,
    action,
    payload,
    correlationId,
  };
  // === ADR-006: kernel:message 标记 ===
  mark(`kernel:message:${to}:${action}`);
  recordMessageMetric('sent');
  window.dispatchEvent(new CustomEvent(MESSAGE_EVENT, { detail: message }));
  return correlationId;
}

/**
 * 发送请求并等待子应用响应。
 *
 * @param to - 目标应用名
 * @param action - 业务 action
 * @param payload - 业务数据
 * @param timeout - 超时（ms）
 * @returns 响应数据
 */
export function sendRequest<T = unknown, R = unknown>(
  to: string,
  action: string,
  payload?: T,
  timeout = REQUEST_TIMEOUT,
): Promise<R> {
  return new Promise<R>((resolve, reject) => {
    const correlationId = generateCorrelationId();
    const timer = setTimeout(() => {
      pendingRequests.delete(correlationId);
      recordMessageMetric('timeouts');
      reject(new Error(`Request timeout: ${to}/${action}`));
    }, timeout);

    pendingRequests.set(correlationId, {
      resolve: resolve as (value: unknown) => void,
      reject,
      timer,
    });

    // P1-4: 所有消息携带统一协议标记（payload 未传时按默认 unknown 放行）
    const message: BrokerMessage<T> = {
      [BROKER_MARK]: true,
      from: 'main',
      to,
      action,
      payload: payload as T,
      correlationId,
    };
    window.dispatchEvent(new CustomEvent(MESSAGE_EVENT, { detail: message }));
  });
}

/**
 * 接收子应用发送的消息/响应。
 *
 * 调用一次即注册事件监听（幂等：多次调用不会重复注册）。
 *
 * @param onRequest - 收到请求时调用
 */
export function startMessageListener(onRequest?: (message: MicroMessage) => void): () => void {
  // v4.3.2 修复：此前每次调用都会新增 window 监听，与 JSDoc 声称的
  // 「幂等：多次调用不会重复注册」不符，导致 handler 收到 N 次重复投递。
  // 现记录已注册的停止函数，重复调用直接复用。
  if (stopMessageListener) {
    return stopMessageListener;
  }

  const handler = (event: Event) => {
    const message = (event as CustomEvent<BrokerMessage>).detail;
    // P1-4: 仅处理携带统一协议标记的消息，过滤外部 CustomEvent
    if (!message || typeof message !== 'object' || !isBrokerMessage(message)) return;

    // 响应消息：关联 pendingRequests
    if (message.isResponse && message.correlationId) {
      recordMessageMetric('received');
      const pending = pendingRequests.get(message.correlationId);
      if (pending) {
        clearTimeout(pending.timer);
        pendingRequests.delete(message.correlationId);
        recordMessageMetric('responses');
        pending.resolve(message.payload);
        return;
      }
    }

    // 请求消息：调用注册的 handler（v4.2.1 N10: 支持同应用多 handler）
    const handlerSet = handlers.get(message.to);
    if (handlerSet && handlerSet.size > 0) {
      let responded = false;
      for (const appHandler of handlerSet) {
        try {
          const result = appHandler(message);
          // 如果是 Promise，await 后发送响应
          if (result instanceof Promise) {
            result
              .then((response) => {
                // 仅第一个非 undefined 响应回发，避免多 handler 竞争
                if (!responded && response !== undefined) {
                  responded = true;
                  sendResponse(message, response);
                }
              })
              .catch((err) => {
                sendResponse(message, { error: String(err) });
              });
          } else if (!responded && result !== undefined) {
            responded = true;
            sendResponse(message, result);
          }
        } catch (err) {
          logger.error(`Handler for "${message.to}" failed:`, err);
          recordMessageMetric('failures');
          if (!responded) {
            responded = true;
            sendResponse(message, { error: String(err) });
          }
        }
      }
    } else {
      recordMessageMetric('unknownAction');
      logger.debug(`No handler for app "${message.to}"`);
    }

    // 外部回调
    onRequest?.(message);
  };

  window.addEventListener(MESSAGE_EVENT, handler);
  stopMessageListener = () => {
    window.removeEventListener(MESSAGE_EVENT, handler);
    // 清空守卫，允许后续重新注册
    stopMessageListener = null;
  };
  return stopMessageListener;
}

/**
 * 发送响应消息。
 *
 * P1-4: 响应消息同样携带 __MICRO_BROKER__ 协议标记，
 * 确保 startMessageListener 的 protocol filter 能正确接收响应。
 */
function sendResponse(originalMessage: MicroMessage, responsePayload: unknown): void {
  const response: BrokerMessage = {
    [BROKER_MARK]: true,
    from: originalMessage.to,
    to: originalMessage.from,
    action: originalMessage.action,
    payload: responsePayload,
    correlationId: originalMessage.correlationId,
    isResponse: true,
  };
  window.dispatchEvent(new CustomEvent(MESSAGE_EVENT, { detail: response }));
}

/**
 * 清理所有 pending 请求。
 * 可用于 HMR / 测试场景。
 */
export function clearPendingRequests(): void {
  for (const { reject, timer } of pendingRequests.values()) {
    clearTimeout(timer);
    reject(new Error('Message broker cleared'));
  }
  pendingRequests.clear();
  handlers.clear();
}

/**
 * P0-A1: 创建 message-broker 生命周期管理器。
 *
 * 清理所有 pending 请求与注册的 handlers，
 * 纳入 ManagerRegistry 统一释放。
 *
 * @since 4.1.0
 */
export function createMessageBrokerManager(): DisposableManager {
  return {
    name: 'message-broker',
    dispose(): void {
      clearPendingRequests();
    },
  };
}
