#!/usr/bin/env node
/**
 * 打包体积预算门禁（防回潮）：组件代码行数只允许在基线上小幅增长。
 *
 * <p>与 check:component-budget 分工：后者管「单文件脚本/单组件」绝对红线并带
 * KNOWN_DEBT 台账；本门禁管「全仓组件总量与逐组件回归」——任何组件行数增长
 * 超过基线 10% + 50 行即失败，新增组件受优先级上限约束。基线见
 * conf/bundle-baseline.json（由 --update-baseline 生成，须人工复核）。
 *
 * <p>用法：
 *   node ./bash/check-bundle-budget.mts            # 判定（CI 用）
 *   node ./bash/check-bundle-budget.mts --update-baseline  # 生成/刷新基线
 *
 * @path bash\check-bundle-budget.mts
 * @author ydsz-team
 * @since 1.0.0
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const BASELINE_PATH = join(ROOT, 'conf/bundle-baseline.json');
const UI_DIR = 'comm/@core/ui-kit/ydsz-ui';

/** 单组件行数增长容差：基线的 10% + 固定 50 行 */
const GROWTH_RATIO = 0.1;
const GROWTH_FLAT = 50;

/** 新增组件按优先级的绝对上限 */
const NEW_COMPONENT_LIMITS: Record<string, number> = {
  P0: 2_600,
  P1: 3_200,
  P2: 4_000,
};

interface ComponentStat {
  name: string;
  fileCount: number;
  totalLines: number;
  estimatedGzip: string;
  priority: 'P0' | 'P1' | 'P2';
}

interface AnalysisResult {
  summary: {
    totalComponents: number;
    totalFiles: number;
    totalLines: number;
    estimatedGzipKb: number;
  };
  components: ComponentStat[];
}

function runAnalysis(): AnalysisResult {
  const result = spawnSync(
    'node',
    [
      '--experimental-strip-types',
      './comm/@core/ui-kit/ydsz-ui/src/cli/analyze-bundle.ts',
      '-f',
      'json',
      '-d',
      UI_DIR,
    ],
    { cwd: ROOT, encoding: 'utf8' },
  );
  if (result.status !== 0) {
    throw new Error(`analyze-bundle 执行失败（exit ${result.status}）：\n${result.stdout}${result.stderr}`);
  }
  return JSON.parse(result.stdout) as AnalysisResult;
}

function loadBaseline(): Record<string, number> {
  if (!existsSync(BASELINE_PATH)) return {};
  return JSON.parse(readFileSync(BASELINE_PATH, 'utf-8')) as Record<string, number>;
}

function saveBaseline(stats: ComponentStat[]): void {
  const baseline: Record<string, number> = {};
  for (const stat of stats) baseline[stat.name] = stat.totalLines;
  writeFileSync(BASELINE_PATH, `${JSON.stringify(baseline, null, 2)}\n`, 'utf-8');
  console.log(`📝 基线已写入 ${BASELINE_PATH}（${stats.length} 个组件）`);
}

function main(): void {
  const update = process.argv.includes('--update-baseline');

  let analysis: AnalysisResult;
  try {
    analysis = runAnalysis();
  } catch (error) {
    console.error(`❌ ${(error as Error).message}`);
    process.exit(1);
  }

  if (update) {
    saveBaseline(analysis.components);
    return;
  }

  if (!existsSync(BASELINE_PATH)) {
    console.error(
      `❌ 未找到基线 ${BASELINE_PATH}：请先运行 node ./bash/check-bundle-budget.mts --update-baseline 并人工复核后提交`,
    );
    process.exit(1);
  }

  const baseline = loadBaseline();
  const violations: string[] = [];
  let freshCount = 0;

  for (const stat of analysis.components) {
    const base = baseline[stat.name];
    if (base === undefined) {
      freshCount += 1;
      const limit = NEW_COMPONENT_LIMITS[stat.priority] ?? Number.MAX_SAFE_INTEGER;
      if (stat.totalLines > limit) {
        violations.push(
          `🆕 ${stat.name}（${stat.priority}）新增组件 ${stat.totalLines} 行，超过上限 ${limit} 行`,
        );
      }
      continue;
    }
    const allowed = Math.ceil(base * (1 + GROWTH_RATIO)) + GROWTH_FLAT;
    if (stat.totalLines > allowed) {
      violations.push(
        `📈 ${stat.name}：${stat.totalLines} 行（基线 ${base}，允许上限 ${allowed}）`,
      );
    }
  }

  console.log(
    `🔍 组件体积预算：共 ${analysis.summary.totalComponents} 个组件 / ${analysis.summary.totalLines} 行（基线外新增 ${freshCount} 个）`,
  );

  if (violations.length > 0) {
    console.error(`❌ ${violations.length} 项超出体积预算：`);
    for (const item of violations.slice(0, 20)) console.error(`  ${item}`);
    if (violations.length > 20) console.error(`  ...（共 ${violations.length} 条）`);
    console.error('👉 请拆分组件，或确认合理增长后用 --update-baseline 刷新基线并说明原因。');
    process.exit(1);
  }

  console.log('✅ 组件体积均在预算内');
}

main();
