/**
 * 子应用版本更新提示与刷新策略（v4.5 P0-1/P0-2）
 *
 * <p>补齐 micro-kernel 已派发但无人消费的 `micro-kernel:version-update` 事件：
 * <ul>
 *   <li>检测到新版本 → 通知「立即刷新 / 关闭后延迟生效」</li>
 *   <li>立即刷新：清 manifest 缓存 → 卸载目标子应用 → 重新触发当前路由激活，
 *       避免整页 reload 丢失主壳状态（表单、标签页、主题等）</li>
 *   <li>延迟生效：写入 deferred 标记，由 micro-runtime 在下次路由激活前
 *       清缓存并卸载对应子应用（见 setup/micro-runtime.ts）</li>
 * </ul>
 *
 * <p>去重：同一 `appName@latestVersion` 只提示一次；重复轮询不会打扰用户。
 *
 * @path main\src\hooks\use-version-update.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { getCurrentScope, onScopeDispose } from 'vue';

import {
  type VersionUpdateResult,
  getStorage,
  removeStorage,
  setStorage,
  STORAGE_KEYS,
} from '@ydsz/micro-kernel';
import { showNotification, showToast } from '@ydsz/notification';

import { $t } from '#/locales';

/** 内核派发的版本更新事件名（与 version-manager.ts 保持一致） */
export const VERSION_UPDATE_EVENT = 'micro-kernel:version-update';

/** 延迟生效标记结构：appName → 目标版本号 */
type DeferredVersions = Record<string, string>;

/**
 * 运行时能力子集。
 *
 * 仅声明本模块用到的 API，避免直接依赖 bootstrap 的具体类型推导。
 */
interface VersionRefreshRuntime {
  clearManifestCache?: () => void;
  unmountApp: (name: string) => Promise<unknown>;
  navigateTo: (path: string) => void;
}

/**
 * 延迟加载 microRuntime。
 *
 * 与 use-tabbar-micro-sync 同模式：避免 hooks ↔ bootstrap 初始化期循环依赖。
 */
let runtimePromise: null | Promise<null | VersionRefreshRuntime> = null;
function loadRuntime(): Promise<null | VersionRefreshRuntime> {
  if (!runtimePromise) {
    runtimePromise = import('#/bootstrap')
      .then((m) => (m.microRuntime as null | VersionRefreshRuntime) ?? null)
      .catch(() => null);
  }
  return runtimePromise;
}

/** 已提示过的版本键（appName@version），避免 5 分钟轮询重复打扰 */
const notifiedKeys = new Set<string>();

/** 监听器是否已安装（幂等） */
let installed = false;

/* ============================================================ */
/* 延迟生效存储                                                     */
/* ============================================================ */

/** 读取全部待生效版本 */
function readDeferredVersions(): DeferredVersions {
  return getStorage<DeferredVersions>(STORAGE_KEYS.DEFERRED_VERSION, {});
}

/** 持久化待生效版本 */
function writeDeferredVersions(map: DeferredVersions): void {
  if (Object.keys(map).length === 0) {
    removeStorage(STORAGE_KEYS.DEFERRED_VERSION);
    return;
  }
  setStorage(STORAGE_KEYS.DEFERRED_VERSION, map);
}

/**
 * 记录某子应用为「延迟生效」。
 *
 * 通知被关闭（手动或自动到期）时调用；下一次路由激活到该子应用前，
 * micro-runtime 会消费该标记并强制重载新版本。
 *
 * @param appName - 子应用名
 * @param version - 目标版本号
 */
export function deferVersionRefresh(appName: string, version: string): void {
  const map = readDeferredVersions();
  map[appName] = version;
  writeDeferredVersions(map);
  showToast.info($t('microKernel.versionUpdate.deferredToast', { appName }), { duration: 3000 });
}

/**
 * 消费某子应用的延迟生效标记。
 *
 * @param appName - 子应用名
 * @returns 目标版本号；无标记时返回 null
 */
export function consumeDeferredVersionRefresh(appName: string): null | string {
  const map = readDeferredVersions();
  const version = map[appName];
  if (!version) return null;
  delete map[appName];
  writeDeferredVersions(map);
  return version;
}

/**
 * 是否存在任意待生效的子应用版本。
 *
 * @returns 是否有延迟生效标记
 */
export function hasPendingVersionRefresh(): boolean {
  return Object.keys(readDeferredVersions()).length > 0;
}

/* ============================================================ */
/* 立即刷新                                                        */
/* ============================================================ */

/**
 * 立即刷新指定子应用到新版本。
 *
 * 步骤：清 loader manifest 缓存 → 卸载目标子应用 → 以当前 URL 重新触发
 * 路由激活（pushState 由内核 history 补丁转为 route-change 事件）。
 *
 * @param appName - 子应用名
 * @returns 是否成功发起刷新
 */
export async function applyImmediateVersionRefresh(appName: string): Promise<boolean> {
  const runtime = await loadRuntime();
  if (!runtime) return false;

  try {
    runtime.clearManifestCache?.();
    await runtime.unmountApp(appName);
  } catch {
    return false;
  }

  const target = `${window.location.pathname}${window.location.search}`;
  runtime.navigateTo(target);
  return true;
}

/* ============================================================ */
/* 事件处理                                                        */
/* ============================================================ */

/**
 * 处理一次版本更新结果：去重后弹出可操作通知。
 *
 * @param result - 版本检测结果
 */
export function handleVersionUpdateResult(result: VersionUpdateResult): void {
  if (!result?.hasUpdate || !result.appName || !result.latestVersion) return;

  const key = `${result.appName}@${result.latestVersion}`;
  if (notifiedKeys.has(key)) return;
  notifiedKeys.add(key);

  showNotification.info({
    title: $t('microKernel.versionUpdate.title', { appName: result.appName }),
    description: $t('microKernel.versionUpdate.description', {
      current: result.currentVersion,
      latest: result.latestVersion,
    }),
    // 常驻直到用户处理；关闭即视为「稍后生效」
    duration: 0,
    action: {
      label: $t('microKernel.versionUpdate.refresh'),
      onClick: () => {
        void applyImmediateVersionRefresh(result.appName);
      },
    },
    onClose: () => {
      deferVersionRefresh(result.appName, result.latestVersion);
    },
  });
}

/**
 * 启动版本更新提示（在 bootstrap 中调用一次）。
 *
 * @remarks 必须在微前端运行时注册之后调用，保证刷新链路可用。
 */
export function useVersionUpdate(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;

  const onEvent = (event: Event): void => {
    handleVersionUpdateResult((event as CustomEvent<VersionUpdateResult>).detail);
  };
  window.addEventListener(VERSION_UPDATE_EVENT, onEvent);

  if (getCurrentScope()) {
    onScopeDispose(() => {
      window.removeEventListener(VERSION_UPDATE_EVENT, onEvent);
      installed = false;
    });
  }
}

/**
 * 重置模块级状态（仅供测试使用）。
 */
export function resetVersionUpdateState(): void {
  notifiedKeys.clear();
  writeDeferredVersions({});
}
