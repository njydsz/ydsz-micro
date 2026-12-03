# YdProgressCircle

轨道

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\progress\YdProgressCircle.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `number` | 否 | `0` | 当前进度值（0-100） |
| `size` | `number \| undefined` | 否 | `80` | SVG 画布尺寸（px） |
| `strokeWidth` | `number \| undefined` | 否 | `6` | 线条宽度（px） |
| `color` | `string \| undefined` | 否 | `"rgb(var(--primary))"` | 指示器颜色（CSS 颜色值或 CSS 变量表达式，如 `rgb(var(--primary))`） |
| `trackColor` | `string \| undefined` | 否 | `"rgba(var(--primary), 0.15)"` | 轨道颜色 |
| `showInfo` | `boolean \| undefined` | 否 | `true` | 是否在中心显示百分比文本 |
| `class` | `any` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `size` | `number` | SVG 画布尺寸（px） |
| `value` | `number` | 当前进度值（0-100） |
| `color` | `string` | 指示器颜色（CSS 颜色值或 CSS 变量表达式，如 `rgb(var(--primary))`） |
| `strokeWidth` | `number` | 线条宽度（px） |
| `trackColor` | `string` | 轨道颜色 |
| `showInfo` | `boolean` | 是否在中心显示百分比文本 |
| `class` | `any` | 自定义类名 |
