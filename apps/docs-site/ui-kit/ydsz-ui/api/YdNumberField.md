# YdNumberField

数字输入框的容器：转发 radix NumberFieldRoot 的 props 与 emits（值、步进、格式化等）。 用 grid gap-1.5 统一内部间距，让「标签 + 输入区 + 提示」的纵向节奏与表单其它字段对齐；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\number-field\YdNumberField.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultValue` | `number \| undefined` | 否 | - | - |
| `modelValue` | `number \| undefined` | 否 | - | - |
| `min` | `number \| undefined` | 否 | - | The smallest value allowed for the input. |
| `max` | `number \| undefined` | 否 | - | The largest value allowed for the input. |
| `step` | `number \| undefined` | 否 | - | The amount that the input value changes with each increment or decrement "tick". |
| `formatOptions` | `NumberFormatOptions \| undefined` | 否 | - | Formatting options for the value displayed in the number field. This also affects what characters are allowed to be typed by the user. |
| `locale` | `string \| undefined` | 否 | - | The locale to use for formatting dates |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the Number Field. |
| `required` | `boolean \| undefined` | 否 | - | When `true`, indicates that the user must set the value before the owning form can be submitted. |
| `name` | `string \| undefined` | 否 | - | The name of the number field. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | 否 | - | Id of the element |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `any` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[val: number]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `any` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the Number Field. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `number \| undefined` | - |
| `defaultValue` | `number \| undefined` | - |
| `onUpdate:modelValue` | `((val: number) => any) \| undefined` | - |
| `required` | `boolean \| undefined` | When `true`, indicates that the user must set the value before the owning form can be submitted. |
| `max` | `number \| undefined` | The largest value allowed for the input. |
| `name` | `string \| undefined` | The name of the number field. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | Id of the element |
| `locale` | `string \| undefined` | The locale to use for formatting dates |
| `min` | `number \| undefined` | The smallest value allowed for the input. |
| `step` | `number \| undefined` | The amount that the input value changes with each increment or decrement "tick". |
| `formatOptions` | `NumberFormatOptions \| undefined` | Formatting options for the value displayed in the number field. This also affects what characters are allowed to be typed by the user. |
