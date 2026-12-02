#!/usr/bin/env node
/**
 * 文档漂移门禁：组件 API 文档必须由 bash/gen-component-docs.mts 生成且已提交。
 *
 * <p>背景（P1-9）：升级 vue-component-meta 后文档产出从 72 → 406 个组件，
 * 手工维护不可行；若有人改了 SFC 类型却忘记重新生成，文档会静默过期。
 *
 * <p>判定方式：先在临时工作区执行一次生成（不改动仓库文件），再比较
 * `apps/docs-site/ui-kit/ydsz-ui/api` 的 git diff —— 非空即漂移。
 *
 * <p>用法：
 *   node ./bash/check-docs-drift.mts          # 判（CI 用）
 *   node ./bash/check-docs-drift.mts --update # 本地一键重新生成（等价 gen:component-docs）
 *
 * @path bash\check-docs-drift.mts
 * @author ydsz-team
 * @since 1.0.0
 */

import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const GEN_SCRIPT = 'bash/gen-component-docs.mts';
const DOC_DIR = 'apps/docs-site/ui-kit/ydsz-ui/api';

function run(cmd, args): { status: number; stdout: string } {
  const result = spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', shell: true });
  return { status: result.status ?? 1, stdout: (result.stdout ?? '') + (result.stderr ?? '') };
}

// 先重新生成（幂等：内容与 SFC 类型一致时无差异）
const gen = run('node', ['--experimental-strip-types', `./${GEN_SCRIPT}`]);
if (gen.status !== 0) {
  console.error(`❌ 文档重新生成失败（exit ${gen.status}）：\n${gen.stdout}`);
  process.exit(1);
}

// --update：只做重新生成本地文档，不做漂移判定（等价 pnpm gen:component-docs）
if (process.argv.includes('--update')) {
  console.log(gen.stdout.trim());
  process.exit(0);
}

const diff = run('git', ['status', '--porcelain', '--', DOC_DIR]);
const changed = diff.stdout
  .split('\n')
  .map((l) => l.trim())
  .filter(Boolean);

if (changed.length === 0) {
  console.log(`✅ 文档无漂移：${DOC_DIR} 与 SFC 类型一致`);
  process.exit(0);
}

console.error(
  `❌ 检测到 ${changed.length} 个组件文档与源码不一致：\n${changed
    .slice(0, 20)
    .map((l) => `  - ${l}`)
    .join('\n')}${changed.length > 20 ? `\n  ...（共 ${changed.length} 条）` : ''}`,
);
console.error('👉 请运行 pnpm gen:component-docs 重新生成，并把 docs-site 变更一并提交。');
process.exit(1);
