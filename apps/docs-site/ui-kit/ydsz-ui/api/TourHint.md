# TourHint

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tour-hint\TourHint.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `steps` | `TourHintStep[]` | 是 | - | - |
| `modelValue` | `boolean \| undefined` | 否 | `false` | - |
| `autoStart` | `boolean \| undefined` | 否 | `false` | - |
| `offset` | `number \| undefined` | 否 | `8` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: boolean]` | - |
| `finish` | `[]` | - |
| `skip` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `modelValue` | `boolean` | - |
| `offset` | `number` | - |
| `autoStart` | `boolean` | - |
| `onUpdate:modelValue` | `((value: boolean) => any) \| undefined` | - |
| `onFinish` | `(() => any) \| undefined` | - |
| `steps` | `TourHintStep[]` | - |
| `onSkip` | `(() => any) \| undefined` | - |
