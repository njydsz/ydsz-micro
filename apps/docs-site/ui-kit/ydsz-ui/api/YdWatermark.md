# YdWatermark

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\watermark\YdWatermark.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `image` | `string \| undefined` | 否 | - | 图片 URL（与 content 互斥，优先使用） |
| `content` | `string \| undefined` | 否 | `"Watermark"` | 水印文字内容 |
| `fontSize` | `number \| undefined` | 否 | `14` | 字号（px） |
| `fontWeight` | `number \| undefined` | 否 | `300` | 字重 |
| `color` | `string \| undefined` | 否 | `"rgba(0,0,0,0.12)"` | 文字颜色（CSS 颜色值） |
| `rotate` | `number \| undefined` | 否 | `-20` | 旋转角度（负数为逆时针） |
| `gap` | `[number, number] \| undefined` | 否 | `[100, 100]` | 水印间距 [水平, 垂直] |
| `zIndex` | `number \| undefined` | 否 | `10` | z-index |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `zIndex` | `number` | z-index |
| `gap` | `[number, number]` | 水印间距 [水平, 垂直] |
| `content` | `string` | 水印文字内容 |
| `color` | `string` | 文字颜色（CSS 颜色值） |
| `rotate` | `number` | 旋转角度（负数为逆时针） |
| `fontSize` | `number` | 字号（px） |
| `fontWeight` | `number` | 字重 |
| `class` | `any` | 自定义类名 |
| `image` | `string \| undefined` | 图片 URL（与 content 互斥，优先使用） |
