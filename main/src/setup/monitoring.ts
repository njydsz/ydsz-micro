/**
 * 监控与运行期增强模块
 *
 * 负责前端监控（错误捕获 + Web Vitals）、灰度分流（Canary）、
 * DevTools Bridge、会话超时预警、跨标签页同步。
 *
 * 从 bootstrap.ts 拆出（原 v3.1/v4.0 逻辑），保持行为不变。
 *
 * @path main\src\setup\monitoring.ts
 * @author ydsz-team
 * @since 4.1.0
 */
import type { microRuntime } from '#/setup/micro-runtime';

import {
  enableMicroDevTools,
  evaluateCanaryHealth,
  getCanaryManager,
  recordCanaryOutcome,
  recordCanaryResolution,
  setMessageMetricsReporter,
} from '@ydsz/micro-kernel';
import { addBreadcrumb, setupMonitor } from '@ydsz/monitor';
import { useUserStore } from '@ydsz/stores';

import { createLogger } from '@ydsz-core/shared/utils';

import { useCrossTabSync } from '#/hooks/use-cross-tab-sync';
import { useSessionExpiryWarning } from '#/hooks/use-session-expiry-warning';
import { enableDevToolsBridge } from '#/monitoring/devtools-bridge';

/** 运行时日志器 */
const runtimeLogger = createLogger('MicroRuntime');

/** 子应用异常路由上报 action（与 ADR-011 对齐） */
export const ROUTER_ERROR_ACTION = 'router-error';
/** 宿主广播的异常路由事件名（供统一兜底 UI / DevTools 订阅） */
export const MICRO_ROUTER_ERROR_EVENT = 'micro-kernel:router-error';

/**
 * 安装前端监控（错误捕获 + Web Vitals）。
 * v3.1: 注入 release 版本（sourcemap 关联）+ getUserId（全链路追踪）+ 生产采样
 * v4.0 P0-3: 可选 Sentry 转发（设置 VITE_SENTRY_DSN 时启用）
 * v4.5 P0-1: 返回监控安装的 errorHandler，供 bootstrap 组合使用，避免被后续覆盖
 */
export function setupAppMonitoring(
  app: Parameters<typeof setupMonitor>[0],
): (err: unknown, instance: unknown, info: string) => void {
  const sentryDsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;
  setupMonitor(app, {
    getUserId: () => {
      try {
        return useUserStore().userInfo?.userId;
      } catch {
        return undefined;
      }
    },
    release: import.meta.env.VITE_APP_RELEASE || import.meta.env.VITE_APP_VERSION,
    // 生产环境高频错误采样 80%，开发环境全量
    sampleRate: import.meta.env.PROD ? 0.8 : 1,
    ...(sentryDsn ? { sentryDsn } : {}),
  });

  // 保存 setupMonitor 内部设置的 errorHandler（真正的监控上报逻辑）
  const monitorHandler = (
    app as {
      config: {
        errorHandler?: (err: unknown, instance: unknown, info: string) => void;
      };
    }
  ).config.errorHandler;

  // 返回包装后的 handler，确保监控上报不被覆盖
  return (err: unknown, instance: unknown, info: string): void => {
    monitorHandler?.(err, instance, info);
    runtimeLogger.error(info, err, instance);
  };
}

/**
 * 初始化灰度分流管理器（有远端 URL 或本地 fallback 配置时启用）。
 * Canary 在首次 prefetch 决策时影响子应用加载哪个版本（stable/canary）。
 */
export async function initCanaryManager() {
  try {
    const remoteUrl = import.meta.env.VITE_CANARY_CONFIG_URL;
    if (remoteUrl || import.meta.env.DEV) {
      await getCanaryManager().init({
        remoteUrl: remoteUrl || undefined,
      });
      // v4.5 P2-02: 分流命中标签 → 灰度指标（供失败率评估）
      getCanaryManager().onResolution((event) => {
        recordCanaryResolution(event.appName, event.resolvedTag);
      });
      runtimeLogger.info('Canary manager initialized');
    }
  } catch (error) {
    runtimeLogger.warn(`Canary init skipped: ${String(error)}`);
  }
}

/**
 * 开发态启用微前端 DevTools 面板（Alt+Shift+M 切换）。
 */
export function initMicroDevTools() {
  if (import.meta.env.DEV) {
    enableMicroDevTools();
  }
}

/**
 * v4.5 P1-03: 通信指标上报接线。
 *
 * 仅对异常事件（失败 / 超时 / 无 handler）记面包屑，避免正常消息刷屏；
 * 面包屑随错误上报一并送后端，可在监控中定位到子应用与 action。
 */
export function initMessageMetricsReporting(): void {
  setMessageMetricsReporter((event, snapshot) => {
    if (event === 'failures') {
      addBreadcrumb('custom', `micro-kernel 通信处理失败（累计 ${snapshot.failures}）`, {
        level: 'error',
        data: { ...snapshot },
      });
      return;
    }
    if (event === 'timeouts') {
      addBreadcrumb('custom', `micro-kernel 请求超时（累计 ${snapshot.timeouts}）`, {
        level: 'warning',
        data: { ...snapshot },
      });
      return;
    }
    if (event === 'unknownAction') {
      addBreadcrumb(
        'custom',
        `micro-kernel 收到无 handler 的消息（累计 ${snapshot.unknownAction}）`,
        {
          level: 'warning',
          data: { ...snapshot },
        },
      );
    }
  });
}

/**
 * v4.5 P1-12: 内核失败事件监控收口。
 *
 * 内核已在加载/挂载/降级处派发 `micro-kernel:error`（含 appName/error）；
 * 宿主统一转面包屑上报，定位到子应用与阶段。
 */
export function initKernelErrorReporting(): void {
  // 挂载成功 → 计一次成功样本（灰度闭环）
  window.addEventListener('micro-kernel:after-mount', (event) => {
    const detail = (event as CustomEvent<{ appName?: string }>).detail;
    if (detail?.appName) recordCanaryOutcome(detail.appName, true);
  });

  window.addEventListener('micro-kernel:error', (event) => {
    const detail = (event as CustomEvent<{ appName?: string; error?: string }>).detail;
    if (!detail?.appName) return;
    addBreadcrumb('error', `子应用 ${detail.appName} 加载/挂载失败`, {
      level: 'error',
      data: { ...detail },
    });

    // v4.5 P2-02: 计失败样本并评估是否建议回滚灰度
    recordCanaryOutcome(detail.appName, false);
    const decision = evaluateCanaryHealth(detail.appName);
    if (decision?.action === 'rollback') {
      addBreadcrumb('error', `灰度回滚建议：${detail.appName} — ${decision.reason}`, {
        level: 'error',
        data: { ...decision },
      });
      window.dispatchEvent(new CustomEvent('micro-kernel:canary-advice', { detail: decision }));
    }
  });
}

/**
 * v4.5 P1-10: 子应用异常路由上联。
 *
 * 子应用通过 microBridge.send('router-error', { path, type }) 上报内部
 * 404 / 无权限；宿主记录面包屑（可在监控中定位），供后续统一兜底 UI 接入。
 *
 * 注：运行时经延迟 import 获取（避免与 bootstrap 的循环依赖）；上方
 * `import type { microRuntime }` 仅供类型标注，不可作为值使用。
 */
export async function initRouterErrorReporting(): Promise<void> {
  let runtime: typeof microRuntime | null = null;
  try {
    runtime = (await import('#/bootstrap')).microRuntime ?? null;
  } catch {
    runtime = null;
  }
  runtime?.onAppMessage((message) => {
    if (message.action !== ROUTER_ERROR_ACTION) return;
    const payload = message.payload as { path?: string; type?: string } | undefined;
    if (!payload?.path) return;

    addBreadcrumb(
      'custom',
      `子应用 ${message.from} 路由异常（${payload.type ?? 'unknown'}）：${payload.path}`,
      {
        level: payload.type === 'forbidden' ? 'warning' : 'info',
        data: { ...payload, app: message.from },
      },
    );
    // 事件广播：供主壳统一兜底 UI / DevTools 订阅
    window.dispatchEvent(
      new CustomEvent(MICRO_ROUTER_ERROR_EVENT, { detail: { ...payload, app: message.from } }),
    );
  });
}

/**
 * 启用微前端运行时 DevTools Bridge —— 桥接生命周期事件到 Chrome Extension。
 * 启用条件：开发态自动启用；生产态需 localStorage 'micro-kernel:devtools' = '1'
 * kernel 实例在 registerMicroRuntime() 内 createKernel() 时被挂载到 window.__MICRO_KERNEL__
 */
export function initDevToolsBridge(runtime: typeof microRuntime) {
  if (window.__MICRO_KERNEL__) {
    enableDevToolsBridge({
      kernel: window.__MICRO_KERNEL__,
      microRuntime: runtime ?? undefined,
    });
  }
}

/**
 * 会话超时预警 + 跨标签页状态同步。
 * 必须在 initStores 之后、app 挂载之后调用（Pinia 与 effect scope 均已就绪）。
 */
export function setupSessionSync() {
  // E2: 会话超时预警（组件卸载时定时器自动清理）
  useSessionExpiryWarning();

  // F6: 跨标签页状态同步（登出/会话失效联动）
  useCrossTabSync();
}
