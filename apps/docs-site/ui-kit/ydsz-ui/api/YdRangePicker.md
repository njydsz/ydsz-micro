# YdRangePicker

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\range-picker\YdRangePicker.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | `undefined` | 自定义类名 |
| `disabledDate` | `((date: Date) => boolean) \| undefined` | 否 | `undefined` | 禁用日期函数 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用整个选择器（P1-10 补齐声明：模板此前引用了未声明的 disabled） |
| `format` | `string \| undefined` | 否 | `"YYYY-MM-DD"` | 日期格式化模板 |
| `modelValue` | `readonly [Date, Date] \| null \| undefined` | 否 | `null` | v-model 绑定值 |
| `placeholder` | `readonly [string, string] \| undefined` | 否 | `undefined` | 占位符 [起始, 结束] |
| `shortcuts` | `readonly CalendarShortcut[] \| undefined` | 否 | `[]` | 快捷选项列表 |
| `showTime` | `boolean \| undefined` | 否 | `false` | 是否启用时间选择（内嵌 TimePicker） |
| `separator` | `string \| undefined` | 否 | `" ~ "` | 分隔符 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `cancel` | `[]` | - |
| `update:modelValue` | `[value: readonly [Date, Date] \| null]` | - |
| `change` | `[value: readonly [Date, Date] \| null]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义类名 |
| `disabled` | `boolean` | 是否禁用整个选择器（P1-10 补齐声明：模板此前引用了未声明的 disabled） |
| `modelValue` | `readonly [Date, Date] \| null` | v-model 绑定值 |
| `placeholder` | `readonly [string, string]` | 占位符 [起始, 结束] |
| `separator` | `string` | 分隔符 |
| `disabledDate` | `(date: Date) => boolean` | 禁用日期函数 |
| `shortcuts` | `readonly CalendarShortcut[]` | 快捷选项列表 |
| `format` | `string` | 日期格式化模板 |
| `showTime` | `boolean` | 是否启用时间选择（内嵌 TimePicker） |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:modelValue` | `((value: readonly [Date, Date] \| null) => any) \| undefined` | - |
| `onChange` | `((value: readonly [Date, Date] \| null) => any) \| undefined` | - |
