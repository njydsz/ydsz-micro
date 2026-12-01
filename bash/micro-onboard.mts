/**
 * 子应用接入自检/一键接入辅助（v4.5 P2-05）
 *
 * 「配置即接入」的静态侧：以 comm/constants/src/micro-apps.ts 为单一事实源，
 * 逐项校验新子应用接入所需的前置条件，避免漏配 shareStrategy / 生命周期导出 /
 * dev 端口冲突等问题在联调阶段才暴露。
 *
 * 用法：
 *   node ./bash/micro-onboard.mts            # 校验全部已注册应用
 *   node ./bash/micro-onboard.mts agent-web  # 仅校验指定应用
 *
 * @path bash\micro-onboard.mts
 * @author ydsz-team
 * @since 4.5.0
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY_FILE = join(ROOT, 'comm', 'constants', 'src', 'micro-apps.ts');

/** 解析注册表 name/devPort */
function parseRegistry() {
  const src = readFileSync(REGISTRY_FILE, 'utf8');
  const names = [...src.matchAll(/name:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  const ports = [...src.matchAll(/devPort:\s*(\d+)/g)].map((m) => Number(m[1]));
  return { names, ports };
}

function main() {
  const target = process.argv[2];
  const { names, ports } = parseRegistry();

  // 端口唯一
  let problems = 0;
  const seen = new Set();
  for (const port of ports) {
    if (seen.has(port)) {
      console.error(`  [端口冲突] devPort ${port} 重复`);
      problems++;
    }
    seen.add(port);
  }

  for (const name of names) {
    if (target && name !== target) continue;
    const appDir = join(ROOT, 'apps', name);

    // 1. shareStrategy 声明
    const pkgPath = join(appDir, 'package.json');
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      if (pkg.YDSZ?.shareStrategy) {
        console.info(`  ✓ ${name}: shareStrategy=${pkg.YDSZ.shareStrategy}`);
      } else {
        console.warn(`  [待补] ${name}: package.json 未声明 YDSZ.shareStrategy`);
      }
    } else {
      console.error(`  [缺失] ${name}: apps/${name}/package.json 不存在`);
      problems++;
    }

    // 2. 生命周期导出（mount/unmount）
    const entry = join(appDir, 'src', 'main.ts');
    if (existsSync(entry)) {
      const src = readFileSync(entry, 'utf8');
      for (const hook of ['mount', 'unmount']) {
        if (!new RegExp(`\\b${hook}\\b`).test(src)) {
          console.error(`  [缺生命周期] ${name}: main.ts 未见 ${hook} 导出`);
          problems++;
        }
      }
    } else {
      console.warn(`  [提示] ${name}: 未找到 src/main.ts（非标准入口请人工确认）`);
    }

    // 3. 路由模块（可选）
    const routeModule = join(ROOT, 'main', 'src', 'router', 'routes', 'modules', `${name}.ts`);
    if (!existsSync(routeModule)) {
      console.info(`  [提示] ${name}: 主壳无同名路由模块（由 subapp 容器兜底时属正常）`);
    }
  }

  if (problems > 0) {
    console.error(`[micro-onboard] ${problems} 项待修复`);
    process.exit(1);
  }
  console.log(`[micro-onboard] 通过：${target ?? `${names.length} 个应用`} 接入前置条件就绪 ✓`);
}

main();
