/**
 * 统一导出 — @ydsz/micro-kernel
 *
 * @path comm/effects/micro-kernel/src/index.ts
 * @author ydsz-team
 * @since 3.0.0
 */

// v4.0 P2-2: 灰度版本分流管理器 + v4.2.2 P3-5 扩展（组织白名单 + 标签路由 + 遥测回调）
export { getCanaryManager, resetCanaryManager } from './canary-manager';
export type {
  CanaryGlobalConfig,
  CanaryMode,
  CanaryResolutionEvent,
  CanaryTag,
  CanaryVersion,
} from './canary-manager';
// v4.2 P2-1/P2-2: 主子应用国际化与主题运行时同步 composable
export {
  initThemeForSubApp,
  onLocaleChange,
  onThemeChange,
  registerLocaleProvider,
  registerThemeProvider,
  useLocaleSync,
  useThemeSync,
} from './composables';
export type {
  ThemeMode,
  UseLocaleSyncOptions,
  UseLocaleSyncReturn,
  UseThemeSyncOptions,
  UseThemeSyncReturn,
} from './composables';
// v3.7.0: DevTools 管理面板（开发态可视化工具）
export { destroyMicroDevTools, enableMicroDevTools, toggleMicroDevTools } from './devtools-panel';
// v3.3: 公开 error-boundary i18n helpers，主应用可运行时切换降级 UI 文案语言
export {
  getCurrentLocale,
  getErrorFallbackMessagesByLocale,
  setCurrentLocale,
  setErrorFallbackMessages,
} from './error-boundary';
// v3.6: iframe 沙箱（跨框架子应用适配的基础）
export { createIframeSandbox } from './iframe-sandbox';
export type { IframeSandboxInstance, IframeRpcConfig } from './iframe-types';
// v3.7.0: 三级降级决策 — 自动静默重试 / 占重试计数读写
export {
  decideDegradationLevel,
  getNextAutoRetryDelay,
  getRetryCount,
  resetRetryCount,
  setRetryCount,
} from './error-boundary';
export type { ErrorFallbackMessages } from './error-boundary';
// v4.2 P1-1: 健康检查（ping 探测 + 内存估算）
export {
  clearLoadDuration,
  getAverageLoadDuration,
  getMemoryEstimate,
  recordLoadDuration,
  resetHealthCheck,
  runHealthCheck,
} from './health-check';
export type { AppHealthResult, KernelHealthReport, MemoryEstimate } from './health-check';
export { createKernel } from './kernel';
export {
  createCanaryManager,
  createDevToolsManager,
  createErrorBoundaryManager,
  createMessageBrokerManager,
  createPerformanceManager,
  createPreloadManager,
  createRoutePredictorManager,
  createSchedulerManager,
  createSpeculationRulesManager,
  createVersionManager,
} from './kernel-managers';
// v3.5 (C4): 资源预连接与模块预加载提示
export {
  clearLinkHints,
  injectModulePreload,
  injectPreconnect,
  preloadAppAssets,
  preloadManifest,
} from './link-hints';
// v4.2.2 P3-4: 子应用页面缓存状态记忆（滚动位置 + localStorage 持久化 + 编程式状态存取）
export {
  captureScrollPosition,
  clearAllPageCache,
  clearPageCacheForApp,
  configurePageCache,
  consumePersistedPageCache,
  getCacheSummary,
  getPageCachePolicy,
  hasPersistedPageCache,
  loadAppState,
  persistPageCache,
  removeAppState,
  resetPageCachePolicy,
  restoreScrollPosition,
  saveAppState,
} from './page-cache-manager';
export type { PageCachePolicy, PageCacheRecord, ScrollPosition } from './page-cache-manager';
// v3.3: 公开 Manifest 类型供主应用容器读取 routes 配置（骨架屏细化）
export type { LoadOptions, LoadResult, Manifest, ManifestRoute } from './loader';
// v4.2.1 L2: CSP nonce 配置（SRI 兼容）
export { setCspNonce } from './loader';
// v4.5 P2-02: 灰度指标闭环（失败率评估 / 回滚建议）
export {
  configureCanaryMetrics,
  evaluateCanaryHealth,
  recordCanaryOutcome,
  recordCanaryResolution,
  resetCanaryMetrics,
} from './canary-metrics';
export type {
  CanaryHealthAction,
  CanaryHealthDecision,
  CanaryMetricsOptions,
} from './canary-metrics';
// v4.4.1 F3: mount props 契约校验（灰度场景旧版本子应用提前降级）
export { verifyPropsContract } from './loader';
// v4.1 P0-A1: 管理器注册表 + 统一生命周期工厂
export { createManagerRegistry } from './manager-registry';
export type { DisposableManager } from './manager-registry';
// v3.7.0: 子应用点对点通信 — request/response + fire-and-forget
export {
  clearPendingRequests,
  registerAppMessageHandler,
  sendMessage,
  sendRequest,
  startMessageListener,
} from './message-broker';
export type { MessageHandler, MicroMessage } from './message-broker';
// v3.4: 公开预加载策略工厂，供主应用按需注册 frequency 策略
export {
  createFrequencyPreloadStrategy,
  createHoverPreloadStrategy,
  createIdlePreloadStrategy,
  createRoutePreloadStrategy,
  getPreloadManager,
  recordRouteTransition,
  resetPreloadManager,
} from './preload-strategy';
export type {
  AppUsageStats,
  PermissionChecker,
  PrefetchStrategy,
  PrefetchStrategyConfig,
  PreloadPriority,
  PreloadStrategy,
  PreloadStrategyOptions,
} from './preload-strategy';
export { createProxySandbox } from './proxy-sandbox';
export type { ProxySandboxInstance } from './proxy-sandbox';
// v3.7.0: 远程注册表适配器 — 支持运行时拉取子应用配置
export {
  clearRegistryCache,
  refreshRegistry,
  resolveAppEntry,
  resolveRegistry,
  setStaticRegistry,
} from './registry-adapter';
// v4.5 P2-01: 注册表完整性摘要与校验
export { computeRegistryDigest, verifyRegistryIntegrity } from './registry-integrity';
export type { RegistryIntegrityResult } from './registry-integrity';
// v4.0 P1-2: 路由预测引擎（马尔可夫链转移概率模型）
export { getRoutePredictor, resetRoutePredictor } from './route-predictor';
export type { Prediction } from './route-predictor';
// v4.4.0: 预加载命中率指标回环（sendBeacon 上报，数据驱动预测策略调优）
export {
  collectPreloadMetrics,
  setPreloadMetricsEndpoint,
  setupPreloadMetricsReporting,
} from './preload-metrics';
export type { PreloadMetricsSnapshot } from './preload-metrics';
export { enterSandbox, exitSandbox, getSandboxDiagnostics } from './sandbox';
export type { SandboxDiagnostics, SandboxInstance } from './sandbox';
// v4.0 P3-1: 沙箱策略统一接口（snapshot / proxy / iframe 三模式抽象）
export {
  createSandboxStrategy,
  IframeSandboxStrategy,
  ProxySandboxStrategy,
  ShadowSandboxStrategy,
  SnapshotSandboxStrategy,
} from './sandbox-strategy';
export type { SandboxStrategy } from './sandbox-strategy';
// v4.5 P1-04: Shadow DOM 容器工具（实验性，ADR-010）
export {
  adoptSubAppStyles,
  ensureShadowHost,
  mountSubAppToContainer,
  removeShadowHost,
  SHADOW_HOST_ATTR,
} from './shadow-container';
export {
  bindSchedulerContext,
  configureKeepAlive,
  createSchedulerContext,
  evictAllKeepAliveOnMemoryPressure,
  getAllInstances,
  getAppInstance,
  getKeepAliveConfig,
  getKeepAliveCount,
  getKeepAliveTTL,
  isKeepAliveEnabled,
  setKeepAlive,
  setKeepAliveTTL,
  setMaxKeepAliveApps,
  setPinnedApp,
  setStyleIsolation,
  setupVisibilityAutoRelease,
} from './scheduler';
export type { KeepAliveConfig } from './scheduler';
export type { SchedulerContext } from './scheduler';
// v4.2.1 N5: 运行时 CSS 作用域兜底
export {
  applyRuntimeCssScope,
  clearCssScopeFailureReports,
  removeRuntimeCssScope,
} from './runtime-css-scope';
// v4.3.2: 类型化通信契约层（action ↔ payload 编译期约束）
export {
  type ContractWithResponse,
  type MessageContract,
  type RequestOf,
  type ResponseOf,
  type TypedHandlerRegistrar,
  type TypedRequestOptions,
  type TypedSender,
  registerTypedHandler,
  sendTypedRequest,
} from './message-contract';
// v4.5 P1-03: 通信指标采集（计数 + 可插拔上报）
export {
  getMessageMetrics,
  recordMessageMetric,
  resetMessageMetrics,
  setMessageMetricsReporter,
} from './message-metrics';
export type {
  MessageMetricEvent,
  MessageMetricsReporter,
  MessageMetricsSnapshot,
} from './message-metrics';
// v4.5 P1-02: globalState 跨标签页同步（BroadcastChannel + storage 回退）
export { enableGlobalStateCrossTabSync } from './global-state-sync';
export type { GlobalStateSyncOptions } from './global-state-sync';
// v4.3.2: 子应用级性能归因（解决 Web Vitals 全局无法归属到子应用的问题）
export {
  AppPerformanceTracker,
  type AppPerformanceReport,
  type AppPerformanceSpan,
  type LongTaskAttribution,
  getAppPerformanceTracker,
  resetAppPerformanceTracker,
} from './app-performance';
// v3.6.0: 公开 GlobalStateBridge 类型，供外部扩展沙箱时使用
export type { GlobalStateBridge } from './scheduler';
// P0-P2: 公开 DeactivateResult 类型，供调用方感知 LRU 淘汰
export type { DeactivateResult } from './scheduler';
// v3.6.0: SandboxType 单一事实源在 micro-runtime，scheduler re-export
export type { SandboxType } from './scheduler';
// v4.2 P3-1: 骨架屏标准化配置接口
export {
  DEFAULT_SKELETON_CONFIG,
  isStandardSkeletonType,
  mergeSkeletonConfig,
  resolveSkeletonType,
  SkeletonType,
} from './skeleton-types';
export type { SkeletonConfig, SkeletonMatchRule } from './skeleton-types';
// v3.7.0: Speculation Rules API 集成 — 浏览器原生预取增强
export {
  applyPrefetchBoost,
  injectSpeculationRules,
  isSpeculationRulesSupported,
  removeSpeculationRules,
} from './speculation-rules';
// v4.2 P0-4: localStorage 统一抽象层
export {
  clearNamespace,
  getStorage,
  getStorageUsage,
  isStorageAvailable,
  removeStorage,
  setStorage,
  STORAGE_KEYS,
} from './storage-utils';
export type { StorageKey } from './storage-utils';
export { getVersionManager, resetVersionManager } from './version-manager';
export type { VersionManagerOptions, VersionUpdateResult } from './version-manager';
export { viteManifestPlugin } from './vite-plugin-manifest';
export type { ManifestPluginOptions, ManifestPluginRoute } from './vite-plugin-manifest';
// v4.0 P1-1 (公开): semver 兼容校验工具 —— 子应用 bootstrap 阶段版本断言
export { compareVersion, parseVersion, satisfiesVersion } from '@ydsz-core/shared/semver';

// v5.1.0: 依赖倒置注册 — 把 iframe 沙箱工厂注入 micro-runtime 的注册桥，
// 使 micro-runtime 不再静态依赖本包，消除 kernel↔runtime 循环依赖（turbo 构建阻断）
import { registerIframeSandboxFactory } from '@ydsz/micro-runtime';
import { createIframeSandbox } from './iframe-sandbox';

registerIframeSandboxFactory((appName, parentEl) => createIframeSandbox(appName, parentEl));
