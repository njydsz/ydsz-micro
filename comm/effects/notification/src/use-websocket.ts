/**
 * WebSocket 实时连接 Composable
 *
 * <p>提供类型安全的 WebSocket 连接管理：
 * <ul>
 *   <li>自动注入鉴权令牌（通过 URL query 参数传递）</li>
 *   <li>指数退避重连（1s -> 2s -> 4s -> 最多 30s，带 ±20% 随机抖动）</li>
 *   <li>心跳检测（Ping/Pong，30s 间隔；超时自动断开重连）</li>
 *   <li>消息类型分发（支持按 event type 注册多个处理器）</li>
 *   <li>页面可见性自适应（失焦降频，聚焦立即恢复）</li>
 *   <li>连接状态追踪与重连事件通知</li>
 * </ul>
 *
 * <p>实现按职责拆分：
 * <ul>
 *   <li>{@link './websocket-state'} —— 对外契约类型、双状态同步、退避/URL 纯函数</li>
 *   <li>{@link './websocket-connection'} —— 连接生命周期、重连调度、心跳与消息分发</li>
 * </ul>
 *
 * <p><b>当前状态：</b>基础能力已就绪；后端 WebSocket 端点上线后传入 URL 即可工作。
 * 与现有 SSE 通知系统互补：SSE 用于服务端推送通知流，WebSocket 用于
 * 双向实时交互（如协作编辑、实时日志、即时聊天等未来场景）。
 *
 * <p>使用示例：
 * <pre>{@code
 *   const ws = useWebSocket<ChatMessage>('/api/ws/chat', {
 *     autoConnect: true,
 *     onMessage: (msg) => console.log(msg),
 *   });
 *   ws.send({ type: 'chat', content: 'hello' });
 * }</pre>
 *
 * @path comm/effects/notification/src/use-websocket.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { onMounted, onUnmounted } from 'vue';

import { createWebSocketConnection } from './websocket-connection';
import { createWebSocketState } from './websocket-state';
import type { UseWebSocketOptions, UseWebSocketReturn } from './websocket-state';

export type {
  ConnectionStatus,
  UseWebSocketOptions,
  UseWebSocketReturn,
  WebSocketStatus,
} from './websocket-state';

/**
 * WebSocket 实时连接 Composable
 *
 * @param url - WebSocket URL（相对路径，自动拼接 VITE_GLOB_WS_URL）
 * @param options - 配置选项
 * @returns WebSocket 操作接口
 */
export function useWebSocket<T = unknown>(
  url: string,
  options: UseWebSocketOptions<T> = {},
): UseWebSocketReturn {
  const state = createWebSocketState();
  const connection = createWebSocketConnection<T>(url, options, state);

  // 自动连接
  if ((options.autoConnect ?? true) && typeof window !== 'undefined') {
    onMounted(() => {
      connection.connectInternal();
      document.addEventListener('visibilitychange', connection.handleVisibilityChange);
    });

    onUnmounted(() => {
      document.removeEventListener('visibilitychange', connection.handleVisibilityChange);
      connection.disconnect();
    });
  }

  return {
    status: () => state.status.value,
    connectionStatus: () => state.connectionStatus.value,
    isConnected: () => state.isConnected.value,
    connectCount: () => state.connectCount.value,
    retryCount: connection.retryCount,
    send: connection.send,
    connect: connection.connect,
    disconnect: connection.disconnect,
    reconnect: connection.reconnect,
  };
}
