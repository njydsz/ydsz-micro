# YdTooltipSmart

YdTooltipSmart 的组合封装：内部自带 YdTooltipProvider，因此调用方不必再手动包一层 Provider。 对外只暴露高频的四个入口：trigger 插槽承载触发元素、默认插槽承载浮层内容，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tooltip\YdTooltipSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `contentClass` | `ClassType | undefined` | 否 | - | - |
| `contentStyle` | `StyleValue` | 否 | - | - |
| `delayDuration` | `number | undefined` | 否 | `0` | - |
| `side` | `Side | undefined` | 否 | `"right"` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `trigger` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { trigger?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `side` | `Side` | - |
| `delayDuration` | `number` | - |
| `contentClass` | `ClassType | undefined` | - |
| `contentStyle` | `StyleValue` | - |
