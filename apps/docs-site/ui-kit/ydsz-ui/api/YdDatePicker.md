# YdDatePicker

触发器区域（inline 模式不渲染）

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\date-picker\YdDatePicker.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `modelValue` | `DatePickerValue \| undefined` | 否 | - | - |
| `placeholder` | `string \| undefined` | 否 | - | - |
| `type` | `DatePickerType \| undefined` | 否 | `"date"` | - |
| `shortcuts` | `DatePickerShortcut[] \| undefined` | 否 | - | - |
| `multiple` | `boolean \| undefined` | 否 | `false` | 多选日期（离散多选） 仅在非 range 粒度下生效。选中多个日期后 v-model 为字符串数组。 |
| `inline` | `boolean \| undefined` | 否 | `false` | 常驻面板（inline 模式） 开启后不渲染触发器，面板直接内联展示。 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: DatePickerValue \| undefined]` | - |
| `change` | `[value: DatePickerValue \| undefined]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | - |
| `type` | `DatePickerType` | - |
| `multiple` | `boolean` | 多选日期（离散多选） 仅在非 range 粒度下生效。选中多个日期后 v-model 为字符串数组。 |
| `inline` | `boolean` | 常驻面板（inline 模式） 开启后不渲染触发器，面板直接内联展示。 |
| `class` | `any` | - |
| `modelValue` | `DatePickerValue \| undefined` | - |
| `onUpdate:modelValue` | `((value: DatePickerValue \| undefined) => any) \| undefined` | - |
| `onChange` | `((value: DatePickerValue \| undefined) => any) \| undefined` | - |
| `placeholder` | `string \| undefined` | - |
| `shortcuts` | `DatePickerShortcut[] \| undefined` | - |
