# ydsz-ui 组件 API 一致性规范（v-next）

> 状态：**规范发布 + 存量治理启动**（P1-10 交付物）
> 日期：2026-12-01 ｜ 作者：ydsz-team ｜ 关联：CLAUDE.md「新增 ydsz-ui / ydsz-vue 组件」决策树

## 1. 背景

ydsz-ui 已有 143 个组件目录、500+ SFC，但抽样显示实现模式不统一（有的 cva + types.ts，
有的裸写 props），受控/事件命名存在 radix 风与 Vue 风混用。本规范明确**新增强制约定**
与**存量迁移指引**，作为后续组件开发与 AI 生成的统一口径。

## 2. 现状基线（2026-12-01 实测）

| 维度 | 现状 | 目标 |
| --- | --- | --- |
| cva 变体配置 | 仅 7 处使用 `class-variance-authority` | 新组件凡 ≥2 变体必须 cva |
| types.ts | ~90% 目录有（`-types.ts` / `types.ts`） | 新组件 100% |
| 伴生测试 | 136 个测试文件；P0-5 后大组件清零 | 新 SFC 100% |
| 受控 API | `defineModel`（推荐）与 radix `checked/update:checked` 并存 | 业务组件统一 `defineModel` |
| 事件命名 | `update:xxx`（Vue 风格）与 `onUpdate:xxx`（radix 透传）并存 | 对外统一 `update:xxx`，透传层做适配 |
| ARIA 契约 | 52 条（P0-3 清理幽灵后） | 交互组件 100% |

## 3. 新增组件强制约定

1. **目录结构**：`components/<name>/` 下 `index.ts` + `types.ts` + `Yd<Name>.vue` +
   `<name>.test.ts`（缺一不可，budget/门禁扫描会纳入）。
2. **变体**：视觉变体 ≥2 时必须用 cva 定义在 `<name>.ts`，types 从 cva 反推或显式联合类型。
3. **Props/Emits**：TypeScript 泛型语法；Boolean prop 判定必须记住「缺省为 false 而非 undefined」，
   需要区分"未传"的场景用 `prop === true` 或与 radix 的 `defaultChecked` 语义对齐。
4. **受控 API**：优先 `defineModel`（支持多值 v-model:xxx）；包装 ydsz-vue 原语时，
   对外暴露 `v-model`/Vue 风格事件，radix 的 `checked`/`onUpdate:checked` 留在透传层内部。
5. **ARIA 契约**：交互组件必须在 `src/a11y/aria-role-map.ts` 注册（P0-3 起有"零幽灵契约"测试兜底）。
6. **尺寸/密度**：间距/字号走 design-tokens（`--ydsz-spacing-*` / density），禁止硬编码 px 堆砌。
7. **多根 attrs 继承**：包装单一原语时注意 fallthrough（如 indeterminate 曾被意外透传到 DOM），
   非声明的透传 prop 要在解构中显式剔除。

## 4. 存量迁移指引（按优先级）

- P1：表单族（input/select/checkbox/radio/switch）——统一 `defineModel` 与 `update:*` 事件。
- P1：导航/浮层族（menu/tabs/dialog/select 转发壳）——补 types.ts 中 emits 的 Vue 化别名说明。
- P2：纯展示组件——仅补 cva/types，不动 API。
- 已完成样板：`button`（cva + types + test）、`checkbox`（P1-10 indeterminate 修复）、
  `stepper` / `range-picker` / `pick-list` / `image-editor`（P0-5 伴生测试）。

## 5. 已修复的一致性问题（P1-10）

- **YdCheckbox indeterminate**：原先需与 `checked/defaultChecked` 同传才渲染半选图标。
  修复为 `resolvedChecked` computed 统一解析（显式 checked > defaultChecked >
  indeterminate→`'indeterminate'`），模板显式绑定；根因记录：Boolean prop 缺省为 false、
  且 `useForwardPropsEmits` 会按父级 vnode.props key 集合过滤注入字段。
- **YdRangePicker disabled**：模板引用了未声明的 `disabled`（恒为 falsy）——待补 props 声明
  （列入下一批修复清单）。

## 6. 跟进项

- [ ] eslint 规则兜底（评估「新增 SFC 必须伴随 index/types/test」的规则化成本，
      当前由 budget/伴生测试门禁人工兜底）。
- [ ] YdRangePicker `disabled` props 声明补齐。
- [ ] 表单族 v-model 统一试点（选 1~2 个组件）。
