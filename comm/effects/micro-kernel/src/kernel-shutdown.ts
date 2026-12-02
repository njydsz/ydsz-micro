/**
 * 内核关闭逻辑 — _stop() 方法体
 *
 * 从 kernel.ts 提取的内核停止/清理流程，用于 HMR / 测试环境重启。
 *
 * 清理内容：
 * - 路由监听与 history 补丁
 * - 卸载全部子应用
 * - 重置闭包级状态
 * - 释放全部管理器
 * - 清理 loader 模块级缓存
 * - 恢复全新调度器上下文
 *
 * @path comm/effects/micro-kernel/src/kernel-shutdown.ts
 * @author ydsz-team
 * @since 4.2.1
 */

import type { ManagerRegistry } from './manager-registry';
import type { GlobalStateAPI } from './global-state';
import type { LifecycleHookRegistry } from './lifecycle-hooks';

import { createLogger } from '@ydsz-core/shared/utils';

import {
  createCanaryManager,
  createDevToolsManager,
  createErrorBoundaryManager,
  createHealthCheckerManager,
  createMessageBrokerManager,
  createPerformanceManager,
  createPreloadManager,
  createRoutePredictorManager,
  createSchedulerManager,
  createSpeculationRulesManager,
  createVersionManager,
} from './kernel-managers';
import { clearManifestCache } from './loader';
import { createGlobalStateSyncManager } from './global-state-sync';
import {
  bindSchedulerContext,
  createSchedulerContext,
  deactivateApp,
  getAllInstances,
} from './scheduler';

/** 模块级日志器 */
const logger = createLogger('MicroKernel:Shutdown');

/**
 * 关闭所需的状态访问器与依赖。
 */
export interface ShutdownContext {
  /** 获取路由同步清理函数 */
  getRouterSyncCleanup: () => (() => void) | null;
  /** 设置路由同步清理函数 */
  setRouterSyncCleanup: (cleanup: (() => void) | null) => void;
  /** 获取可见性清理函数 */
  getVisibilityCleanup: () => (() => void) | null;
  /** 设置可见性清理函数 */
  setVisibilityCleanup: (cleanup: (() => void) | null) => void;
  /** 获取预加载指标上报清理函数（v4.4.0） */
  getMetricsCleanup: () => (() => void) | null;
  /** 设置预加载指标上报清理函数（v4.4.0） */
  setMetricsCleanup: (cleanup: (() => void) | null) => void;
  /** 获取当前 AbortController */
  getAbortController: () => AbortController | null;
  /** 设置当前 AbortController */
  setAbortController: (controller: AbortController | null) => void;
  /** 重置活跃应用名 */
  resetActiveAppName: () => void;
  /** 重置切换令牌 */
  resetSwitchToken: () => void;
  /** 全局状态 API */
  globalStateAPI: GlobalStateAPI;
  /** 生命周期钩子注册表 */
  lifecycleHooks: LifecycleHookRegistry;
  /** 重置应用列表 */
  resetApps: () => void;
  /** 重置 started 状态 */
  resetStarted: () => void;
  /** 管理器注册表 */
  registry: ManagerRegistry;
}

/**
 * 阶段一：执行并清空订阅类清理函数（路由同步 / 可见性 / 预加载指标）。
 */
function releaseSubscriptionCleanups(ctx: ShutdownContext): void {
  ctx.getRouterSyncCleanup?.();
  ctx.setRouterSyncCleanup(null);
  ctx.getVisibilityCleanup?.();
  ctx.setVisibilityCleanup(null);
  ctx.getMetricsCleanup?.();
  ctx.setMetricsCleanup(null);
}

/**
 * 阶段二：中止未完成的切换异步链路。
 */
function abortPendingSwitch(ctx: ShutdownContext): void {
  // v4.2.1 P0-N2: 中止未完成的切换异步链路
  ctx.getAbortController?.()?.abort();
  ctx.setAbortController(null);
}

/**
 * 阶段三：卸载全部处于 MOUNTED 状态的子应用实例。
 */
async function unloadMountedInstances(): Promise<void> {
  for (const instance of getAllInstances()) {
    if (instance.status === 'MOUNTED') {
      await deactivateApp(instance);
    }
  }
}

/**
 * 阶段四：重置闭包级状态（P0-A2）。
 */
function resetClosureState(ctx: ShutdownContext): void {
  ctx.resetActiveAppName();
  ctx.resetSwitchToken();
  ctx.globalStateAPI.reset();
  ctx.lifecycleHooks.clear();
  ctx.resetApps();
  ctx.resetStarted();
}

/**
 * 阶段五：向 ManagerRegistry 注册全部管理器并统一释放（P0-A1 / v4.1）。
 */
async function releaseAllManagers(registry: ManagerRegistry): Promise<void> {
  registry.register(createSchedulerManager());
  registry.register(createVersionManager());
  registry.register(createPreloadManager());
  registry.register(createCanaryManager());
  registry.register(createRoutePredictorManager());
  registry.register(createMessageBrokerManager());
  registry.register(createGlobalStateSyncManager());
  registry.register(createPerformanceManager());
  registry.register(createSpeculationRulesManager());
  registry.register(createErrorBoundaryManager());
  registry.register(createDevToolsManager());
  registry.register(createHealthCheckerManager());

  await registry.disposeAll();
}

/**
 * 阶段六：清理 loader 模块级缓存并恢复全新调度器上下文（P0-N1）。
 */
function restoreFreshRuntimeContext(): void {
  // 清理 loader 模块级缓存（非单例管理器，独立清理）
  clearManifestCache();

  // v4.2.1 P0-N1: 恢复全新调度器上下文（释放本内核持有的实例集）
  bindSchedulerContext(createSchedulerContext());
}

/**
 * 创建内核 _stop() 方法体。
 *
 * 清理所有注册，用于 HMR / 测试环境重启。
 *
 * @param ctx - 关闭上下文
 * @returns _stop 函数
 */
export function createStopFunction(ctx: ShutdownContext) {
  return async function _stop(): Promise<void> {
    releaseSubscriptionCleanups(ctx);
    abortPendingSwitch(ctx);
    await unloadMountedInstances();
    resetClosureState(ctx);
    await releaseAllManagers(ctx.registry);
    restoreFreshRuntimeContext();

    logger.info('Stopped');
  };
}
