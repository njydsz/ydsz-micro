/**
 * 跨应用导航收敛（ADR-011 / v4.5 P1-07、P1-08）
 *
 * 全局搜索 / 命令面板 / 通知跳转等「按路径跳转」的入口统一走这里：
 * - 命中子应用前缀 → microRuntime.navigateToApp(appName, subPath)（内核解析 basename）
 * - 未命中或运行时不可用 → 回退 vue-router
 * 避免各处自行拼接 activeRule，也保证权限/守卫只由内核路由激活链路处理一次。
 *
 * @path main\src\composables\use-cross-app-navigate.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { PATH_TO_APP_MAP } from '@ydsz/constants';

import { createLogger } from '@ydsz-core/shared/utils';

import { router } from '#/router';

const logger = createLogger('CrossAppNavigate');

/** 运行时能力子集（仅本模块用到的 API） */
interface NavigateRuntime {
  navigateToApp?: (
    appName: string,
    subPath?: string,
    options?: { replace?: boolean },
  ) => { ok: boolean; reason?: string };
  navigateTo: (path: string) => void;
}

let runtimePromise: null | Promise<null | NavigateRuntime> = null;
function loadRuntime(): Promise<null | NavigateRuntime> {
  if (!runtimePromise) {
    runtimePromise = import('#/bootstrap')
      .then((m) => (m.microRuntime as null | NavigateRuntime) ?? null)
      .catch(() => null);
  }
  return runtimePromise;
}

/** 判断路径是否落在某子应用前缀内（段级：'/a' 命中 '/a'、'/a/…'、'/a?…'） */
export function isInPrefix(path: string, prefix: string): boolean {
  return (
    path === prefix ||
    path.startsWith(`${prefix}/`) ||
    path.startsWith(`${prefix}?`)
  );
}

/** 匹配路径所属子应用（返回前缀与应用名） */
function matchApp(path: string): null | { appName: string; prefix: string } {
  for (const [prefix, appName] of Object.entries(PATH_TO_APP_MAP)) {
    if (isInPrefix(path, prefix)) return { appName, prefix };
  }
  return null;
}

/**
 * 按路径导航：命中子应用时走内核跨应用导航，否则回退 router。
 *
 * @param path - 目标路径（如 '/ydsz-proj/execution/list'）
 */
export async function navigateByPath(path: string): Promise<void> {
  const matched = matchApp(path);

  if (matched) {
    const runtime = await loadRuntime();
    if (runtime?.navigateToApp) {
      const subPath = path.slice(matched.prefix.length);
      const result = runtime.navigateToApp(matched.appName, subPath);
      if (result.ok) return;
      logger.warn(`navigateToApp failed (${result.reason}), fallback to router: ${path}`);
    } else {
      runtime?.navigateTo(path);
      return;
    }
  }

  try {
    await router.push(path);
  } catch (error) {
    logger.warn(`Router navigate failed: ${path}`, error);
  }
}
