# YdSlider

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\slider\YdSlider.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `range` | `boolean \| undefined` | 否 | `false` | 双值模式 |
| `modelValue` | `SliderValue \| undefined` | 否 | - | 支持单值 number 与区间 number[] 两种形态 |
| `defaultValue` | `SliderValue \| undefined` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the slider. |
| `dir` | `Direction \| undefined` | 否 | - | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation \| undefined` | 否 | - | The orientation of the slider. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `max` | `number \| undefined` | 否 | - | The maximum value for the range. |
| `name` | `string \| undefined` | 否 | - | - |
| `min` | `number \| undefined` | 否 | - | The minimum value for the range. |
| `step` | `number \| undefined` | 否 | - | The stepping interval. |
| `inverted` | `boolean \| undefined` | 否 | - | Whether the slider is visually inverted. |
| `minStepsBetweenThumbs` | `number \| undefined` | 否 | - | The minimum permitted steps between multiple thumbs. |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: SliderValue]` | - |
| `valueCommit` | `[value: SliderValue]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `range` | `boolean` | 双值模式 |
| `class` | `any` | 自定义类名 |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the slider. |
| `dir` | `Direction \| undefined` | The reading direction of the combobox when applicable. If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation \| undefined` | The orientation of the slider. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `SliderValue \| undefined` | 支持单值 number 与区间 number[] 两种形态 |
| `defaultValue` | `SliderValue \| undefined` | - |
| `onUpdate:modelValue` | `((value: SliderValue) => any) \| undefined` | - |
| `max` | `number \| undefined` | The maximum value for the range. |
| `name` | `string \| undefined` | - |
| `min` | `number \| undefined` | The minimum value for the range. |
| `step` | `number \| undefined` | The stepping interval. |
| `inverted` | `boolean \| undefined` | Whether the slider is visually inverted. |
| `minStepsBetweenThumbs` | `number \| undefined` | The minimum permitted steps between multiple thumbs. |
| `onValueCommit` | `((value: SliderValue) => any) \| undefined` | - |
