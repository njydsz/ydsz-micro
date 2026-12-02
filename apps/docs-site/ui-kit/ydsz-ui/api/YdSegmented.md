# YdSegmented

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\segmented\YdSegmented.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultValue` | `string | undefined` | 否 | `""` | - |
| `tabs` | `SegmentedItem[] | undefined` | 否 | `[]` | - |
| `modelValue` | `string | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string | undefined]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { [x: string]: ((props: {}) => any) | undefined; }` | - |
| `defaultValue` | `string` | - |
| `tabs` | `SegmentedItem[]` | - |
| `modelValue` | `string | undefined` | - |
| `onUpdate:modelValue` | `((value: string | undefined) => any) | undefined` | - |
