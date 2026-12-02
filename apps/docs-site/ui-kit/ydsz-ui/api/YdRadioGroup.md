# YdRadioGroup

单选组的容器：转发 radix RadioGroupRoot 的 props 与 emits。 用 grid gap-2 固定组内间距，使选项在表单中与其它字段的纵向节奏一致；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\radio-group\YdRadioGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `modelValue` | `string | undefined` | 否 | - | The controlled value of the radio item to check. Can be binded as `v-model`. |
| `defaultValue` | `string | undefined` | 否 | - | The value of the radio item that should be checked when initially rendered.  Use when you do not need to control the state of the radio items. |
| `disabled` | `boolean | undefined` | 否 | - | When `true`, prevents the user from interacting with radio items. |
| `name` | `string | undefined` | 否 | - | The name of the group. Submitted with its owning form as part of a name/value pair. |
| `required` | `boolean | undefined` | 否 | - | When `true`, indicates that the user must check a radio item before the owning form can be submitted. |
| `orientation` | `DataOrientation | undefined` | 否 | - | The orientation of the component. |
| `dir` | `Direction | undefined` | 否 | - | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `loop` | `boolean | undefined` | 否 | - | When `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `any` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `any` | - |
| `disabled` | `boolean | undefined` | When `true`, prevents the user from interacting with radio items. |
| `dir` | `Direction | undefined` | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation | undefined` | The orientation of the component. |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `string | undefined` | The controlled value of the radio item to check. Can be binded as `v-model`. |
| `defaultValue` | `string | undefined` | The value of the radio item that should be checked when initially rendered.  Use when you do not need to control the state of the radio items. |
| `onUpdate:modelValue` | `((payload: string) => any) | undefined` | - |
| `required` | `boolean | undefined` | When `true`, indicates that the user must check a radio item before the owning form can be submitted. |
| `loop` | `boolean | undefined` | When `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `name` | `string | undefined` | The name of the group. Submitted with its owning form as part of a name/value pair. |
