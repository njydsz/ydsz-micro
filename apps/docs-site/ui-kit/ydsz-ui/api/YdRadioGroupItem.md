# YdRadioGroupItem

单选按钮本体：内部固定渲染 RadioGroupIndicator 作为选中标记。 外观用 aspect-square + h-4 w-4 定尺而不是靠内容撑开，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\radio-group\YdRadioGroupItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the radio item. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `value` | `string \| undefined` | 否 | - | The value given as data when submitted with a `name`. |
| `required` | `boolean \| undefined` | 否 | - | When `true`, indicates that the user must check the radio item before the owning form can be submitted. |
| `name` | `string \| undefined` | 否 | - | - |
| `id` | `string \| undefined` | 否 | - | - |
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `ClassValue \| undefined` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the radio item. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `value` | `string \| undefined` | The value given as data when submitted with a `name`. |
| `required` | `boolean \| undefined` | When `true`, indicates that the user must check the radio item before the owning form can be submitted. |
| `name` | `string \| undefined` | - |
| `id` | `string \| undefined` | - |
