/**
 * message-metrics 单元测试
 *
 * @path comm\effects\micro-kernel\src\message-metrics.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getMessageMetrics,
  recordMessageMetric,
  resetMessageMetrics,
  setMessageMetricsReporter,
} from './message-metrics';

afterEach(() => {
  setMessageMetricsReporter(null);
  resetMessageMetrics();
});

describe('message-metrics', () => {
  it('初始快照全为零', () => {
    expect(getMessageMetrics()).toEqual({
      sent: 0,
      received: 0,
      responses: 0,
      failures: 0,
      timeouts: 0,
      unknownAction: 0,
    });
  });

  it('按事件类型累加计数', () => {
    recordMessageMetric('sent');
    recordMessageMetric('sent');
    recordMessageMetric('timeouts');

    const snapshot = getMessageMetrics();
    expect(snapshot.sent).toBe(2);
    expect(snapshot.timeouts).toBe(1);
    expect(snapshot.responses).toBe(0);
  });

  it('reporter 每次事件都能收到最新快照', () => {
    const reporter = vi.fn();
    setMessageMetricsReporter(reporter);

    recordMessageMetric('failures');
    expect(reporter).toHaveBeenCalledTimes(1);
    expect(reporter.mock.calls[0]![0]).toBe('failures');
    expect(reporter.mock.calls[0]![1].failures).toBe(1);
  });

  it('reporter 抛错不影响通信计数', () => {
    setMessageMetricsReporter(() => {
      throw new Error('reporter boom');
    });
    expect(() => recordMessageMetric('unknownAction')).not.toThrow();
    expect(getMessageMetrics().unknownAction).toBe(1);
  });

  it('reset 归零并保留 reporter', () => {
    const reporter = vi.fn();
    setMessageMetricsReporter(reporter);
    recordMessageMetric('sent');
    resetMessageMetrics();

    expect(getMessageMetrics().sent).toBe(0);
    recordMessageMetric('received');
    expect(reporter).toHaveBeenCalledTimes(2);
  });
});
