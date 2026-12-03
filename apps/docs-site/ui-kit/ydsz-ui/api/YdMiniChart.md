# YdMiniChart

渐变填充定义

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dashboard\YdMiniChart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `data` | `number[]` | 否 | `[]` | 数据点数组（数值序列） |
| `color` | `string \| undefined` | 否 | `"hsl(var(--primary))"` | 曲线颜色（CSS 颜色值或设计 Token） |
| `filled` | `boolean \| undefined` | 否 | `true` | 是否显示渐变填充 |
| `strokeWidth` | `number \| undefined` | 否 | `2` | 曲线宽度（px） |
| `className` | `string \| undefined` | 否 | `""` | 自定义类名 |
| `height` | `number \| undefined` | 否 | `40` | 图表高度（px） |
| `width` | `string \| number \| undefined` | 否 | `"100%"` | 图表宽度（px，自适应父容器） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `className` | `string` | 自定义类名 |
| `color` | `string` | 曲线颜色（CSS 颜色值或设计 Token） |
| `data` | `number[]` | 数据点数组（数值序列） |
| `filled` | `boolean` | 是否显示渐变填充 |
| `strokeWidth` | `number` | 曲线宽度（px） |
| `height` | `number` | 图表高度（px） |
| `width` | `string \| number` | 图表宽度（px，自适应父容器） |
