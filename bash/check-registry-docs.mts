/**
 * 注册表 ↔ 文档一致性门禁（v4.5 P0-10）
 *
 * 起因：README 曾长期写「8 个子应用」而注册表实际已有 9 个（新增 generator-web
 * 未同步），这类口径漂移会让新人按错误数量排查问题。本门禁把
 * `comm/constants/src/micro-apps.ts`（运行时单一事实源）与仓库目录、README 对齐：
 *   A. 每个注册项必须有 apps/<name>/package.json 与 vite.config.*
 *   B. devPort 全仓唯一（端口冲突会直接导致子应用加载失败）
 *   C. README 必须提及每个子应用目录名（防止文档漏更新）
 *
 * 用法：
 *   node ./bash/check-registry-docs.mts
 *
 * @path bash\check-registry-docs.mts
 * @author ydsz-team
 * @since 4.5.0
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY_FILE = join(ROOT, 'comm/constants/src/micro-apps.ts');
const README_FILE = join(ROOT, 'README.md');

/** 从注册表源码提取 name 列表（TS 文件不做运行时 import，正则解析与 sync 脚本同风格） */
function extractNames(source) {
  return [...source.matchAll(/name:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
}

/** 提取全部 devPort 声明（含行号便于定位） */
function extractDevPorts(source) {
  const result = [];
  source.split(/\r?\n/).forEach((line, index) => {
    const match = /devPort:\s*(\d+)/.exec(line);
    if (match) result.push({ port: Number(match[1]), line: index + 1 });
  });
  return result;
}

function main() {
  let drift = 0;

  if (!existsSync(REGISTRY_FILE)) {
    console.error(`[registry-docs] 注册表不存在: ${REGISTRY_FILE}`);
    process.exit(1);
  }

  const source = readFileSync(REGISTRY_FILE, 'utf-8');
  const names = extractNames(source);
  const readme = existsSync(README_FILE) ? readFileSync(README_FILE, 'utf-8') : '';

  if (names.length === 0) {
    console.error('[registry-docs] 注册表未解析到任何子应用，解析规则可能已失效');
    process.exit(1);
  }

  // A. 目录与配置文件存在性
  for (const name of names) {
    const appDir = join(ROOT, 'apps', name);
    if (!existsSync(join(appDir, 'package.json'))) {
      console.error(`  [缺目录] ${name}: apps/${name}/package.json 不存在`);
      drift++;
    }
    const hasViteConfig = ['vite.config.ts', 'vite.config.mts', 'vite.config.js'].some((f) =>
      existsSync(join(appDir, f)),
    );
    if (!hasViteConfig) {
      console.error(`  [缺配置] ${name}: apps/${name}/vite.config.* 不存在`);
      drift++;
    }
  }

  // B. devPort 唯一
  const ports = extractDevPorts(source);
  const seen = new Map();
  for (const { port, line } of ports) {
    if (seen.has(port)) {
      console.error(`  [端口冲突] devPort ${port} 重复（第 ${seen.get(port)} 行与第 ${line} 行）`);
      drift++;
    } else {
      seen.set(port, line);
    }
  }

  // C. README 覆盖（目录树写作 `├── userinfo-web/`，无需 apps/ 前缀）
  for (const name of names) {
    if (!readme.includes(`${name}/`)) {
      console.error(`  [文档缺失] README 未提及 ${name}/`);
      drift++;
    }
  }

  // D. apps 下存在但未注册的内核外应用（如 docs-site）仅提示，不阻断
  const registered = new Set(names);
  for (const dir of readdirSync(join(ROOT, 'apps'))) {
    if (registered.has(dir)) continue;
    if (!existsSync(join(ROOT, 'apps', dir, 'package.json'))) continue;
    console.info(`  [内核外] apps/${dir} 未注册进 MICRO_APPS（文档站等独立应用属正常）`);
  }

  if (drift > 0) {
    console.error(`[registry-docs] 发现 ${drift} 处不一致`);
    process.exit(1);
  }
  console.log(`[registry-docs] 通过：${names.length} 个子应用注册/目录/README 一致 ✓`);
}

main();
