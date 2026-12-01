/**
 * 内核应用注册 — registerAppsInternal / addAppInternal
 *
 * 从 kernel.ts 提取的应用注册辅助函数，处理应用去重、
 * 实例创建、版本追踪与构建模式 manifest 预热。
 *
 * @path comm/effects/micro-kernel/src/kernel-registry.ts
 * @author ydsz-team
 * @since 4.2.1
 */

import type { MicroAppConfig } from '@ydsz/micro-runtime';

import { createLogger } from '@ydsz-core/shared/utils';

import { KernelError, KernelErrorCode } from './error-boundary';
import { getAppInstance, createAppInstance } from './scheduler';

/** 模块级日志器 */
const logger = createLogger('MicroKernel:Registry');

/**
 * 应用注册所需的依赖。
 */
export interface RegistryContext {
  /** 获取当前应用列表 */
  getApps: () => MicroAppConfig[];
  /** 设置应用列表 */
  setApps: (apps: MicroAppConfig[]) => void;
  /** 版本管理器：更新应用条目 */
  setAppEntries: (entries: Map<string, string>) => void;
}

/**
 * 嵌套微前端边界校验（ADR-011）。
 *
 * 当前版本不支持子应用内再嵌入内核；注册配置若声明 `parentKernelName`
 * 必须显式失败，避免静默忽略导致路由/生命周期行为不可预期。
 * 特殊场景可设 `VITE_MICRO_ALLOW_NESTED=1` 降级为 warn（仅调试用）。
 */
export function assertNoNestedKernel(app: MicroAppConfig): void {
  if (!app.parentKernelName) return;

  const allowNested =
    import.meta !== undefined &&
    (import.meta as { env?: Record<string, unknown> }).env?.VITE_MICRO_ALLOW_NESTED === '1';

  const message =
    `App "${app.name}" declares parentKernelName="${app.parentKernelName}", ` +
    'but nested micro-frontend is not supported by this kernel version (see ADR-011).';

  if (allowNested) {
    logger.warn(`${message}（VITE_MICRO_ALLOW_NESTED=1 已降级为警告）`);
    return;
  }
  throw new KernelError(KernelErrorCode.NESTED_KERNEL_UNSUPPORTED, `[MicroKernel] ${message}`);
}

/**
 * 创建应用注册辅助函数。
 *
 * @param ctx - 注册上下文
 * @returns registerAppsInternal 和 addAppInternal 函数
 */
export function createRegistryFunctions(ctx: RegistryContext) {
  function preloadManifestSafe(entry: string): void {
    import('./link-hints').then(({ preloadManifest }) => preloadManifest(entry));
  }

  function registerAppsInternal(newApps: MicroAppConfig[]): void {
    const apps = ctx.getApps();
    ctx.setApps([...new Set([...apps, ...newApps])]);
    for (const app of newApps) {
      assertNoNestedKernel(app);
      if (!getAppInstance(app.name)) createAppInstance(app);
    }
    ctx.setAppEntries(new Map(ctx.getApps().map((a) => [a.name, a.entry])));
    const isBuildMode = !(
      import.meta !== undefined &&
      (import.meta as { env?: Record<string, unknown> }).env?.DEV === true
    );
    if (isBuildMode) {
      for (const app of newApps) preloadManifestSafe(app.entry);
    }
  }

  function addAppInternal(app: MicroAppConfig): boolean {
    const apps = ctx.getApps();
    if (apps.some((a) => a.name === app.name)) {
      logger.warn(`addApp: app "${app.name}" already registered, skip`);
      return false;
    }
    ctx.setApps([...apps, app]);
    assertNoNestedKernel(app);
    if (!getAppInstance(app.name)) createAppInstance(app);
    ctx.setAppEntries(new Map(ctx.getApps().map((a) => [a.name, a.entry])));
    const isBuildMode = !(
      import.meta !== undefined &&
      (import.meta as { env?: Record<string, unknown> }).env?.DEV === true
    );
    if (isBuildMode) preloadManifestSafe(app.entry);
    logger.info(`addApp: registered "${app.name}"`);
    return true;
  }

  return { registerAppsInternal, addAppInternal };
}
