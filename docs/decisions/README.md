# 架构决策记录（ADR）

本目录按 [ADR 模式](https://adr.github.io/) 记录本项目的重要架构决策。

## 编号规则

- 编号顺序递增（ADR-001、ADR-002 …）
- 每个 ADR 文件命名：`adr-NNN-<slug>.md`

## 现有记录

| 编号    | 主题                                                 | 状态                                  | 文件                                                                                                         |
| ------- | ---------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| ADR-001 | 微前端运行时选型（自研 ESM micro-kernel vs qiankun） | 已采纳（v3.0.0 落地）                 | [adr-001-micro-kernel-vs-qiankun.md](adr-001-micro-kernel-vs-qiankun.md)                                     |
| ADR-002 | Monorepo 工具链选型（pnpm + turbo + vsh）            | 已采纳                                | [adr-002-monorepo-toolchain.md](adr-002-monorepo-toolchain.md)                                               |
| ADR-003 | SSR / Pre-rendering 方案评估                         | 已评估，暂不实施（骨架屏+预加载替代） | [adr-003-ssr-pre-rendering.md](adr-003-ssr-pre-rendering.md)                                                 |
| ADR-005 | 可访问性（Accessibility）基线与验收                  | 部分落地（axe E2E 基线，v4.4.0）      | [adr-005-accessibility.md](adr-005-accessibility.md)                                                         |
| ADR-006 | 前端可观测性体系（错误/性能/预加载指标）             | 已采纳（v4.4.0 补齐指标回环）         | [adr-006-observability.md](adr-006-observability.md)                                                         |
| ADR-007 | 三沙箱支持矩阵（iframe 降 experimental）             | 已采纳（v4.4.0；部分被 ADR-010 替代） | [adr-007-sandbox-matrix.md](adr-007-sandbox-matrix.md)                                                       |
| ADR-008 | Element Plus 退场（组件迁 ydsz-ui / popup-ui）       | 闭环确认（v5.0.0 收官）               | [adr-008-element-plus-retirement.md](adr-008-element-plus-retirement.md)                                     |
| ADR-009 | 错误码命名约定                                       | 已采纳                                | [adr-009-error-code-naming-convention.md](adr-009-error-code-naming-convention.md)                           |
| ADR-010 | 沙箱隔离矩阵 v2（新增 Shadow DOM 档与 iframe 取舍）  | 已采纳（v4.5 实验性）                 | [adr-010-sandbox-matrix-v2.md](adr-010-sandbox-matrix-v2.md)                                                 |
| ADR-011 | 跨应用导航 API 与嵌套微前端边界                      | 已采纳（v4.5）                        | [adr-011-cross-app-navigation-and-nesting-boundary.md](adr-011-cross-app-navigation-and-nesting-boundary.md) |
| ADR-012 | Module Federation 与 importmap 边界（不引入 MF）     | 已采纳（研究结论）                    | [adr-012-module-federation-boundary.md](adr-012-module-federation-boundary.md)                               |

> **说明**：ADR-004 编号被跳过（其议题并入 ADR-005 可访问性方案）。ADR-010/011 关联设计文档见
> `docs/designs/micro-kernel-optimization-design-2026-12-01.md`。
