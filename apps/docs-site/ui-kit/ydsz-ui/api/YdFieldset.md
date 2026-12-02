# YdFieldset

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\fieldset\YdFieldset.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `legend` | `string | undefined` | 否 | `undefined` | 图例文本（legend） |
| `toggleable` | `boolean | undefined` | 否 | `false` | 是否可折叠 |
| `collapsed` | `boolean | undefined` | 否 | `false` | 初始折叠状态 |
| `disabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `togglePosition` | `"start" | "end" | undefined` | 否 | `"start"` | 展开/折叠按钮位置 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `toggle` | `[expanded: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `legend` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { legend?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `collapsed` | `boolean` | 初始折叠状态 |
| `legend` | `string` | 图例文本（legend） |
| `toggleable` | `boolean` | 是否可折叠 |
| `togglePosition` | `"start" | "end"` | 展开/折叠按钮位置 |
| `onToggle` | `((expanded: boolean) => any) | undefined` | - |
