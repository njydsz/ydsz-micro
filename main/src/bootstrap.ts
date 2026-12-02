/**
 * 应用引导程序，初始化全局插件和配置
 *
 * v3.0: 基于 @ydsz/micro-kernel 自研 ESM 原生微前端运行时，
 *       通过 @ydsz/micro-runtime 接口层完成内核注册与子应用生命周期管理。
 * v4.1: 拆分职责 —— 应用装配（setup/app）、微前端运行时（setup/micro-runtime）、
 *       监控与运行期增强（setup/monitoring）。本文件仅保留编排逻辑。
 *
 * @path main\src\bootstrap.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { initLogger } from '@ydsz-core/shared/utils';

import { featureFlagsOptions, registerApplicationFlags } from './feature-flags';
import { useVersionUpdate } from './hooks/use-version-update';
import { setupApp } from './setup/app';
import { runSharedDependencyCheck } from './setup/singleton-check';
import { initTenant } from './setup/tenant';
import { microRuntime, registerMicroRuntime } from './setup/micro-runtime';
import {
  initCanaryManager,
  initDevToolsBridge,
  initKernelErrorReporting,
  initMessageMetricsReporting,
  initMicroDevTools,
  initRouterErrorReporting,
  setupAppMonitoring,
  setupSessionSync,
} from './setup/monitoring';

// 保留历史导出契约：外部模块（subapp/index.vue、use-tabbar-micro-sync.ts）通过
// `import { microRuntime } from '#/bootstrap'` 访问运行时的只读绑定。
export { microRuntime };

/**
 * 应用引导启动。
 *
 * 顺序约定：
 *   1. 日志系统（生产默认 INFO，开发默认 DEBUG）
 *   2. 功能开关（Pinia 之前注册定义，远程加载失败降级默认值）
 *   3. Vue 应用装配（适配器/指令/i18n/Pinia/路由守卫/动效/标题）
 *   4. 挂载 + 微前端运行时（app.mount 同步渲染后注册，避免容器空白竞态）
 *   5. 监控 / 灰度 / DevTools / 会话同步（挂载后异步增强）
 */
async function bootstrap(namespace: string) {
  // E6: 初始化日志系统（生产默认 INFO，开发默认 DEBUG）
  // localStorage 'YDSZ:debug' 可运行期覆盖调试过滤
  initLogger({ isDev: import.meta.env.DEV });

  // 功能开关：先注册定义，保证默认值尽早生效
  registerApplicationFlags();

  // 创建并装配 Vue 应用（不阻塞后续微前端运行时注册）
  const app = await setupApp(namespace);

  // 注册 loading 拦截器（必须在 initStores 之后，setupApp 内部已初始化 Pinia）
  const { initRequestLoading } = await import('#/api/request');
  await initRequestLoading();

  // 远程开关依赖请求客户端读取 Pinia 中的登录态，
  // 必须等 setupApp 安装 Pinia 之后再初始化，否则会因无活跃 Pinia 而失败。
  const { initFeatureFlags } = await import('@ydsz-core/feature-flags');
  await initFeatureFlags(featureFlagsOptions());

  // 安装前端监控（错误捕获 + Web Vitals）+ Sentry 转发
  // v4.5 P0-1: setupAppMonitoring 返回组合后的 handler（监控上报 + 日志兜底）
  app.config.errorHandler = setupAppMonitoring(app);

  app.mount('#app');

  // v3.1 修复：app.mount 同步渲染，#subapp-container 已就绪，
  // 直接同步注册微前端运行时，避免此前 readyState 延迟导致的初始路由
  // 匹配与子应用激活时序竞态（直连子应用 URL 时可能出现容器空白闪烁）。
  registerMicroRuntime();

  // v4.5 P0-1: 版本更新提示闭环 —— 消费内核派发的 version-update 事件，
  // 提供「立即刷新 / 延迟生效」两种策略（必须在运行时注册之后）。
  useVersionUpdate();

  // v4.5 P0-07: 共享依赖单例自检（Vue / Pinia / Vue Router 必须同源唯一实例）
  runSharedDependencyCheck();

  // v4.5 P1-03: 通信指标上报接线（失败/超时/无 handler 记面包屑）
  initMessageMetricsReporting();

  // v4.5 P1-10: 子应用异常路由上联（面包屑 + 宿主事件；异步取得运行时）
  await initRouterErrorReporting();

  // v4.5 P1-12: 内核失败事件监控收口（加载/挂载/降级失败统一上报）
  initKernelErrorReporting();

  // v4.0 P2-1: 启用微前端运行时 DevTools Bridge —— 桥接生命周期事件到 Chrome Extension
  initDevToolsBridge(microRuntime);

  // v3.7.0: 开发态启用微前端 DevTools 面板（Alt+Shift+M 切换）
  initMicroDevTools();

  // v4.0 P2-2: 初始化灰度分流管理器（有远端 URL 或本地 fallback 配置时启用）
  // Canary 在首次 prefetch 决策时影响子应用加载哪个版本（stable/canary）
  await initCanaryManager();

  // E2/F6: 会话超时预警 + 跨标签页状态同步（必须在 initStores 之后、app 挂载之后调用）
  setupSessionSync();

  // P0-1: 初始化多租户上下文（注入租户加载器，使顶栏租户切换器可用）
  initTenant();

  return app;
}

export { bootstrap };
