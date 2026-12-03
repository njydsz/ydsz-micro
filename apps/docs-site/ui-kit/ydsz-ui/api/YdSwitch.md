# YdSwitch

开关：转发 radix SwitchRoot 的 props 与 emits，内部固定渲染 SwitchThumb 作为滑块。 状态色由 data-state=checked / unchecked 驱动，而不是绑定 v-model 后手动切换类 ——

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\switch\YdSwitch.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultChecked` | `boolean \| undefined` | 否 | - | The state of the switch when it is initially rendered. Use when you do not need to control its state. |
| `checked` | `boolean \| undefined` | 否 | - | The controlled state of the switch. Can be bind as `v-model:checked`. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the switch. |
| `required` | `boolean \| undefined` | 否 | - | When `true`, indicates that the user must check the switch before the owning form can be submitted. |
| `name` | `string \| undefined` | 否 | - | The name of the switch. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | 否 | - | - |
| `value` | `string \| undefined` | 否 | - | The value given as data when submitted with a `name`. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:checked` | `[payload: boolean]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `ClassValue \| undefined` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the switch. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `value` | `string \| undefined` | The value given as data when submitted with a `name`. |
| `required` | `boolean \| undefined` | When `true`, indicates that the user must check the switch before the owning form can be submitted. |
| `checked` | `boolean \| undefined` | The controlled state of the switch. Can be bind as `v-model:checked`. |
| `defaultChecked` | `boolean \| undefined` | The state of the switch when it is initially rendered. Use when you do not need to control its state. |
| `name` | `string \| undefined` | The name of the switch. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | - |
| `onUpdate:checked` | `((payload: boolean) => any) \| undefined` | - |
