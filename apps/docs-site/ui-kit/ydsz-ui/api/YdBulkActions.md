# YdBulkActions

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\bulk-actions\YdBulkActions.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `count` | `number | undefined` | 否 | `0` | 选中数量 |
| `checked` | `boolean | undefined` | 否 | `false` | 是否全选 |
| `indeterminate` | `boolean | undefined` | 否 | `false` | 是否部分选中 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `cancel` | `[]` | - |
| `check` | `[checked: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `count` | `number` | 选中数量 |
| `checked` | `boolean` | 是否全选 |
| `indeterminate` | `boolean` | 是否部分选中 |
| `class` | `any` | - |
| `onCancel` | `(() => any) | undefined` | - |
| `onCheck` | `((checked: boolean) => any) | undefined` | - |
