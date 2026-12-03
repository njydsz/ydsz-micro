# YdRate

背景空星

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\rate\YdRate.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `allowHalf` | `boolean \| undefined` | 否 | `false` | 是否允许半星 |
| `class` | `any` | 否 | - | 自定义类名 |
| `count` | `number \| undefined` | 否 | `5` | 星星总数 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `modelValue` | `number \| undefined` | 否 | `0` | 分值（受控） |
| `readonly` | `boolean \| undefined` | 否 | `false` | 只读 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: number]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `number` | 分值（受控） |
| `count` | `number` | 星星总数 |
| `readonly` | `boolean` | 只读 |
| `allowHalf` | `boolean` | 是否允许半星 |
| `class` | `any` | 自定义类名 |
| `onUpdate:modelValue` | `((value: number) => any) \| undefined` | - |
