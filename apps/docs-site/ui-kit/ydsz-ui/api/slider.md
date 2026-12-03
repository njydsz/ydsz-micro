# slider

滑轨

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\slider\slider.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `modelValue` | `number \| undefined` | 否 | `50` | 当前值（单值模式） |
| `modelValueRange` | `[number, number] \| undefined` | 否 | - | 当前值（双值 range 模式：[min, max]） |
| `min` | `number \| undefined` | 否 | `0` | 最小值 |
| `max` | `number \| undefined` | 否 | `100` | 最大值 |
| `step` | `number \| undefined` | 否 | `1` | 步进值 |
| `range` | `boolean \| undefined` | 否 | `false` | 是否启用 range 双滑块模式 |
| `ariaLabel` | `string \| undefined` | 否 | - | ARIA 标签 |
| `ariaLabelledby` | `string \| undefined` | 否 | - | 引用外部标签元素的 id |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: number]` | - |
| `change` | `[value: number \| [number, number]]` | - |
| `update:modelValueRange` | `[value: [number, number]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `number` | 当前值（单值模式） |
| `max` | `number` | 最大值 |
| `range` | `boolean` | 是否启用 range 双滑块模式 |
| `min` | `number` | 最小值 |
| `step` | `number` | 步进值 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onUpdate:modelValue` | `((value: number) => any) \| undefined` | - |
| `onChange` | `((value: number \| [number, number]) => any) \| undefined` | - |
| `ariaLabel` | `string \| undefined` | ARIA 标签 |
| `ariaLabelledby` | `string \| undefined` | 引用外部标签元素的 id |
| `modelValueRange` | `[number, number] \| undefined` | 当前值（双值 range 模式：[min, max]） |
| `onUpdate:modelValueRange` | `((value: [number, number]) => any) \| undefined` | - |
