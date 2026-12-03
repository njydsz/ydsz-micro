# YdPinInput

验证码/口令输入的容器：转发 radix PinInputRoot 的 props 与 emits。 自动聚焦、退格回跳、粘贴分发等键盘行为全部由 radix 托管，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pin-input\YdPinInput.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `modelValue` | `string[] \| undefined` | 否 | - | The controlled checked state of the pin input. Can be binded as `v-model`. |
| `defaultValue` | `string[] \| undefined` | 否 | - | The default value of the pin inputs when it is initially rendered. Use when you do not need to control its checked state. |
| `placeholder` | `string \| undefined` | 否 | - | The placeholder character to use for empty pin-inputs. |
| `mask` | `boolean \| undefined` | 否 | - | When `true`, pin inputs will be treated as password. |
| `otp` | `boolean \| undefined` | 否 | - | When `true`, mobile devices will autodetect the OTP from messages or clipboard, and enable the autocomplete field. |
| `type` | `"number" \| "text" \| undefined` | 否 | - | Input type for the inputs. |
| `dir` | `Direction \| undefined` | 否 | - | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `name` | `string \| undefined` | 否 | - | The name of the pin input. Submitted with its owning form as part of a name/value pair. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the pin input |
| `required` | `boolean \| undefined` | 否 | - | When `true`, indicates that the user must check the pin input before the owning form can be submitted. |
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
| `update:modelValue` | `[value: string[]]` | - |
| `complete` | `[value: string[]]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `any` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the pin input |
| `type` | `"number" \| "text" \| undefined` | Input type for the inputs. |
| `dir` | `Direction \| undefined` | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `string[] \| undefined` | The controlled checked state of the pin input. Can be binded as `v-model`. |
| `defaultValue` | `string[] \| undefined` | The default value of the pin inputs when it is initially rendered. Use when you do not need to control its checked state. |
| `onUpdate:modelValue` | `((value: string[]) => any) \| undefined` | - |
| `required` | `boolean \| undefined` | When `true`, indicates that the user must check the pin input before the owning form can be submitted. |
| `placeholder` | `string \| undefined` | The placeholder character to use for empty pin-inputs. |
| `name` | `string \| undefined` | The name of the pin input. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | Id of the element |
| `mask` | `boolean \| undefined` | When `true`, pin inputs will be treated as password. |
| `onComplete` | `((value: string[]) => any) \| undefined` | - |
| `otp` | `boolean \| undefined` | When `true`, mobile devices will autodetect the OTP from messages or clipboard, and enable the autocomplete field. |
