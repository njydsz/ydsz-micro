/**
 * 灰度指标闭环（v4.5 P2-02）
 *
 * <p>canary 分流当前只按配置扩量，没有「效果反馈」：灰度版本失败率升高时
 * 不会自动收敛。本模块提供轻量计数器与决策建议：
 * <ul>
 *   <li>记录每次分流命中的标签（host 通过 onCanaryResolve 注入）</li>
 *   <li>记录子应用加载/挂载成败（host 通过内核事件注入）</li>
 *   <li>按标签聚合失败率，超阈值给出 rollback 建议（由 host 落地为面包屑/告警）</li>
 * </ul>
 *
 * @path comm\effects\micro-kernel\src\canary-metrics.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import type { CanaryTag } from './canary-types';

/** 单个标签的成败计数 */
interface TagCounter {
  ok: number;
  fail: number;
}

/** 决策动作 */
export type CanaryHealthAction = 'keep' | 'rollback';

/** 单应用灰度健康结论 */
export interface CanaryHealthDecision {
  appName: string;
  /** 建议动作 */
  action: CanaryHealthAction;
  /** 判定原因（人可读） */
  reason: string;
  /** canary 样本数 */
  samples: number;
  /** canary 失败率（0-1） */
  failRate: number;
}

/** 选项 */
export interface CanaryMetricsOptions {
  /** 触发回滚建议的失败率阈值，默认 0.3 */
  failRateThreshold?: number;
  /** 最小样本数（低于该值不判定），默认 5 */
  minSamples?: number;
}

const DEFAULTS = { failRateThreshold: 0.3, minSamples: 5 };

/** app → tag → 计数 */
const counters = new Map<string, Record<string, TagCounter>>();
/** app → 最近一次分流命中标签 */
const lastTag = new Map<string, CanaryTag>();

let options: CanaryMetricsOptions = {};

/**
 * 配置阈值（宿主装配时调用）。
 */
export function configureCanaryMetrics(next: CanaryMetricsOptions): void {
  options = { ...options, ...next };
}

/**
 * 记录一次分流命中（tag 归属）。
 */
export function recordCanaryResolution(appName: string, tag: CanaryTag): void {
  lastTag.set(appName, tag);
}

/**
 * 记录一次加载/挂载结果。
 *
 * @param ok - 是否成功
 */
export function recordCanaryOutcome(appName: string, ok: boolean): void {
  const tag = lastTag.get(appName) ?? 'stable';
  let perTag = counters.get(appName);
  if (!perTag) {
    perTag = {};
    counters.set(appName, perTag);
  }
  const counter = perTag[tag] ?? { ok: 0, fail: 0 };
  if (ok) counter.ok += 1;
  else counter.fail += 1;
  perTag[tag] = counter;
}

/**
 * 评估某应用的灰度健康度并给出动作建议。
 */
export function evaluateCanaryHealth(appName: string): null | CanaryHealthDecision {
  const perTag = counters.get(appName);
  const threshold = options.failRateThreshold ?? DEFAULTS.failRateThreshold;
  const minSamples = options.minSamples ?? DEFAULTS.minSamples;

  if (!perTag) return null;

  const summarize = (tag: string): { samples: number; failRate: number } => {
    const c = perTag[tag] ?? { ok: 0, fail: 0 };
    const samples = c.ok + c.fail;
    return { samples, failRate: samples === 0 ? 0 : c.fail / samples };
  };

  const canary = summarize('canary');
  const stable = summarize('stable');

  // canary 样本不足：数据不够，保持现状
  if (canary.samples < minSamples) {
    return {
      appName,
      action: 'keep',
      reason: `canary 样本不足（${canary.samples}/${minSamples}），暂不判定`,
      samples: canary.samples,
      failRate: canary.failRate,
    };
  }

  // canary 失败率显著高于 stable（且超过绝对阈值）→ 建议回滚
  if (
    canary.failRate >= threshold &&
    canary.failRate > stable.failRate + threshold / 2
  ) {
    return {
      appName,
      action: 'rollback',
      reason: `canary 失败率 ${(canary.failRate * 100).toFixed(1)}% 高于 stable ${(
        stable.failRate * 100
      ).toFixed(1)}%，建议回滚灰度`,
      samples: canary.samples,
      failRate: canary.failRate,
    };
  }

  return {
    appName,
    action: 'keep',
    reason: `canary 失败率 ${(canary.failRate * 100).toFixed(1)}% 未超阈值 ${(threshold * 100).toFixed(0)}%`,
    samples: canary.samples,
    failRate: canary.failRate,
  };
}

/** 重置计数（测试用） */
export function resetCanaryMetrics(): void {
  counters.clear();
  lastTag.clear();
}
