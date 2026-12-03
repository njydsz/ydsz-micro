# YdQrCode

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\qr-code\YdQrCode.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `string` | 是 | - | 二维码值 |
| `class` | `any` | 否 | - | - |
| `size` | `number \| undefined` | 否 | `160` | 尺寸（px） |
| `level` | `"M" \| "L" \| "Q" \| "H" \| undefined` | 否 | `"M"` | 纠错级别 |
| `bgColor` | `string \| undefined` | 否 | `"#ffffff"` | 背景色 |
| `fgColor` | `string \| undefined` | 否 | `"#000000"` | 前景色 |
| `includeMargin` | `boolean \| undefined` | 否 | `false` | 是否显示背景 |
| `renderAs` | `"svg" \| "canvas" \| undefined` | 否 | `"canvas"` | 渲染方式 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `size` | `number` | 尺寸（px） |
| `level` | `"M" \| "L" \| "Q" \| "H"` | 纠错级别 |
| `bgColor` | `string` | 背景色 |
| `fgColor` | `string` | 前景色 |
| `includeMargin` | `boolean` | 是否显示背景 |
| `renderAs` | `"svg" \| "canvas"` | 渲染方式 |
| `class` | `any` | - |
| `value` | `string` | 二维码值 |
