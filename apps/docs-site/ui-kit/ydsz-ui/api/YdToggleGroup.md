# YdToggleGroup

切换按钮组的容器：把 variant / size 通过 provide 下发给组内所有项。 走 provide 而不是逐个 prop 传递，是为了让调用方只在组上写一次尺寸与外观，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\toggle-group\YdToggleGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `rovingFocus` | `boolean \| undefined` | 否 | - | When `false`, navigating through the items using arrow keys will be disabled. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the toggle group and all its items. |
| `orientation` | `DataOrientation \| undefined` | 否 | - | The orientation of the component, which determines how focus moves: `horizontal` for left/right arrows and `vertical` for up/down arrows. |
| `dir` | `Direction \| undefined` | 否 | - | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `loop` | `boolean \| undefined` | 否 | - | When `loop` and `rovingFocus` is `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `type` | `"single" \| "multiple" \| undefined` | 否 | - | Determines whether a "single" or "multiple" items can be pressed at a time. This prop will be ignored if any of `v-model` or `defaultValue` is defined, as the type will be inferred from the value. |
| `modelValue` | `string \| string[] \| undefined` | 否 | - | The controlled value of the active item(s). Use this when you need to control the state of the items. Can be binded with `v-model` |
| `defaultValue` | `string \| string[] \| undefined` | 否 | - | The default active value of the item(s). Use when you do not need to control the state of the item(s). |
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `size` | `"default" \| "sm" \| "lg" \| null \| undefined` | 否 | - | - |
| `variant` | `"default" \| "outline" \| null \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: string \| string[]]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `ClassValue \| undefined` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the toggle group and all its items. |
| `type` | `"single" \| "multiple" \| undefined` | Determines whether a "single" or "multiple" items can be pressed at a time. This prop will be ignored if any of `v-model` or `defaultValue` is defined, as the type will be inferred from the value. |
| `dir` | `Direction \| undefined` | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation \| undefined` | The orientation of the component, which determines how focus moves: `horizontal` for left/right arrows and `vertical` for up/down arrows. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `string \| string[] \| undefined` | The controlled value of the active item(s). Use this when you need to control the state of the items. Can be binded with `v-model` |
| `defaultValue` | `string \| string[] \| undefined` | The default active value of the item(s). Use when you do not need to control the state of the item(s). |
| `onUpdate:modelValue` | `((payload: string \| string[]) => any) \| undefined` | - |
| `size` | `"default" \| "sm" \| "lg" \| null \| undefined` | - |
| `variant` | `"default" \| "outline" \| null \| undefined` | - |
| `loop` | `boolean \| undefined` | When `loop` and `rovingFocus` is `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `rovingFocus` | `boolean \| undefined` | When `false`, navigating through the items using arrow keys will be disabled. |
