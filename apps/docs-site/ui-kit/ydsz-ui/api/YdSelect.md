# YdSelect

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\select\YdSelect.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `open` | `boolean | undefined` | 否 | - | The controlled open state of the Select. Can be bind as `v-model:open`. |
| `defaultOpen` | `boolean | undefined` | 否 | - | The open state of the select when it is initially rendered. Use when you do not need to control its open state. |
| `defaultValue` | `string | undefined` | 否 | - | The value of the select when initially rendered. Use when you do not need to control the state of the Select |
| `modelValue` | `string | undefined` | 否 | - | The controlled value of the Select. Can be bind as `v-model`. |
| `dir` | `Direction | undefined` | 否 | - | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `name` | `string | undefined` | 否 | - | The name of the Select. Submitted with its owning form as part of a name/value pair. |
| `autocomplete` | `string | undefined` | 否 | - | Native html input `autocomplete` attribute. |
| `disabled` | `boolean | undefined` | 否 | - | When `true`, prevents the user from interacting with Select |
| `required` | `boolean | undefined` | 否 | - | When `true`, indicates that the user must select a value before the owning form can be submitted. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |
| `update:modelValue` | `[value: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean | undefined` | When `true`, prevents the user from interacting with Select |
| `open` | `boolean | undefined` | The controlled open state of the Select. Can be bind as `v-model:open`. |
| `onUpdate:open` | `((value: boolean) => any) | undefined` | - |
| `dir` | `Direction | undefined` | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `modelValue` | `string | undefined` | The controlled value of the Select. Can be bind as `v-model`. |
| `defaultValue` | `string | undefined` | The value of the select when initially rendered. Use when you do not need to control the state of the Select |
| `onUpdate:modelValue` | `((value: string) => any) | undefined` | - |
| `defaultOpen` | `boolean | undefined` | The open state of the select when it is initially rendered. Use when you do not need to control its open state. |
| `required` | `boolean | undefined` | When `true`, indicates that the user must select a value before the owning form can be submitted. |
| `name` | `string | undefined` | The name of the Select. Submitted with its owning form as part of a name/value pair. |
| `autocomplete` | `string | undefined` | Native html input `autocomplete` attribute. |
