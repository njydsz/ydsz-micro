# YdAccordion

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\accordion\YdAccordion.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `collapsible` | `boolean \| undefined` | 否 | - | When type is "single", allows closing content when clicking trigger for an open item. When type is "multiple", this prop has no effect. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the accordion and all its items |
| `dir` | `Direction \| undefined` | 否 | - | The reading direction of the accordion when applicable. If omitted, assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation \| undefined` | 否 | - | The orientation of the accordion. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `type` | `"single" \| "multiple" \| undefined` | 否 | - | Determines whether a "single" or "multiple" items can be pressed at a time. This prop will be ignored if any of `v-model` or `defaultValue` is defined, as the type will be inferred from the value. |
| `modelValue` | `string \| string[] \| undefined` | 否 | - | The controlled value of the active item(s). Use this when you need to control the state of the items. Can be binded with `v-model` |
| `defaultValue` | `string \| string[] \| undefined` | 否 | - | The default active value of the item(s). Use when you do not need to control the state of the item(s). |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string \| string[] \| undefined]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the accordion and all its items |
| `type` | `"single" \| "multiple" \| undefined` | Determines whether a "single" or "multiple" items can be pressed at a time. This prop will be ignored if any of `v-model` or `defaultValue` is defined, as the type will be inferred from the value. |
| `collapsible` | `boolean \| undefined` | When type is "single", allows closing content when clicking trigger for an open item. When type is "multiple", this prop has no effect. |
| `dir` | `Direction \| undefined` | The reading direction of the accordion when applicable. If omitted, assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation \| undefined` | The orientation of the accordion. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `string \| string[] \| undefined` | The controlled value of the active item(s). Use this when you need to control the state of the items. Can be binded with `v-model` |
| `defaultValue` | `string \| string[] \| undefined` | The default active value of the item(s). Use when you do not need to control the state of the item(s). |
| `onUpdate:modelValue` | `((value: string \| string[] \| undefined) => any) \| undefined` | - |
