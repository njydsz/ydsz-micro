# @ydsz-core/advanced-table

高级表格独立包（P0-1 立项骨架，v0.1.0）。

## 定位

- `ydsz-ui`：原子组件层（按钮、输入、表格基础能力）。
- `advanced-table`：表格**领域组合**层——列配置、列持久化、单元格编辑态、批量操作栏、虚拟滚动增强。
- 拆分动机：`ydsz-ui/src/components/data-table` 已超体积预算（脚本 645 行 / 组件级 3250 行），继续堆功能会让门禁失效；独立成包后各自设定预算与节奏。

## 现状（v0.1.0 骨架）

- `YdAdvancedTable`：列/行渲染 + `virtual` / `rowKey` / `selection-change` 类型契约。
- 不含：列配置 UI、持久化、编辑态、批量操作。

## 路线图

- [ ] P1-8a-1 列配置面板 + localStorage/pinia 持久化
- [ ] P1-8a-2 单元格编辑态（单元格/行内两种模式）
- [ ] P1-8a-3 批量操作栏与跨页选择
- [ ] P1-8a-4 虚拟滚动增强（@tanstack/vue-virtual 封装 + useAutoVirtual 复用）

## 依赖决策

- 依赖 `@ydsz-core/ydsz-ui`（复用 YdTable 原子能力）与 `@ydsz-core/design-tokens`（语义 token）。
- 不直接依赖 echarts/editor 等其他重包；保持单包体积预算（check:component-budget 已纳入扫描）。
