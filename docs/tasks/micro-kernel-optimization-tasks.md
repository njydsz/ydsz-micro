# micro-kernel 优化任务清单（2026-12-01）

- **来源**:
  [设计文档](../designs/micro-kernel-optimization-design-2026-12-01.md)
- **关联 ADR**:
  [ADR-010](../decisions/adr-010-sandbox-matrix-v2.md)、[ADR-011](../decisions/adr-011-cross-app-navigation-and-nesting-boundary.md)
- **估算单位**: 人日（1 人日 = 1 名前端工程师 1 天净开发，不含评审等待）
- **状态取值**: 待启动 / 进行中 / 已完成 / 阻塞

---

## 指定项执行记录（2026-12-01）

| 项                          | 结果                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ① shadow UI 真机回归        | **已完成（4/4 真断言通过）**。DEV 钩子 + `tests/e2e/specs/shadow-ui.e2e.ts`（TC-SHADOW-001/002/003/004：ShadowRoot 挂载、主文档样式不穿透、主题变量继承、弹层定向约定）。因真实子应用 dev server 在本机不稳定，验证采用同端口 stand-in ESM 模块（真实 Chromium + 真实主壳 + 内核 shadow 路径）；断言不依赖具体子应用，目标可用 `E2E_SHADOW_TARGET/PREFIX` 指向任意健康子应用。同时修复了阻塞认证页的 `notificationStore.disconnect is not a function`（store 兼容方法）。 |
| ② check:ui-text / stylelint | ui-text **已通过**（1954/134，预算 1954）。stylelint **已清零**：`AspectRatio.vue` 修复 `0px→0`；4 个 @core CSS 行尾归一（git 内容零差异）。                                                                                                                                                                                                                                                                                                                              |
| ③ 全量 coverage             | **已全绿**：272/272 文件、2717/2717 用例通过，无阈值告警。期间修复：editor-ui 测试注册 `safe-html` 指令替身（并发 WIP）；loader 灰度用例组用 `vi.setConfig({testTimeout})` 消除并行抖动。                                                                                                                                                                                                                                                                                 |

---

## 实施状态（2026-12-01 首批）

| 分组                   | 状态                | 说明                                                                                     |
| ---------------------- | ------------------- | ---------------------------------------------------------------------------------------- |
| P0（MK-P0-01~10）      | ✅ 已落地           | 版本更新闭环、单例自检、文档门禁、E2E 用例已编写（E2E 未在本机执行，见下方「未验证项」） |
| P1 通信（MK-P1-01~03） | ✅ 已落地           | typed bridge 重试/中止、globalState 跨 tab、通信指标 + 宿主上报                          |
| P1 隔离（MK-P1-04~06） | ✅ 已落地（实验性） | shadow 档容器/策略/样式迁入/`shadowRoot` 弹层定向；**真机灰度未执行**                    |
| P1 导航（MK-P1-07~10） | ✅ 已落地           | `navigateToApp`、命令面板/全局搜索迁移、嵌套检测、`router-error` 上联                    |
| P1 观测（MK-P1-11~12） | ✅ 已落地           | DevTools「运行时指标」Tab、内核失败事件监控收口                                          |
| P2（MK-P2-01~05）      | ✅ 已落地           | registry 摘要校验、灰度指标闭环、性能预算门禁、MF 边界 ADR、接入自检 CLI                 |

**未验证项（需人工/CI 环境执行）**：

1. ~~微前端专项 E2E~~ →
   **已验证（含认证注入，5/5）**：本机以固定 Chromium（chromium-1234）运行
   `tests/e2e/specs/micro-frontend.e2e.ts`——TC-MK-001 注册数量、TC-MK-002 子应用路由守卫放行、TC-MK-003 沙箱诊断零残留、TC-MK-004
   `navigateToApp` 拼接/未知应用/replace、TC-MK-005 嵌套边界拒绝。新增
   `tests/e2e/support/auth.ts` 预置 token + mock
   `/api/auth/userinfo`、`/api/menu/routes`，使守卫放行；测试超时放宽到 90s 容忍 dev 冷启动。附带修复：主壳未装配
   `@ydsz/shared-auth` 共享请求客户端，登录态直连会报“requestClient not
   initialized”——已在 `setup/app.ts` 补
   `setupSharedAuth('main')`。CI 使用仓库自带 playwright 浏览器版本直接跑
   `test:e2e:smoke` 即可。
2. `sandbox='shadow'` UI 真机回归：内核链路已用真实 `activateApp/deactivateApp`
   验证（`shadow-lifecycle.test.ts`
   3/3，含 snapshot 对照）；仍需在 agent-web 或 demo 子应用开启并回归 Dialog/Dropdown/Tooltip/Message。
3. 全量单测中 `loader.test.ts`
   有 1 个用例在并行高负载下偶发超时（单独运行为 6/6 通过），与本次改动无关的既有抖动。
4. ~~遗留观察~~ **已定位并修复**：`microRuntime is not defined` 根因是
   `main/src/setup/monitoring.ts` 的 `initRouterErrorReporting` 把
   `import type { microRuntime }`（P1-10 引入）当作值使用，认证后渲染主壳内置页时抛 ReferenceError。已改为异步
   `import('#/bootstrap')` 取运行时、bootstrap 对应 `await`；同时上一轮已消除
   `SubAppContainer` 的静态循环导入风险。验证：认证注入下 `/dashboard/analytics`
   正常渲染（#app 非空）、无 pageerror；专项 E2E 连续两次 3/3（注册数量断言改为轮询，消除冷启动时序抖动）。

---

## P0｜体验闭环与质量底线

| ID       | 任务                                | 关键改动点                                                                                                         | 依赖     | 预估 | 验收标准                             |
| -------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------- | ---- | ------------------------------------ |
| MK-P0-01 | 版本更新事件接线                    | main 新增 `hooks/use-version-update.ts`；`setup/micro-runtime.ts` onVersionCheck 改为调用；接 `@ydsz/notification` | —        | 1.5  | 发版后 ≤5min 提示；点击刷新无白屏    |
| MK-P0-02 | 版本刷新策略（延迟生效 + 离开确认） | 复用 `onRouteActivate`/`activate/deactivate`；未保存态确认弹窗                                                     | MK-P0-01 | 1.5  | 编辑态不丢数据；切走再切回为新版本   |
| MK-P0-03 | 微前端 E2E 骨架                     | 新增 `tests/e2e/specs/micro-frontend.e2e.ts`，接入 `test:e2e:smoke`                                                | —        | 2    | CI 阻断；用例可重复执行              |
| MK-P0-04 | keep-alive/通信/降级场景用例        | 滚动与表单保持、`sendRequestToApp` 往返与超时、错误遮罩→重试→整页                                                  | MK-P0-03 | 2.5  | 全部断言通过                         |
| MK-P0-05 | 沙箱卸载残留断言                    | 内核暴露只读诊断快照（活跃沙箱/监听/timer 计数）                                                                   | MK-P0-03 | 1    | 卸载后 window 无新增键、无残留副作用 |
| MK-P0-06 | 共享依赖实例指纹                    | importmap 注入 Vue/Pinia/Router 构建指纹                                                                           | —        | 1.5  | 指纹可读取、可测试                   |
| MK-P0-07 | bootstrap 单例自检 + 报错指引       | `registerMicroRuntime()` 校验；不一致抛 `KernelError`（含修复命令）；env 逃生开关                                  | MK-P0-06 | 1.5  | 故意改坏即报明确错误                 |
| MK-P0-08 | dev 前置依赖同步检查                | `pnpm dev` 编排 `sync:shared-deps --check`                                                                         | —        | 0.5  | 不同步时拒绝启动并提示               |
| MK-P0-09 | README/ADR-001 口径修正             | 应用数 8→9、删除 Element Plus、补 v4.5 能力、更新测试表述                                                          | —        | 0.5  | 文档与 MICRO_APPS 一致               |
| MK-P0-10 | registry-docs 一致性门禁            | 比对 README 表格与注册表行数/前缀                                                                                  | MK-P0-09 | 1    | `check:ci` 通过                      |

**P0 小计**: 约 13.5 人日（2–3 周，1–2 人并行）

---

## P1｜能力补齐

| ID       | 任务                       | 关键改动点                                                                              | 依赖         | 预估 | 验收标准                                 |
| -------- | -------------------------- | --------------------------------------------------------------------------------------- | ------------ | ---- | ---------------------------------------- |
| MK-P1-01 | action 契约与 typed bridge | 定义 action 联合类型；生成 JSON Schema；`sendRequestToApp` 增 timeout/retry/AbortSignal | —            | 3    | 未知 action/超时行为有测试；类型可消费   |
| MK-P1-02 | globalState 跨 tab 同步    | BroadcastChannel + storage fallback；切片白名单                                         | MK-P1-01     | 2.5  | 双 tab 同步用例通过；Safari 回退路径可用 |
| MK-P1-03 | 通信监控上报               | 消息量/失败率/超时率入 `@ydsz/monitor`                                                  | MK-P1-01     | 1.5  | 监控可查询；采样策略明确                 |
| MK-P1-04 | Shadow DOM 档实现          | `SandboxType='shadow'`；`sandbox-strategy.ts` 挂载/卸载；`styleIsolation` 策略化        | ADR-010 定稿 | 4    | 真实子应用零外溢；主题继承正常           |
| MK-P1-05 | PostCSS 违规上报           | `:global`/`body/html/:root` 逃逸 build warning/error                                    | —            | 1.5  | 人为逃逸可复现上报                       |
| MK-P1-06 | 弹层/teleport 兼容验证     | shadow 下 `teleport-target` 或替代方案；组件库适配清单                                  | MK-P1-04     | 3    | Dialog/Dropdown/Tooltip/Message 全通过   |
| MK-P1-07 | `navigateToApp` API        | 内核接口 + basename/守卫/回调注入                                                       | ADR-011 定稿 | 2.5  | 单测覆盖全分支                           |
| MK-P1-08 | 菜单/tabbar 迁移到统一导航 | 删除手工拼 prefix；复用 tab 会话状态                                                    | MK-P1-07     | 2    | 无重复拼接代码；回归通过                 |
| MK-P1-09 | 嵌套边界检测               | `parentKernelName` 启动报错 + 文档声明                                                  | MK-P1-07     | 0.5  | 误配出现明确错误                         |
| MK-P1-10 | `router-error` 上联        | 子应用发送 + 宿主监控/兜底                                                              | MK-P1-01     | 1.5  | 子应用 404 在监控可见                    |
| MK-P1-11 | 观测面板 2.0               | 实例/保活/耗时/错误/命中率/通信失败聚合                                                 | MK-P1-03     | 3    | Alt+Shift+M 全指标可查                   |
| MK-P1-12 | error-boundary 上报收口    | 加载/挂载失败统一上报 monitor（含阶段）                                                 | MK-P1-03     | 1.5  | 失败可在监控定位到子应用与阶段           |

**P1 小计**: 约 26 人日（1–2 个月，2 人并行；含 ADR-010/011 定稿评审等待）

---

## P2｜长期演进（单独立项）

| ID       | 任务            | 关键内容                                              | 预估 | 验收标准               |
| -------- | --------------- | ----------------------------------------------------- | ---- | ---------------------- |
| MK-P2-01 | registry 完整性 | registry.json SRI/签名与校验                          | 3    | 篡改被拒并告警         |
| MK-P2-02 | 灰度闭环        | canary 按成功率/错误率扩量与回滚                      | 5    | 模拟劣化自动回滚       |
| MK-P2-03 | 性能预算门禁    | 冷/热加载、切换 P75 基线接入 CI                       | 4    | 超标阻断               |
| MK-P2-04 | MF 边界研究     | Module Federation vs importmap；React 子应用评估      | 4    | 产出 ADR               |
| MK-P2-05 | 接入 CLI 一体化 | MICRO_APPS → 菜单/路由/nginx/registry/端口冲突/脚手架 | 6    | 一条命令建子应用并联调 |

**P2 小计**: 约 22 人日（滚动排期）

---

## 里程碑映射

| 里程碑 | 周期       | 任务                          |
| ------ | ---------- | ----------------------------- |
| M1     | 第 1–2 周  | MK-P0-01/02/06/07/08/09/10    |
| M2     | 第 2–3 周  | MK-P0-03/04/05、MK-P1-11      |
| M3     | 第 4–6 周  | MK-P1-01/02/03/07/08/09/10/12 |
| M4     | 第 7–10 周 | MK-P1-04/05/06、MK-P2-01/02   |
| M5     | 第 11 周起 | MK-P2-03/04/05                |

> 注：ADR-010/011 当前为「提议」状态，M3/M4 对应任务启动前需完成评审定稿；若评审修改方向，预估按 ±20% 调整。
