/**
 * canary-metrics 单元测试（v4.5 P2-02）
 *
 * @path comm\effects\micro-kernel\src\canary-metrics.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  configureCanaryMetrics,
  evaluateCanaryHealth,
  recordCanaryOutcome,
  recordCanaryResolution,
  resetCanaryMetrics,
} from './canary-metrics';

beforeEach(() => {
  resetCanaryMetrics();
  configureCanaryMetrics({ failRateThreshold: 0.3, minSamples: 5 });
});

afterEach(() => {
  resetCanaryMetrics();
  configureCanaryMetrics({ failRateThreshold: 0.3, minSamples: 5 });
});

describe('canary-metrics', () => {
  it('未命中灰度的应用默认计入 stable', () => {
    recordCanaryResolution('app-a', 'stable');
    for (let i = 0; i < 3; i++) recordCanaryOutcome('app-a', true);
    const decision = evaluateCanaryHealth('app-a');
    expect(decision?.action).toBe('keep');
    expect(decision?.samples).toBe(0); // canary 样本为 0
  });

  it('canary 样本不足时保持现状', () => {
    recordCanaryResolution('app-b', 'canary');
    recordCanaryOutcome('app-b', false);
    recordCanaryOutcome('app-b', true);
    expect(evaluateCanaryHealth('app-b')?.reason).toContain('样本不足');
  });

  it('canary 失败率显著高于 stable 时建议回滚', () => {
    recordCanaryResolution('app-c', 'canary');
    for (let i = 0; i < 5; i++) recordCanaryOutcome('app-c', false);

    recordCanaryResolution('app-c', 'stable');
    for (let i = 0; i < 10; i++) recordCanaryOutcome('app-c', true);

    const decision = evaluateCanaryHealth('app-c');
    expect(decision?.action).toBe('rollback');
    expect(decision?.failRate).toBe(1);
  });

  it('canary 表现正常时保持现状', () => {
    recordCanaryResolution('app-d', 'canary');
    for (let i = 0; i < 10; i++) recordCanaryOutcome('app-d', true);
    expect(evaluateCanaryHealth('app-d')?.action).toBe('keep');
  });

  it('无记录返回 null', () => {
    expect(evaluateCanaryHealth('unknown')).toBeNull();
  });
});
