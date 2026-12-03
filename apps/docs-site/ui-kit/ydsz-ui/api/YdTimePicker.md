# YdTimePicker

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\time-picker\YdTimePicker.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | `undefined` | 自定义类名 |
| `allowClear` | `boolean \| undefined` | 否 | `true` | 是否显示清除按钮 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `disabledHours` | `(() => readonly number[]) \| undefined` | 否 | `undefined` | 禁用的小时值列表 |
| `disabledMinutes` | `((hour: number) => readonly number[]) \| undefined` | 否 | `undefined` | 禁用的分钟值列表（依赖当前小时） |
| `disabledSeconds` | `((hour: number, minute: number) => readonly number[]) \| undefined` | 否 | `undefined` | 禁用的秒值列表（依赖当前小时和分钟） |
| `format` | `TimeFormat \| undefined` | 否 | `"HH:mm:ss"` | 时间格式，默认 HH:mm:ss |
| `hourStep` | `number \| undefined` | 否 | `1` | 小时步长 |
| `minuteStep` | `number \| undefined` | 否 | `1` | 分钟步长 |
| `modelValue` | `string \| undefined` | 否 | `undefined` | v-model 绑定值（HH:mm 或 HH:mm:ss 字符串） |
| `placeholder` | `string \| undefined` | 否 | `undefined` | 占位符文本 |
| `secondStep` | `number \| undefined` | 否 | `1` | 秒步长 |
| `size` | `"middle" \| "large" \| "small" \| undefined` | 否 | `"middle"` | 尺寸 |
| `use12Hours` | `boolean \| undefined` | 否 | `false` | 是否使用 12 小时制 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string \| undefined]` | - |
| `change` | `[value: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义类名 |
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `string` | v-model 绑定值（HH:mm 或 HH:mm:ss 字符串） |
| `size` | `"middle" \| "large" \| "small"` | 尺寸 |
| `placeholder` | `string` | 占位符文本 |
| `allowClear` | `boolean` | 是否显示清除按钮 |
| `format` | `TimeFormat` | 时间格式，默认 HH:mm:ss |
| `disabledHours` | `() => readonly number[]` | 禁用的小时值列表 |
| `disabledMinutes` | `(hour: number) => readonly number[]` | 禁用的分钟值列表（依赖当前小时） |
| `disabledSeconds` | `(hour: number, minute: number) => readonly number[]` | 禁用的秒值列表（依赖当前小时和分钟） |
| `hourStep` | `number` | 小时步长 |
| `minuteStep` | `number` | 分钟步长 |
| `secondStep` | `number` | 秒步长 |
| `use12Hours` | `boolean` | 是否使用 12 小时制 |
| `onUpdate:modelValue` | `((value: string \| undefined) => any) \| undefined` | - |
| `onChange` | `((value: string) => any) \| undefined` | - |
