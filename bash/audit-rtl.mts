#!/usr/bin/env node
/**
 * RTL 物理方向属性审计：扫描 ydsz-ui 组件中的物理方向 Tailwind 类，
 * 为「逻辑属性系统化改造」（ps/pe/ms/me/start/end）提供基线清单。
 *
 * <p>定位：审计工具，不强制修复；输出按组件聚合的命中数，可按目录分批消化。
 *
 * <p>用法：
 *   node ./bash/audit-rtl.mts            # 输出报告（stdout）
 *   node ./bash/audit-rtl.mts --summary # 仅汇总
 *
 * @path bash\audit-rtl.mts
 * @author ydsz-team
 * @since 1.0.0
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const COMPONENTS_DIR = join(ROOT, 'comm/@core/ui-kit/ydsz-ui/src/components');

/** 需替换为逻辑属性的物理方向类（Tailwind 类名 token） */
const PHYSICAL_PATTERNS: Array<{ name: string; re: RegExp }> = [
  { name: 'pl-*', re: /\bpl-\d/g },
  { name: 'pr-*', re: /\bpr-\d/g },
  { name: 'ml-*', re: /\bml-\d/g },
  { name: 'mr-*', re: /\bmr-\d/g },
  { name: 'text-left', re: /\btext-left\b/g },
  { name: 'text-right', re: /\btext-right\b/g },
  { name: 'border-l*', re: /\bborder-l(-\d)?\b/g },
  { name: 'border-r*', re: /\bborder-r(-\d)?\b/g },
  { name: 'rounded-l*', re: /\brounded-l(-[a-z]+)?\b/g },
  { name: 'rounded-r*', re: /\brounded-r(-[a-z]+)?\b/g },
];

interface ComponentHits {
  name: string;
  total: number;
  byPattern: Record<string, number>;
}

function scanVueFile(filePath: string): ComponentHits | null {
  const content = readFileSync(filePath, 'utf-8');
  const byPattern: Record<string, number> = {};
  let total = 0;
  for (const { name, re } of PHYSICAL_PATTERNS) {
    const matches = content.match(re);
    if (matches?.length) {
      byPattern[name] = matches.length;
      total += matches.length;
    }
  }
  return total > 0 ? { name: filePath.split('components')[1]!, total, byPattern } : null;
}

function main(): void {
  const summaryOnly = process.argv.includes('--summary');
  const results: ComponentHits[] = [];

  function walk(dir: string): void {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.vue')) {
        const hit = scanVueFile(full);
        if (hit) results.push(hit);
      }
    }
  }

  walk(COMPONENTS_DIR);
  results.sort((a, b) => b.total - a.total);

  const totalHits = results.reduce((sum, r) => sum + r.total, 0);

  console.log(
    `🧭 RTL 审计：${results.length} 个组件命中物理方向类，共 ${totalHits} 处（改造为 ps/pe/ms/me 等逻辑属性）`,
  );

  if (summaryOnly) return;

  for (const hit of results.slice(0, 30)) {
    const detail = Object.entries(hit.byPattern)
      .map(([k, v]) => `${k}:${v}`)
      .join(' ');
    console.log(`  ${hit.name}  ${hit.total} 处  [${detail}]`);
  }
  if (results.length > 30) console.log(`  ...（其余 ${results.length - 30} 个组件省略）`);
}

main();
