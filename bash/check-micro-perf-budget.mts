/**
 * micro-kernel 性能预算门禁（v4.5 P2-03）
 *
 * 口径：子应用冷加载 / 路由切换 / keep-alive 恢复的 P75，以及预加载命中率下限。
 * 数据来源：perf 采集（playwright.perf.config.ts 或内核 AppPerformanceTracker 导出）
 * 产出的 `bash/micro-perf-results.json`；未提供结果文件时只校验基线自洽并放行
 * （避免无采集环境恒红），CI 侧应在 perf job 产出结果后执行本门禁。
 *
 * 用法：
 *   node ./bash/check-micro-perf-budget.mts
 *   MICRO_PERF_RESULTS=.dev-logs/perf.json node ./bash/check-micro-perf-budget.mts
 *
 * @path bash\check-micro-perf-budget.mts
 * @author ydsz-team
 * @since 4.5.0
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE_FILE = join(ROOT, 'bash', 'micro-perf-baseline.json');
const resultsFile = process.env.MICRO_PERF_RESULTS ?? join(ROOT, 'bash', 'micro-perf-results.json');

/** 读取 JSON（不存在返回 null） */
function readJson(path) {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, 'utf8'));
}

function main() {
  const baseline = readJson(BASELINE_FILE);
  if (!baseline?.budgets) {
    console.error('[micro-perf] 基线文件缺失或格式错误');
    process.exit(1);
  }

  const results = readJson(resultsFile);
  if (!results?.metrics) {
    console.info(`[micro-perf] 未找到采集结果（${resultsFile}），跳过判定；请先运行 perf 采集`);
    process.exit(0);
  }

  let violated = 0;
  const metrics = results.metrics;
  const budgets = baseline.budgets;

  const checkMax = (label, value, budget) => {
    if (typeof value !== 'number') {
      console.warn(`  [缺失] ${label} 未提供`);
      return;
    }
    if (value > budget) {
      console.error(`  [超标] ${label}: ${value}ms > 预算 ${budget}ms`);
      violated++;
    } else {
      console.info(`  [通过] ${label}: ${value}ms <= ${budget}ms`);
    }
  };

  checkMax('coldLoadP75', metrics.coldLoadP75, budgets.coldLoadP75);
  checkMax('switchP75', metrics.switchP75, budgets.switchP75);
  checkMax('keepAliveRestoreP75', metrics.keepAliveRestoreP75, budgets.keepAliveRestoreP75);

  const hitRate = metrics.prefetchHitRate;
  if (typeof hitRate === 'number' && hitRate < budgets.prefetchHitRateMin) {
    console.error(
      `  [超标] prefetchHitRate: ${(hitRate * 100).toFixed(1)}% < 下限 ${(
        budgets.prefetchHitRateMin * 100
      ).toFixed(0)}%`,
    );
    violated++;
  }

  if (violated > 0) {
    console.error(`[micro-perf] ${violated} 项超出预算`);
    process.exit(1);
  }
  console.log('[micro-perf] 全部指标在预算内 ✓');
}

main();
