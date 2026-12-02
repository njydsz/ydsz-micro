# ADR-010: 沙箱隔离矩阵 v2 — 新增 Shadow DOM 档与 iframe 路线取舍

- **状态**: 已采纳（v4.5 实验性落地，待真实子应用灰度验证）
- **决策人**: ydsz-team
- **关联**:
  [ADR-007](adr-007-sandbox-matrix.md)、[设计文档](../designs/micro-kernel-optimization-design-2026-12-01.md)
- **关联代码**:
  `comm/effects/micro-kernel/src/sandbox.ts`、`proxy-sandbox.ts`、`iframe-sandbox.ts`、`sandbox-strategy.ts`、`conf/vite-config/src/plugins/micro-scoped-postcss.ts`

## 背景

ADR-007 确立 snapshot / proxy /
iframe 三档矩阵，其中 iframe 为 experimental。本次评估发现三个新事实：

1. **ESM 路线下 proxy 沙箱的边界是硬约束**：子应用以原生 ESM 加载，顶层作用域访问不经
   `with`，proxy 无法拦截顶层全局读写（`types-app-config.ts`
   已声明该边界）。多子应用同时激活（keep-alive）时，"防意外污染"仍主要依赖快照 diff 与 ESLint 门禁。
2. **构建期 CSS 作用域有静默缺口**：`micro-scoped-postcss` 跳过
   `body/html/:root`
   选择器，且只对"自有构建链 + 正确接入 PostCSS"的子应用生效；任何漏配或
   `:global` 逃逸都不会报错。
3. **异构接入需求开始出现**：agent-web 等应用未来可能引入非本团队维护的模块（第三方组件、外部 AI 前端）。当前唯一强隔离路径 iframe 被冻结演进，实际选择退化为"要么冒险用 snapshot，要么整页跳转"。

## 候选方案

| 方案                        | 原理                                                   | 优点                                               | 缺点                                                                      |
| --------------------------- | ------------------------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------- |
| A. 新增 `shadow` 档（推荐） | 子应用挂载到 Shadow Root，样式天然隔离，DOM 仍在主文档 | 保留单页体验与通信便利；无需第二 realm；浏览器原生 | 弹层/teleport/全局主题变量需适配；第三方库可能探测 `document`             |
| B. 升级 iframe 档为主力     | 跨 realm 真隔离                                        | 隔离最强、实现已有                                 | 通信、路由同步、性能、滚动/层级体验全面成本；ADR-007 已明确冻结理由       |
| C. 打包期改 `with` 闭包沙箱 | 构建产物包裹 `(function(window){...})`                 | 运行时拦截最强                                     | 与 native ESM + strict-dynamic CSP 冲突（ADR-001 核心否决项），改造量巨大 |
| D. 维持现状 + 强化门禁      | 不加档，靠 lint/评审                                   | 零成本                                             | 异构接入无可用路径，风险随接入方增多放大                                  |

## 决策

**实施进度（2026-12-01）**：类型层（`SandboxType='shadow'`）、策略（`ShadowSandboxStrategy`）、容器与样式迁入（`shadow-container.ts`）、挂载注入（`mountProps.shadowRoot`，供弹层定向）已实现；验收级验证已补齐：`shadow-lifecycle.test.ts`
用真实 `activateApp/deactivateApp`
驱动 shadow 档（3/3 通过，含 snapshot 对照组），确认子应用渲染进 ShadowRoot、`container/shadowRoot`
注入正确、卸载后宿主零残留。构建期 CSS 逃逸上报（P1-05）同步落地。尚待完成：在 agent-web 或新建 demo 子应用上开启
`sandbox:'shadow'` 做 UI 真机回归（Dialog/Dropdown/Tooltip/Message）。

采纳 **方案 A**，并对矩阵做如下修订（ADR-007 的补充/部分替代）：

| 沙箱             | 定位                                   | 状态                 | 启用门槛                  |
| ---------------- | -------------------------------------- | -------------------- | ------------------------- |
| `snapshot`       | 同源同构默认档                         | 默认                 | 无                        |
| `proxy`          | 需要 fakeWindow 显式数据隔离时         | 支持                 | 无（保持现状）            |
| `shadow`（新增） | 非本构建链 / 弱可信 / 样式高冲突子应用 | **支持（v5.x）**     | 接入评审 + 真实子应用验证 |
| `iframe`         | 不可信三方最终兜底                     | experimental（维持） | 安全评审 + 仅修复不演进   |

配套约定：

1. `styleIsolation`
   从"可选兜底开关"升级为**策略声明**：`off | scope | shadow`，默认
   `scope`（保持既有行为）；`shadow` 档强制 `shadow`。
2. 构建期 PostCSS 作用域插件增加**违规上报**：遇到 `:global`、`body/html/:root`
   逃逸时在 build 输出 warning（可升级为 error），消除静默泄漏。
3. Shadow 档下内核只暴露最小通信面（沿用 `standard-props`
   的 globalState/messageBus/context），不再依赖 window 共享；`provideMicroProps`
   机制不变。

## 后果

- 正面：异构接入有可演进的中间档；样式泄漏从"隐性"变"显性"；iframe 维持冻结，投入可控。
- 负面：Shadow
  DOM 与组件库弹层（teleport 到 body）、全局 design-token 继承需要逐个验证；测试矩阵 ×4，CI 时长略增。
- 回滚：`shadow`
  仅作为注册表 per-app 字段，未启用即零影响；PostCSS 上报可经 env 关闭。

## 验收标准

1. 至少一个真实子应用（建议 agent-web 或新建 demo 子应用）在 `shadow`
   档运行：全局样式零外溢、主题变量正常继承、弹层/下拉/Dialog 正常。
2. 样式违规 build 上报可复现：人为加入 `:global` 与 `body{}`
   逃逸，构建期给出明确位置。
3. ADR-007 被标记为"部分被 ADR-010 替代"，`types-app-config.ts` 的 `SandboxType`
   与 `MicroAppSandboxType` 同步扩展并过 `pnpm check:exports`。

## 参考

- 主流对照：wujie 的 WebComponent（Shadow
  DOM）容器、micro-app 的 shadowDOM 模式、Garfish 的 iframe/Proxy 双模式均把"可切换隔离强度"作为一等能力。
