# YdInputNumber

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input-number\YdInputNumber.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `precision` | `number \| undefined` | 否 | `undefined` | 小数精度 |
| `max` | `number \| undefined` | 否 | `Number.MAX_SAFE_INTEGER` | 最大值 |
| `min` | `number \| undefined` | 否 | `Number.MIN_SAFE_INTEGER` | 最小值 |
| `placeholder` | `string \| undefined` | 否 | - | 占位符 |
| `isReadonly` | `boolean \| undefined` | 否 | `false` | 只读 |
| `step` | `number \| undefined` | 否 | `1` | 单步增减值 |
| `size` | `InputNumberSize \| undefined` | 否 | `"default"` | 尺寸 |
| `modelValue` | `number \| undefined` | 否 | - | 受控值 |
| `change` | `((val: number) => void) \| undefined` | 否 | - | 变化回调 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[val: number \| undefined]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | - |
| `size` | `InputNumberSize` | 尺寸 |
| `max` | `number` | 最大值 |
| `precision` | `number` | 小数精度 |
| `min` | `number` | 最小值 |
| `isReadonly` | `boolean` | 只读 |
| `step` | `number` | 单步增减值 |
| `class` | `any` | - |
| `modelValue` | `number \| undefined` | 受控值 |
| `onUpdate:modelValue` | `((val: number \| undefined) => any) \| undefined` | - |
| `change` | `((val: number) => void) \| undefined` | 变化回调 |
| `placeholder` | `string \| undefined` | 占位符 |
