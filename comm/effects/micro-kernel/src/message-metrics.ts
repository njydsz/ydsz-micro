/**
 * 通信指标采集（v4.5 P1-03）
 *
 * <p>为 message-broker 的点对点通信提供轻量计数与可插拔上报：
 * <ul>
 *   <li>sent / received / responses / failures / timeouts / unknownAction</li>
 *   <li>采样上报：由宿主设置 reporter（默认转发到 @ydsz/monitor / 日志）</li>
 *   <li>DevTools 面板可读取快照</li>
 * </ul>
 *
 * <p>设计原则：计数逻辑不阻塞消息链路，reporter 异常不得影响通信。
 *
 * @path comm\effects\micro-kernel\src\message-metrics.ts
 * @author ydsz-team
 * @since 4.5.0
 */

/** 指标事件类型 */
export type MessageMetricEvent =
  | 'sent'
  | 'received'
  | 'responses'
  | 'failures'
  | 'timeouts'
  | 'unknownAction';

/** 指标快照 */
export interface MessageMetricsSnapshot {
  /** 主壳发出请求数 */
  sent: number;
  /** 收到消息数（含响应） */
  received: number;
  /** 成功响应数 */
  responses: number;
  /** 处理器抛错数 */
  failures: number;
  /** 请求超时数 */
  timeouts: number;
  /** 无 handler 接收的消息数 */
  unknownAction: number;
}

/** 上报回调（宿主注入） */
export type MessageMetricsReporter = (
  event: MessageMetricEvent,
  snapshot: MessageMetricsSnapshot,
) => void;

/** 初始快照 */
function createSnapshot(): MessageMetricsSnapshot {
  return {
    sent: 0,
    received: 0,
    responses: 0,
    failures: 0,
    timeouts: 0,
    unknownAction: 0,
  };
}

/** 模块级单例状态 */
let snapshot: MessageMetricsSnapshot = createSnapshot();
let reporter: null | MessageMetricsReporter = null;

/**
 * 记录一次通信指标事件。
 *
 * @param event - 事件类型
 */
export function recordMessageMetric(event: MessageMetricEvent): void {
  snapshot[event] += 1;
  if (reporter) {
    try {
      reporter(event, { ...snapshot });
    } catch {
      // 上报失败不得影响通信链路
    }
  }
}

/**
 * 读取当前指标快照（副本）。
 *
 * @returns 指标快照
 */
export function getMessageMetrics(): MessageMetricsSnapshot {
  return { ...snapshot };
}

/**
 * 设置上报回调（宿主装配监控时调用；传 null 清除）。
 *
 * @param next - 上报回调或 null
 */
export function setMessageMetricsReporter(next: null | MessageMetricsReporter): void {
  reporter = next;
}

/**
 * 重置指标（测试 / 面板手动复位用）。
 */
export function resetMessageMetrics(): void {
  snapshot = createSnapshot();
}
