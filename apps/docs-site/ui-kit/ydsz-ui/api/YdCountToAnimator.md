# YdCountToAnimator

数字滚动动画：让数值在指定时长内从起始值过渡到目标值。 基于 VueUse 的 useTransition 实现缓动，用于仪表盘等指标卡，避免数字突变

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\count-to-animator\YdCountToAnimator.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `autoplay` | `boolean \| undefined` | 否 | `true` | - |
| `color` | `string \| undefined` | 否 | `""` | - |
| `decimal` | `string \| undefined` | 否 | `"."` | - |
| `decimals` | `number \| undefined` | 否 | `0` | - |
| `duration` | `number \| undefined` | 否 | `1500` | - |
| `endVal` | `number \| undefined` | 否 | `2021` | - |
| `prefix` | `string \| undefined` | 否 | `""` | - |
| `separator` | `string \| undefined` | 否 | `","` | - |
| `startVal` | `number \| undefined` | 否 | `0` | - |
| `suffix` | `string \| undefined` | 否 | `""` | - |
| `transition` | `"linear" \| "easeInSine" \| "easeOutSine" \| "easeInOutSine" \| "easeInQuad" \| "easeOutQuad" \| "easeInOutQuad" \| "easeInCubic" \| "easeOutCubic" \| "easeInOutCubic" \| "easeInQuart" \| ... 14 more ... \| undefined` | 否 | `"linear"` | - |
| `useEasing` | `boolean \| undefined` | 否 | `true` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `finished` | `[]` | - |
| `started` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `separator` | `string` | - |
| `autoplay` | `boolean` | - |
| `color` | `string` | - |
| `decimal` | `string` | - |
| `decimals` | `number` | - |
| `duration` | `number` | - |
| `endVal` | `number` | - |
| `prefix` | `string` | - |
| `startVal` | `number` | - |
| `suffix` | `string` | - |
| `transition` | `"linear" \| "easeInSine" \| "easeOutSine" \| "easeInOutSine" \| "easeInQuad" \| "easeOutQuad" \| "easeInOutQuad" \| "easeInCubic" \| "easeOutCubic" \| "easeInOutCubic" \| "easeInQuart" \| ... 13 more ... \| "easeInOutBack"` | - |
| `useEasing` | `boolean` | - |
| `onFinished` | `(() => any) \| undefined` | - |
| `onStarted` | `(() => any) \| undefined` | - |
| `reset` | `() => void` | - |
