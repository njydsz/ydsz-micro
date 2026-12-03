# YdCheckboxSmart

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\checkbox\YdCheckboxSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultChecked` | `boolean \| undefined` | 否 | - | The checked state of the checkbox when it is initially rendered. Use when you do not need to control its checked state. |
| `checked` | `boolean \| undefined` | 否 | - | The controlled checked state of the checkbox. Can be binded with v-model. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the checkbox |
| `required` | `boolean \| undefined` | 否 | - | When `true`, indicates that the user must check the checkbox before the owning form can be submitted. |
| `name` | `string \| undefined` | 否 | - | The name of the checkbox. Submitted with its owning form as part of a name/value pair. |
| `value` | `string \| undefined` | 否 | - | The value given as data when submitted with a `name`. |
| `id` | `string \| undefined` | 否 | - | Id of the element |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `indeterminate` | `boolean \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:checked` | `unknown[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the checkbox |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `value` | `string \| undefined` | The value given as data when submitted with a `name`. |
| `required` | `boolean \| undefined` | When `true`, indicates that the user must check the checkbox before the owning form can be submitted. |
| `checked` | `boolean \| undefined` | The controlled checked state of the checkbox. Can be binded with v-model. |
| `indeterminate` | `boolean \| undefined` | - |
| `defaultChecked` | `boolean \| undefined` | The checked state of the checkbox when it is initially rendered. Use when you do not need to control its checked state. |
| `name` | `string \| undefined` | The name of the checkbox. Submitted with its owning form as part of a name/value pair. |
| `id` | `string \| undefined` | Id of the element |
| `onUpdate:checked` | `((...args: unknown[]) => any) \| undefined` | - |
