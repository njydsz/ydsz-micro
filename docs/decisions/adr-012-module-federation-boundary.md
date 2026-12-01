# ADR-012: Module Federation 与 importmap 的边界（不引入 MF）

- **状态**: 已采纳（研究结论，2026-12-01）
- **决策人**: ydsz-team
- **关联**:
  [ADR-001](adr-001-micro-kernel-vs-qiankun.md)、[设计文档](../designs/micro-kernel-optimization-design-2026-12-01.md)
- **关联代码**:
  `conf/vite-config/src/micro-shared-deps.ts`、`plugins/importmap.ts`、`comm/effects/micro-runtime/src/create-react-sub-app.ts`

## 背景

设计文档 P2-4 要求评估：Module
Federation（MF，webpack/rspack 生态）是否替代或补充现有 importmap + self-host
vendor 的共享依赖方案，尤其是 React 子应用当前走 iframe 桥接，是否存在 MF 化的收益。

## 候选方案

| 方案                                                                  | 说明                                                                             | 优点                                   | 缺点                                                                                                              |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| A. 全面 MF 化                                                         | 主壳与各子应用改为 ModuleFederationPlugin 远程模块                               | 跨栈共享组件/逻辑；运行时 remote 解析  | 需要 webpack/rspack（当前 Vite）；与原生 ESM loader / manifest SRI / CSP nonce 体系冲突；产物体积与构建链重构巨大 |
| B. Vite 插件版 MF（vite-plugin-federation / @module-federation/vite） | 在 Vite 下用 MF 协议共享模块                                                     | 保留 Vite                              | 仍引入 remote 容器模型，与 importmap 双实例风险；社区插件成熟度低；对 9 个同源 Vue 子应用无增量收益               |
| C. 维持 importmap，异构接入走 iframe/shadow                           | 共享依赖继续自托管 importmap；React 等异构栈用 iframe 沙箱（已内置）或 shadow 档 | 零新增构建链；隔离/降级/通信链路已就绪 | 跨栈共享「业务组件」能力弱（ MF 的价值点未覆盖）                                                                  |

## 决策

采纳 **方案 C**，理由：

1. **收益错配**：MF 的核心价值是「异构技术栈间共享模块」。本仓 9 个子应用均为同团队 Vue
   3 + 统一构建链，共享需求已由 importmap（core/core-ui/all 三级策略 + self-host
   vendor + SRI）满足，且具备版本锁与离线一致性门禁。
2. **成本与风险**：切换 MF 意味着构建链（Vite →
   webpack/rspack 或引入第二套插件）、产物校验（SRI/CSP
   nonce）、加载时序（manifest → dynamic
   import）全部重构，违反 ADR-001 的演进约束。
3. **异构路径已存在**：React 子应用已有 iframe 沙箱 +
   postMessage 桥（`create-react-sub-app`），新增 shadow 档后，不可信/异构子应用的接入不依赖 MF。

## 重新评估条件

出现以下任一情况时另立 ADR 重估：

- 需要与非本团队维护的 **Vue/React 共享业务组件库**
  做运行时共享（而非 npm 包）；
- 后端主导的 BFF/门户要求跨仓库共享**同一份运行时状态机**（如统一审批流）；
- 官方 `@module-federation/vite` 在 Vite 7+ 成为稳定方案且团队决定统一构建链。

## 落地边界（本次不做）

- 不引入 `webpack`/`rspack`/`ModuleFederationPlugin`；
- 不引入 `@module-federation/vite`；
- 不在 `vite.config` 中新增 federation 配置项；
- React 子应用继续走 iframe 沙箱，桥接协议按现有契约演进。

## 验收标准

1. 本 ADR 归档后，`grep -ri federation conf bash package.json pnpm-workspace.yaml`
   仅命中本文档（无工程接线）；
2. 现有 importmap 版本锁门禁（`pnpm sync:shared-deps:check`）继续通过，不因本决策产生回归。
