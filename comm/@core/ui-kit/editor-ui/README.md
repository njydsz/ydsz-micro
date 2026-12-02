# @ydsz-core/editor-ui

编辑器独立包（P0-1 立项骨架，v0.1.0）。

## 定位

轻量富文本 / Markdown 编辑器封装独立包。仓库当前无统一编辑器组件（仅有 `ydsz-ui` 的 `YdImageEditor` 等局部能力），内容编辑场景（公告、文档、评论）各自为政。本包提供统一 `YdEditor`。

## 现状（v0.1.0 骨架）

- `YdEditor`：受控 textarea 占位，`mode` / `readonly` / `placeholder` 类型契约。
- 不含：编辑器内核、工具栏、图片粘贴。

## 路线图

- [ ] P1-8c-1 内核选型：TipTap v3（富文本）或轻量 Markdown 方案，先入 catalog 再引入
- [ ] P1-8c-2 工具栏（加粗/列表/链接/代码块）与 i18n 文案
- [ ] P1-8c-3 图片粘贴/上传（复用 `@ydsz/request` + upload 组件约定）
- [ ] P1-8c-4 Markdown 模式与预览切换

## 依赖决策

- 当前仅依赖 `@ydsz-core/design-tokens`、`@ydsz-core/icons` 与 `vue`；编辑器内核依赖将在选型确认后按 CLAUDE.md 规则先入 `pnpm-workspace.yaml` catalog。
- `check:component-budget` 已纳入扫描。
