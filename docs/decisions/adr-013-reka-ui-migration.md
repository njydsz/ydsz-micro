# ydsz-vue → reka-ui 2.x 迁移评估

> 状态：**评估完成，待立项实施**（P0-2 交付物；用户已确认"启动 reka-ui 2.x 迁移评估"）
> 日期：2026-12-01 ｜ 作者：ydsz-team ｜ 关联：CLAUDE.md「禁止事项」STL-004（上游 fork 豁免）

## 1. 背景与结论先行

`@ydsz-core/ydsz-vue` 是 fork/内化自 **radix-vue@1.9.17** 的无头组件层（28 个组件族 +
内部原语 Popper/Presence/Primitive/RovingFocus 等），本地特化仅少量 composables
（`useControlledState` / `useDebouncedSearch` / `useTenantAware`），44 个文件带 `@ts-nocheck`。

**核心结论：上游基座已停更并更名。** radix-vue 的最后版本即 1.9.17（2025-02），项目已更名
**reka-ui** 并发布 2.x（2025-02-20 起，当前 v2.12.x，维护活跃）。shadcn-vue 已于
2025-02-21 全面切换到 reka-ui；Nuxt UI v3/v4 亦以 reka-ui 为核心。继续停留在 1.9.17
意味着：拿不到 2.x 的新组件（TimeField / Form / Drawer / Autocomplete 等）、a11y 修复与
类型增强，且没有任何安全更新通道。**本项应作为长期风险立项管理，而非可选优化。**

## 2. 事实核查（证据）

| 事项 | 事实 | 来源 |
| --- | --- | --- |
| 更名时间线 | radix-vue 1.9.17 为末版（2025-02-28）；reka-ui v2.0.0 于 2025-02-20 发布 | reka-ui Release Notes / GitHub issue #908 |
| 维护状态 | reka-ui 当前 v2.12.x，UnoVue 组织维护，2026 年持续发版 | npm / GitHub |
| 1.9.17 已包含的组件族 | AspectRatio、Calendar、Combobox、ConfigProvider、DateField、DatePicker、DateRangeField、DateRangePicker（jsDelivr 文件清单逐一可见） | jsdelivr `radix-vue@1.9.17` flat 文件列表 |
| ydsz-vue 未内化的族 | 除上列外还有 Menubar/NavigationMenu/Toolbar/Toast/Editable 等（以 tag 源码最终核对为准） | 对照 `ydsz-vue/src/index.ts` |
| 2.x 新增（1.9.17 没有） | TimeField、Presence 暴露（2.0）；Autocomplete/TimeRangeField/MonthPicker/YearPicker/ColorPicker（2.9）；Drawer/Rating（2.10）；Field/Form/TagGroup/Toast manager（2.11）；Carousel/SliderArea（2.12） | reka-ui Release Notes |
| Vue peer | reka-ui v2.12 行为变更要求 **vue ≥ 3.5.22**（早期 2.x 标 ≥3.4） | reka-ui package.json |

> ✅ 前置依赖已澄清：pnpm-workspace catalog 声明 Vue `^3.5.17`（下限），实际安装
> 版本为 **3.5.40**，满足 reka-ui v2.12 要求的 vue ≥ 3.5.22，**无需升级窗口**。

## 3. 破坏性变更（reka-ui 官方迁移指南要点）

1. 包名与样式前缀：`radix-vue` → `reka-ui`；CSS 变量/data 属性 `--radix-*` /
   `data-radix-*` → `--reka-*` / `data-reka-*`（ydsz-ui 的 tailwind 类大量依赖
   `data-[state=...]`，需全量 diff）。
2. 表单受控态：`v-model:checked` / `v-model:pressed` → `v-model`（影响 Menu
   CheckboxItem、Checkbox、Toggle 等）。
3. Combobox 重构为 Listbox：删除 `filter-function`、Root 的 `searchTerm/displayValue`
   移入 Input、删除 `ComboboxEmpty`。
4. `SelectValue` 不再 teleport；Pagination `itemsPerPage` 必填；Calendar 去 `step`
   改 `prevPage/nextPage`；Presence `forceMount` 语义变化（Accordion/Collapsible/
   Tabs/NavigationMenu 需自管 hidden）；Popover aria 调整。
5. i18n/ConfigProvider：内置 `dir`/`locale`/`translations` 无障碍文案（默认英文），
   `createDateSegmentTranslations(locale)`；嵌套 Provider 不继承 dir/locale。

## 4. 对 ydsz-vue / ydsz-ui 的影响面

| 层 | 影响 | 量级 |
| --- | --- | --- |
| ydsz-vue 前缀与导入 | 全局替换 + 验证 | 低（机械） |
| Dialog / Select / Tree / Menu / Tooltip（ydsz-ui 转发壳直接使用） | API breaking + 类型破坏（`@ts-nocheck` 会掩盖 emits/slotProps 变更，升级时必须逐文件去除并过 type-check） | 中 |
| 日期/范围/时间选择 | 自研 `date-picker` 未走 ydsz-vue；若内化 1.9.17 已有的 DatePicker/DateRangePicker 族可平移（上游有现成实现），但需与自研实现做能力对比二选一 | 中 |
| Pagination（自研，radix 无此族） | `itemsPerPage` 必填是 reka-ui 的事，自研组件不受影响 | 低 |
| 主题联动 | `--radix-*` → `--reka-*` 影响 design-tokens 中 compat 别名，`check:tokens` 需同步断言 | 低-中 |
| 本地特化 composables | `useControlledState`/`useDebouncedSearch`/`useTenantAware` 需确认与新版本 API 兼容 | 低 |

## 5. 内化 fork 的迁移方案（建议）

1. **不改为依赖 npm 包**，保持内化（消费端口可控、本地特化可持续），采用：
   `comm/@core/ui-kit/ydsz-vue/upstream/`（vendor 快照）+ `PATCHES.md`（每条本地改动
   记录来源 commit/原因）+ 跟随 `unovue/reka-ui` 的 `v2` 分支定期 rebase。
2. **节奏**：跟随 minor，冻结 major；优先 cherry-pick bugfix/a11y；Alpha 组件
   （部分标 Alpha）不入内化集。
3. **前置基线**：迁移专项开始时先建立 lint / type-check / 单测 / axe 全绿基线，
   再逐组件替换 + 行为 diff；`@ts-nocheck` 44 处在升级窗口内逐文件清除。
4. **依赖连带**：核对 `@internationalized/date`、`@tanstack/vue-virtual`、
   `@vueuse/core`、`@floating-ui/vue`（reka-ui 2.x 用 v2，定位行为有变化）。

## 6. 分期建议（与 P1-6「补齐原语族」合并执行）

- **M1（预研，1 周）**：vendor 目录 + PATCHES.md + type-check 基线报告；确认 Vue
  升级窗口；产出逐组件迁移清单（含 44 处 `@ts-nocheck` 清除计划）。
- **M2（低风险族，1~2 周）**：Dialog/Menu/Tooltip/Accordion 等纯替换 + 前缀替换 +
  data 属性全仓 diff（含 ydsz-ui 测试断言）。
- **M3（日期/选择/表单，2~3 周）**：内化 1.9.17 已有但 ydsz-vue 缺的 13 族
  （Combobox、Menubar、NavigationMenu、Toolbar、DatePicker 等）或评估迁移到
  reka-ui 2.x 对应族；与自研 date-picker 做二选一决策。
- **M4（收益回收）**：TimeField/Form/Drawer 等 2.x 新族评估引入；a11y 修复对齐。

## 7. 待办与不确定项

- [x] ~~核实 Vue 升级窗口（≥3.5.22）~~ 已澄清：实际安装 3.5.40，满足 v2.12 要求。
- [ ] 核实 1.9.17 是否包含 Toast/Toolbar/Menubar/NavigationMenu/Editable
      （jsDelivr 清单被截断，需按 tag 源码最终确认）。
- [ ] 确认 reka-ui 各 minor 的精确 peer 下限与 codemods 可用性。
- [ ] M1 产出《逐组件迁移清单》后与 P1-6 合并排期。

## 8. P1-6 平移进度（滚动更新）

| 族 | 状态 | 说明 |
| --- | --- | --- |
| AspectRatio | ✅ 已落地（2026-12-01） | 单文件平移，含测试 |
| Toolbar | ✅ 已落地（2026-12-01） | 6 组件平移，import 机械映射到 ydsz-vue 内部路径，含测试 |
| Editable | ✅ 已落地（2026-12-01） | 7 组件平移（含表单注入、自动调整），含测试 |
| Menubar | ✅ 已落地（2026-12-01） | 17 组件 + index 平移（19 文件），含冒烟测试 |
| NavigationMenu | ✅ 已落地（2026-12-01） | 12 文件平移（含 ContentImpl/utils），含冒烟测试 |
| Combobox | ⏳ 待平移（v1.9.17 形态） | 2.x 已重构为 Listbox，建议迁移期对齐 2.x 再内化 |
| Toast | ✅ 对照完成（2026-12-01）：**不重复平移**，详见 9.1 | ydsz-ui 已有 use-toast（8 向位置/severity/分组/handle），覆盖上游主要能力 |

### 9.1 Toast 能力对照（radix-vue@1.9.17 Toast vs ydsz-ui use-toast）

| 能力 | 上游 Toast | ydsz-ui toast | 结论 |
| --- | --- | --- | --- |
| 8 方向视口 | Viewport 定位 | `ToastPosition`（types.ts） | ✅ 已覆盖 |
| 语义类型 | 由消费者自定义 | success/info/warning/error | ✅ 等价 |
| 分组/批量清除 | — | removeByGroup/removeByPosition/clearAll | ✅ 更强 |
| 命令式句柄 | Close/Action | ToastHandle + addToast 返回 | ✅ 等价 |
| 自动消失/手动关闭 | duration/dismiss | duration + removeById | ✅ 等价 |
| 滑动关闭（swipe） | Swipe 手势族 | 无 | ⏳ 可选增强（真实需求出现再做） |
| Hover 暂停计时 | Provider hover 状态机 | 无 | ⏳ 可选增强 |

> 决策：**不平移上游 Toast 族**，避免与现有能力重复；保留 swipe / pause-on-hover
> 作为后续按需增强点。P1-6 原语族补齐到此收口（Combobox 按 2.x 迁移窗口处理）。

## 9. P2 配套（滚动更新）

| 项 | 状态 |
| --- | --- |
| 打包体积预算（防回潮） | ✅ `check:bundle-budget`（基线比对 + 新增组件上限），已接入 CI |
| Figma 同步链路导出 | ✅ figma-api-sync API 从 design-tokens 包入口导出 |
| RTL 逻辑属性系统化 | 🔍 审计完成（`pnpm audit:rtl`）：74 个组件 / 182 处物理方向类待改造（diff-viewer 14 处居首）；分批改造待排期 |
| docs-site 在线 playground | ✅ ComponentPlayground 上线（组件枚举 + JSON Props + 插槽文本 + 实时预览），页面 `/ui-kit/playground` |

### 9.2 本轮暴露的工程缺陷（跟进清单）

1. ~~ydsz-ui dist 未编译 .vue~~ ✅ 已修复（2026-12-01）：根因是 mkdist 找不到 `vue-sfc-transformer`（peer ^0.1.1 未被链接）而静默回退 fallback，script 中 TS 全部原样输出。修复：catalog 固定 `vue-sfc-transformer ^0.1.4` 并在根 devDependencies 声明，重建后 script TS 已剥离。残留边界：**模板内 TS 表达式**（如 `:src="icon as string"`）由消费端 vite/plugin-vue 编译，Node 直连 dist 需使用带模板编译器的 Vue 构建。
2. ~~@ydsz-core/shared dist 被 jiti 动态包装~~ ✅ 已修复（2026-12-01）：随依赖链修正（transformer 版本对齐）重建后产物为正常 ESM；docs-site 的源码 alias 保留作为开发态直连手段。
3. ~~barrel 命名空间冲突~~ ✅ 已修复（2026-12-01）：`messages` 分别从 toast/notification 导出会互相覆盖；已改名为 `toastMessages` / `notificationMessages`（对外 barrel 语义收敛，本地常量不变）。
4. **组件文件名仅大小写不同**：`scrollbar/YdScrollbar.vue` vs `scroll-area/YdScrollBar.vue` 已在 gen-component-docs 加冲突检测并改名前者为 `YdScrollShadow.vue`（对外导出名不变）。

> 平移规范：源码取自 `raw.githubusercontent.com/unovue/reka-ui/v1.9.17/packages/radix-vue/src/<Family>/`；
> `@/` 别名机械映射到 ydsz-vue 内部相对路径；每文件标注平移来源与 `@ts-nocheck`；
> 平移后必须通过 eslint + vitest + build 验证。
