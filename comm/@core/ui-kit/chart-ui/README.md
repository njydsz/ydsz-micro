# @ydsz-core/chart-ui

图表独立包（P0-1 立项骨架，v0.1.0）。

## 定位

ECharts 封装与 design-tokens 主题联动的独立包。此前 ECharts 能力散落在
`comm/effects/plugins/src/echarts`（4 个文件）与 `ydsz-ui` 的 `YdMiniChart` / `YdChartCard`，
缺少统一封装与主题体系，且 CHANGELOG 曾宣称本包存在（实际未交付）——本包即该宣称的正式落地起点。

## 现状（v0.1.0 骨架）

- `YdChart`：图表容器（高度、loading、role=img），无渲染逻辑。
- 不含：ECharts 接入、主题 composable、系列封装组件。

## 路线图

- [ ] P1-8b-1 echarts 按需引入（echarts/core + 所需 series），接入 pnpm-workspace catalog
- [ ] P1-8b-2 `useChartTheme` / `withChartTheme`：design-tokens → ECharts theme
- [ ] P1-8b-3 `YdLineChart` / `YdBarChart` / `YdPieChart` / `YdRadarChart` / `YdGaugeChart`
- [ ] P1-8b-4 resize 自适应 + 卸载销毁 + loading/空态

## 依赖决策

- 当前仅依赖 `@ydsz-core/design-tokens` 与 `vue`；`echarts` 将在 P1-8b-1 先入 catalog 再引入，避免骨架阶段引入未使用依赖。
- `check:component-budget` 已纳入扫描。
