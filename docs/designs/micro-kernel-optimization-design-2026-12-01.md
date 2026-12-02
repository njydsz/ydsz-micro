# micro-kernel 微前端运行时优化设计（2026-12-01）

- **作者**: ydsz-team（架构评审稿）
- **关联 ADR**:
  [ADR-010](decisions/adr-010-sandbox-matrix-v2.md)、[ADR-011](decisions/adr-011-cross-app-navigation-and-nesting-boundary.md)
- **任务拆解**: [任务清单](tasks/micro-kernel-optimization-tasks.md)
- **范围**: P0 + P1 + P2 全量路线图（用户已确认）

---

## 1. 背景与目标

ydsz-micro 采用自研 `micro-kernel` ESM 原生微前端运行时，承载 9 个 Vue
3 子应用（注册表见 `comm/constants/src/micro-apps.ts`）。对 qiankun / wujie /
micro-app / Garfish / single-spa / Module
Federation 的对照评估表明：**加载调度、灰度分流、SRI/CSP、保活 LRU、路由预测等能力已处于主流框架之上**，但存在若干"能力已建、闭环未合"的体验缺口。

本设计的目标：

1. **闭环**：把已建成的检测/事件能力接到用户可感知的 UI 与监控上（版本更新、错误、通信）。
2. **治理**：给通信、导航、隔离建立契约与边界，降低跨团队与异构接入成本。
3. **质量**：把微前端关键链路从"单元测试覆盖"提升到"端到端场景覆盖 + 性能基线"。
4. **体验**：消除 dev/prod 行为差异的口口相传知识，让新成员一条命令跑通。

**非目标**：不替换自研内核（ADR-001 结论继续有效）；不引入 qiankun/wujie；不在本期实现嵌套微前端（改为显式声明边界，见 ADR-011）。

---

## 2. 现状能力基线

| 能力      | 现状                                                                         | 证据                                          |
| --------- | ---------------------------------------------------------------------------- | --------------------------------------------- |
| 加载链路  | manifest + 原生 ESM dynamic import；dev 直连子应用 `/src/main.ts`            | `micro-kernel/src/loader.ts`                  |
| 依赖单例  | importmap 三级策略 core/core-ui/all + self-host vendor                       | `conf/vite-config/src/micro-shared-deps.ts`   |
| 样式隔离  | 构建期 `[data-micro-app]` PostCSS 前缀 + runtime CSSOM 兜底                  | `plugins/micro-scoped-postcss.ts`             |
| 资源调度  | keep-alive + LRU + TTL + 内存压力/可见性释放                                 | `scheduler*.ts`、`page-cache-*`               |
| 预加载    | idle/hover/route(马尔可夫)/frequency 四策略 + speculation rules + 命中率回环 | `preload-*`、`route-predictor*`               |
| 安全      | manifest SRI(CSS+JS)、strictIntegrity、props 契约指纹、CSP nonce             | `loader.ts`、`vite-plugin-manifest.ts`        |
| 版本/灰度 | version-manager 5min 轮询 + canary 分流                                      | `version-manager.ts`、`canary-*`              |
| 错误降级  | 静默重试 → 占位 UI → 整页跳转                                                | `error-degradation.ts`、`error-boundary.ts`   |
| 调试      | Chrome MV3 DevTools 扩展 + 内置面板（Alt+Shift+M）                           | `chrome/`、`devtools-*`                       |
| 部署      | MICRO_APPS 单一源 → registry/nginx/Docker/base 校验                          | `bash/gen-registry.mts`、`gen-nginx-conf.mts` |

---

## 3. 差距分析

### 3.1 与主流框架的相对位置

| 维度         | qiankun         | wujie     | micro-app    | Garfish    | ydsz 现状                                                        |
| ------------ | --------------- | --------- | ------------ | ---------- | ---------------------------------------------------------------- |
| JS 隔离      | Proxy+快照      | iframe    | with+Proxy   | 双模式     | 快照/Proxy/iframe；ESM 下 Proxy 无法拦顶层全局                   |
| CSS 隔离     | 弱              | 天然      | 天然(shadow) | 较好       | 构建期前缀+运行时兜底；跳过 body/html/:root，仅自有链路          |
| 同名多实例   | 支持            | 支持      | 支持         | 支持       | **不支持（单例假设）**                                           |
| 嵌套微前端   | 支持            | 部分      | 支持         | 支持       | **不支持（字段预留但被忽略）**                                   |
| 路由同步     | popstate+劫持   | sync      | 自动         | 自动       | popstate+history 补丁；跨应用导航 API 仅裸 pushState             |
| 通信         | initGlobalState | props+bus | CustomEvent  | 事件+store | globalState+messageBus+microBridge；无类型契约/无跨 tab/未接监控 |
| 保活/预加载  | 基础            | 基础      | 基础         | 基础       | **领先**（LRU/TTL/马尔可夫/命中率回环）                          |
| 版本/灰度    | 自研            | 自研      | 自研         | 自研       | 内建，但更新触达断裂                                             |
| DX 一致性    | 成熟插件        | 好        | 好           | 中         | dev 跨域直引+importmap，缺一致性自检                             |
| 专项质量保障 | 社区            | 社区      | 社区         | 社区       | 单测有回归，E2E 场景基本空白                                     |

### 3.2 六类核心问题（按证据）

**G1 版本更新"检测到但没人知道"** `version-manager.ts` 派发
`micro-kernel:version-update`
并清 manifest 缓存；全仓检索该事件无任何监听者；`main/src/setup/micro-runtime.ts`
的 `onVersionCheck`
仅打印日志（注释仍留 TODO）。结果：子应用发版后宿主用户无提示、无自动生效路径。

**G2 通信层不可治理** message-broker 基于 window
CustomEvent，action/payload 无契约、无 schema；请求-响应无重试/取消；未知 handler 仅 debug 日志；仓库已有 BroadcastChannel（`comm/@core/base/shared/cache/broadcast-channel.ts`）但 broker/globalState 未接入；通信未纳入 ADR-006 监控。

**G3 隔离矩阵实际只用一档半** ADR-007 冻结 iframe；proxy 在 ESM 下边界已在
`types-app-config.ts` 自述；无 Shadow DOM 档；构建期作用域对
`:global`/`body`/`html`/`:root` 静默跳过；异构接入无演进路径。

**G4 路由/导航能力单薄** `navigateTo(path)`
仅 pushState；菜单/tabbar/命令面板各自拼 basename；`parentKernelName`
被静默忽略；子应用内部 404 不上联宿主。

**G5 质量保障结构不对称**
内核单测覆盖沙箱/loader/broker/router，但切换、保活恢复、通信往返、降级链路无端到端覆盖（`tests/e2e/specs/navigation.e2e.ts`
仅验挂载/title）；ADR-001 关于"单测已移除"的表述与现状矛盾；无性能基线门禁。

**G6 dev/prod 一致性靠人肉**
dev 直引子应用 TS 入口 + 主应用 importmap 提供共享依赖；`shareStrategy`
由 package.json 声明，无启动自检；`sync:shared-deps` 需人工记忆。

---

## 4. 方案详述

### P0｜体验闭环与质量底线（2–3 周）

#### P0-1 版本更新闭环

- **问题**：G1。
- **改动点**：
  - main 新增 `hooks/use-version-update.ts`：监听
    `micro-kernel:version-update`，经 `@ydsz/notification`
    提供「有新版本 · 立即刷新 / 稍后」。
  - 刷新实现：`clearManifestCache() → unmountApp(active) → navigateTo(currentPath)`（复用现有 API），避免整页 reload 丢失 shell 状态。
  - 运行中刷新策略：若当前处于编辑态，复用 `onRouteActivate`
    守卫语义弹「离开确认」；或延迟到切走时生效（`activate/deactivate` 已具备）。
  - `setup/micro-runtime.ts` 的 `onVersionCheck` 从日志改为调用上述 hook。
- **接口变更**：无破坏性；新增 hook 与 i18n key（zh-CN/en-US）。
- **验收**：①子应用发版后 ≤5min 宿主出现提示；②点击刷新后当前应用加载新版本且无白屏；③编辑态有离开确认；④事件漏听时有测试兜底。
- **风险**：强制刷新丢用户状态 → 用延迟生效 + 守卫缓解。

#### P0-2 微前端专项 E2E 与集成用例

- **问题**：G5。
- **改动点**：新增 `tests/e2e/specs/micro-frontend.e2e.ts`：
  1. 菜单切换 A→B，断言 `#subapp-container` 内容替换与应用名标识；
  2. keep-alive：A 滚动/填表 → 切 B → 切 A，状态保留；
  3. 通信：`sendRequestToApp` 往返 + 超时拒绝；
  4. 降级：mock 子应用 404/失败 → 错误遮罩 → 手动重试 → 整页跳转。内核侧补只读诊断快照（活跃沙箱数、残留监听/定时器计数）供断言。
- **验收**：纳入
  `test:e2e:smoke`，CI 阻断；新增用例全绿；卸载后 window 无新增键、无残留 timer/listener。
- **风险**：E2E 依赖 dev server 全量启动 → 用 turbo filter 或 mock
  entry 控制时长。

#### P0-3 dev/prod 依赖一致性自检

- **问题**：G6。
- **改动点**：
  - importmap 注入实例指纹（Vue/Pinia/Router 的构建版本短哈希）；子应用 bootstrap 阶段校验自身解析到的实例与宿主一致，不一致抛带修复命令的
    `KernelError`（含 `pnpm sync:shared-deps` 指引）。
  - `pnpm dev` 前置执行 `sync:shared-deps --check`（turbo 依赖编排）。
  - 提供 env 逃生开关 `VITE_SKIP_SINGLETON_CHECK=1`（仅 DEV 生效）。
- **验收**：人为改坏 shareStrategy → 启动即报明确错误；正常 `pnpm dev`
  一次通过；CI 加一条断言。
- **风险**：误报影响体验 → 仅在 DEV 硬报，PROD 只告警不阻断。

#### P0-4 文档口径修正

- **问题**：G5（文档债）。
- **改动点**：README 应用数 8→9、删除 Element
  Plus 表述、补 v4.5 能力（加载去重/契约指纹/strict
  SRI）；ADR-001 更新"单测已移除"为现状；`docs/decisions/README.md`
  索引补录 008/009/010/011。
- **验收**：增加 `check:registry-docs`（或并入
  `gen:registry:check`）比对 MICRO_APPS 与 README 表格行数。

### P1｜能力补齐（1–2 个月）

#### P1-1 通信治理与跨标签页同步

- **问题**：G2。
- **改动点**：
  - typed bridge：定义 action 契约（TS 联合类型 + 构建期生成 JSON
    Schema），`sendRequestToApp` 增加 `timeout/retry/AbortSignal`；
  - globalState 关键切片（user/theme/locale）经 BroadcastChannel +
    storage 兜底跨 tab 同步；
  - 消息量、失败率、未知 action、超时率上报 `@ydsz/monitor`（对齐 ADR-006）。
- **验收**：typed bridge 用例；跨 tab
  globalState 一致性用例；监控可查询通信失败；未知 action 告警。
- **风险**：BroadcastChannel 在旧 Safari 不可用 → storage
  fallback；消息量上升 → 采样上报。

#### P1-2 隔离矩阵补齐：Shadow DOM 档（ADR-010）

- **问题**：G3。
- **改动点**：`SandboxType` 扩展 `'shadow'`（含 `MicroAppSandboxType`
  同步）；`sandbox-strategy.ts`
  实现 shadow 挂载/卸载；PostCSS 违规 build 上报；`styleIsolation: off|scope|shadow`
  策略化。
- **验收**：一个真实子应用 shadow 档零外溢；`check:exports` /
  `check:sandbox-boundary` 通过；ADR-007 标注部分替代。
- **风险**：组件库弹层 teleport 到 body → 需在 shadow 容器内提供
  `teleport-target` 或改用 shadow 感知的弹层方案；先灰度一个子应用。

#### P1-3 跨应用导航 API 与嵌套边界（ADR-011）

- **问题**：G4。
- **改动点**：`navigateToApp(appName, subPath, options)`（basename 拼接、权限守卫、tab 复用/新开回调注入）；`parentKernelName`
  启动即检测报错；`router-error` 上联宿主并接入监控。
- **验收**：API 单测全覆盖；菜单/tabbar 改用该 API；误配嵌套字段出现明确报错；子应用 404 在监控可见。
- **风险**：tab 逻辑与内核解耦需要回调设计 → 保持内核零 Vue 依赖。

#### P1-4 运行时观测面板 2.0

- **问题**：G1/G2/G5 的可观测收口。
- **改动点**：内置面板扩展：活跃实例、保活/LRU 状态、最近加载耗时分布、错误/降级计数、预加载命中率、通信失败率；`error-boundary`
  全链路失败统一上报 monitor；版本更新事件与面板状态联动。
- **验收**：Alt+Shift+M 面板可查全部指标；一次注入 load 失败能在监控定位到子应用名与阶段（beforeLoad/afterLoad/beforeMount/error）。
- **风险**：指标采集开销 → 采样 + 空闲聚合。

### P2｜长期演进（单独立项）

| 编号 | 主题                       | 关键内容                                                         | 验收                       |
| ---- | -------------------------- | ---------------------------------------------------------------- | -------------------------- |
| P2-1 | registry 完整性            | registry.json 增 SRI/签名，防投毒                                | 篡改 registry 被拒并告警   |
| P2-2 | 灰度闭环                   | canary 按加载成功率/错误率自动扩量/回滚                          | 模拟劣化自动回滚，指标可查 |
| P2-3 | 性能预算                   | 冷/热加载、切换 P75 基线门禁（复用 `playwright.perf.config.ts`） | 超标 CI 阻断               |
| P2-4 | Module Federation 边界研究 | MF 与 importmap 分工；React 子应用 iframe 桥接是否 MF 化         | 产出 ADR                   |
| P2-5 | 接入 CLI 一体化            | MICRO_APPS → 菜单/路由/nginx/registry/dev 端口冲突检查/脚手架    | 一条命令新建子应用并联调   |

---

## 5. 排期与里程碑（建议）

| 里程碑 | 周期       | 交付                                |
| ------ | ---------- | ----------------------------------- |
| M1     | 第 1–2 周  | P0-1、P0-3、P0-4                    |
| M2     | 第 2–3 周  | P0-2、P1-4                          |
| M3     | 第 4–6 周  | P1-1、P1-3                          |
| M4     | 第 7–10 周 | P1-2（含 ADR-010 定稿）、P2-1、P2-2 |
| M5     | 第 11 周起 | P2-3 / P2-4 / P2-5 单独立项         |

---

## 6. 风险与回滚

| 风险                         | 缓解                                  |
| ---------------------------- | ------------------------------------- |
| 强制刷新丢用户状态           | 延迟生效 + `onRouteActivate` 离开确认 |
| Shadow DOM 与弹层/主题不兼容 | per-app 灰度，提供 `off               | scope | shadow` 回退 |
| dev 自检误报                 | 仅 DEV 硬报 + env 逃生开关            |
| BroadcastChannel 兼容        | storage fallback                      |
| 指标采集开销                 | 采样 + 空闲聚合                       |
| 文档/ADR 落成即过期          | 索引与 registry 一致性门禁            |

---

## 7. 附录：证据文件索引

- 版本断裂：`comm/effects/micro-kernel/src/version-manager.ts`、`main/src/setup/micro-runtime.ts`
- 通信：`comm/effects/micro-kernel/src/message-broker.ts`、`standard-props.ts`
- 隔离：`sandbox.ts`、`proxy-sandbox.ts`、`iframe-sandbox.ts`、`conf/vite-config/src/plugins/micro-scoped-postcss.ts`
- 路由/导航：`kernel-router.ts`、`kernel.ts`、`comm/constants/src/micro-apps.ts`
- 质量：`tests/e2e/specs/navigation.e2e.ts`、`comm/effects/micro-kernel/src/*.test.ts`
- DX：`loader.ts`（dev 分支）、`conf/vite-config/src/config/application.ts`、`micro-shared-deps.ts`

---

## 8. 落地状态（2026-12-01）

P0 / P1 / P2 全部条目已实施并附单测；详细状态与未验证项见
[任务清单](../tasks/micro-kernel-optimization-tasks.md#实施状态2026-12-01-首批)。

门禁结果：`pnpm lint`（全仓，--max-warnings=0）通过；`pnpm type-check`（ratchet）通过且无新增错误；`pnpm vitest run`
2639 用例中 2638 通过（1 例为并行负载下的既有抖动）。

E2E：微前端专项 `tests/e2e/specs/micro-frontend.e2e.ts` 本机以固定 Chromium 运行
**3/3 通过** （含认证注入 `tests/e2e/support/auth.ts`：预置 token + mock
userinfo/menus，守卫放行后验证注册数量、子应用路由可达、沙箱诊断空闲态零残留）。顺带修复主壳未装配
`@ydsz/shared-auth` 共享请求客户端（登录态直连报
`requestClient not initialized`），已在 `setup/app.ts` 补
`setupSharedAuth('main')`。

仍需人工执行：`sandbox='shadow'` UI 真机回归（内核链路已由
`shadow-lifecycle.test.ts` 以真实 `activateApp/deactivateApp`
验证 3/3，见 ADR-010）。

另已定位修复一处主壳缺陷：认证后渲染内置页抛 `microRuntime is not defined`
（`monitoring.ts` 将 `import type` 当值使用），改为异步取运行时后
`/dashboard/analytics`
正常渲染、无 pageerror（详见任务清单「未验证项」第 4 条）。
