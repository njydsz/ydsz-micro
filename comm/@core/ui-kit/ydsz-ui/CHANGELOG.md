# Changelog — @ydsz-core/ydsz-ui

本项目所有重要变更将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，版本号遵循
[Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### 新增

- **P0-1 重依赖包立项（宣称对齐）**：新增 `@ydsz-core/advanced-table` /
  `@ydsz-core/chart-ui` / `@ydsz-core/editor-ui` 三个独立包**骨架**（v0.1.0）：
  各包含包工程（build/tsconfig/tailwind/postcss）、最小可用组件、类型契约、
  伴生测试与 README 路线图。**修正原宣称**：原记录的 chart-ui 六个封装
  （YdChart/YdLineChart/YdBarChart/YdPieChart/YdRadarChart/YdGaugeChart）
  与 `useChartTheme`/`withChartTheme` **尚未实现**，现按 P1-8b 路线图推进，
  本条仅确认包已立项落地，不作为"已交付"宣传
- **P1-4 主题 Preset**：新增 5 套内置主题预设（ocean-blue / forest-green /
  sunset-orange / royal-purple / graphite），通过 `themePresets` /
  `themePresetMeta` 导出，支持 `theme.applyPreset(name)` 一键切换
- **P1-5 虚拟滚动**：新增 `useAutoVirtual`
  composable，根据数据量自动决定是否启用虚拟滚动（阈值默认 100），对标 Naive
  UI 全数据组件默认虚拟滚动策略
- **P2-1 缺失组件**：新增 YdCodeHighlighter（轻量代码高亮）、YdInfiniteScroll（无限滚动）、YdLoadingBar（顶部加载进度条）、YdFloatButtonGroup（浮动按钮组）四个组件
- **P2-2 动画系统**：新增 `useTransition`
  composable，提供统一的进入/离开动画状态管理，支持 duration / easing /
  delay 配置

### 变更

- **P0-3 ARIA 契约治理**：补录 YdDatePicker / YdRangePicker / YdTimePicker 三条契约；
  依据 component-names 名册清理 5 条幽灵契约（YdCollapsible→YdCollapse 改名，
  YdTreeVirtualizer / YdListbox / YdModal / YdToggler 删除）；`a11y.test.ts` 移除
  全部 `toBeDefined()` 弱断言，替换为「零幽灵契约 + picker 契约就位 + 真实 DOM 断言」
- **P0-3 测试补齐**：新增 `components/checkbox/checkbox.test.ts`（角色/disabled/半选图标，
  替代原"仅包级 axe 间接覆盖"）
- **P0-4 门禁收紧**：`check:component-budget` 默认 strict（新增超标即失败），引入
  `KNOWN_DEBT` 存量债务台账（4 项登记在案）；PACKAGES 缺失目录由"静默跳过"改为
  fail-fast；扫描范围纳入 `advanced-table` / `editor-ui`
- **P1-7 form-ui 校验消息可插拔**：`useFormValidation` 新增 `messageResolver`
  与纯函数 `resolveFormErrorMessage`，支持把 zod/vee-validate 原始消息转换为
  i18n 文案；同时修正 `defineField` 的 `errorMessage` ref 解包语义
- **P1-8b chart-ui 落地**：ECharts 按需注册（L0 自包含）、`useChartTheme` /
  `withChartTheme`（CSS 变量优先，暗色/主题联动）、`YdChart`（init/setOption/
  resize/dispose/loading）与 `YdLineChart` / `YdBarChart` / `YdPieChart`
  数据驱动封装
- **P1-8a advanced-table 落地**：`useTableColumns`（列顺序/显隐 + localStorage
  持久化）、`useRowSelection`（跨页选择/半选）与组件列设置面板、选择列集成
- **P1-8c editor-ui 落地**：Markdown 命令内核（选区包裹/行首前缀切换）+
  安全预览（escapeHtml + 白名单渲染，防 XSS）
- **P1-9 文档生成器升级**：`gen-component-docs` 正则解析 → vue-component-meta
  类型元数据（72 → 406 篇）；新增 `check:docs-drift` 漂移门禁并接入 CI
- **P2 Figma 链路收口**：`figma-api-sync` 系列 API 从 `@ydsz-core/design-tokens`
  包入口正式导出
- **SFC-006 体积治理**：10 个超标组件/composable 按职责拆分，超标项从 18 降至 5（剩余 4 项为 ydsz-vue 上游 fork 债务 +
  1 项编排层）：
  - `YdDataTable.vue`：提取 `use-table-resize-persistence.ts` +
    `use-data-table-selection.ts`（脚本 953 → 750 行）
  - `YdFileUpload.vue`（1016 行）：提取 `use-file-upload-core.ts`，再拆为
    `file-upload-utils` / `use-file-list` / `use-file-validation` /
    `use-upload-executor`（脚本 680 → 186 行）
  - `YdTreeTable.vue`（792 行）：提取 `use-tree-table-core.ts`，再拆为
    `tree-table-utils` / `use-tree-flatten` / `use-tree-expand` /
    `use-tree-selection` / `use-tree-drag`（脚本 569 → 75 行）
  - `YdProTable.vue`（647 行）：提取 `use-pro-table.ts`（脚本 271 → 132 行）
  - `YdTable.vue`（530 行）：提取 `use-table-core.ts`（脚本 259 → 119 行）
  - `YdOrgChart.vue`（675 行）：提取 `use-org-chart-core.ts`（脚本 544 → 71 行）
  - `theme-schema.ts`（523 行）：拆为 `theme-schema-types` /
    `theme-schema-semantic` /
    `theme-schema-component` + 桶文件（最大单文件 338 行）
  - `YdChartCard.vue`：提取 `use-chart-card-core.ts`，补齐 `defineOptions`
    name 与暗色主题/空态能力
- **SFC-006 规则澄清**：阈值以**脚本行数**为准（模板复杂度不计入），composable 同样适用 500 行阈值
- **新增门禁**：`pnpm check:component-budget`
  扫描组件脚本行数预算；`pnpm gen:component-docs` 从 SFC 类型生成 API 文档
- **编码规范更新**：CLAUDE.md 新增「新增 ydsz-ui / ydsz-vue 组件」决策树 +
  3 条 AI 行为约束（18-20）

- **P0-1 包发布形态**：ydsz-ui 默认 export 从源码 (`src/index.ts`) 改为 dist 构建产物 (`dist/index.mjs`)，新增
  `development` 条件保留源码入口；同步更新所有子路径 exports
- **P0-2 测试覆盖**：vitest 覆盖率 include 新增 `.vue`
  文件，排除 story/playground 目录；阈值对齐编码规范（statements 25% / branches
  15% / functions 20% / lines 25%）
- **P1-3 类型质量**：清理 ydsz-ui 中 5 处
  `@ts-nocheck`（anchor/auto-complete/alert-dialog），统一 `ClassValue`
  导入路径为 `clsx`
- **P1-6 ARIA 契约**：ARIA 契约覆盖从 16 个组件扩展到 40 个交互组件，新增
  `AriaRoleCategory` 的 `'navigation'` 分类

### 废弃

- 无

### 修复

- 无

## [5.5.9] - 2026-09-27

### 新增

- YdSpineText 脊柱文本组件
- showNotification 命令式增强 API（action 按钮 + 持续时长控制 + 持久模式）
- YdCard shadow 语义化（never / always / hover）
- YdSteps 增强（finishIcon prop）
- YdBreadcrumbPro 配置式面包屑
- YdMenu 配置式侧边栏导航菜单
- YdTagCheckable 可选中标签
- YdTimelinePro alternate / ghost 增强模式

### 变更

- EP 退场收官，runtime import 全仓归零
- Element Plus 全面替换为 ydsz-ui 自研组件

## [5.0.0] - 2026-10-11

### 重大变更

- Element Plus 正式退场（v5.0.0），全量迁移至 @ydsz-core/ydsz-ui
- 两层架构写入编码规范：ydsz-vue（Headless 原语层）+ ydsz-ui（有样式组件层）
