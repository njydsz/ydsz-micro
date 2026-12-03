# input

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input\input.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `open` | `boolean \| undefined` | 否 | `false` | 是否可见（受控模式） |
| `modelValue` | `string \| undefined` | 否 | `""` | input v-model 绑定值 |
| `placeholder` | `string \| undefined` | 否 | `""` | 占位符文本 |
| `type` | `string \| undefined` | 否 | `"text"` | 原生 type |
| `variant` | `InputVariant \| undefined` | 否 | `"outline"` | 视觉变体 |
| `size` | `InputSize \| undefined` | 否 | `"md"` | 尺寸 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `confirm` | `[]` | - |
| `cancel` | `[]` | - |
| `update:open` | `[value: boolean]` | - |
| `update:modelValue` | `[value: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `open` | `boolean` | 是否可见（受控模式） |
| `type` | `string` | 原生 type |
| `modelValue` | `string` | input v-model 绑定值 |
| `size` | `InputSize` | 尺寸 |
| `placeholder` | `string` | 占位符文本 |
| `variant` | `InputVariant` | 视觉变体 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
