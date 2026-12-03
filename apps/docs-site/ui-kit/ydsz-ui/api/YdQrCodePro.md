# YdQrCodePro

二维码主体 + Logo 覆盖层

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\qr-code\YdQrCodePro.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `string` | 是 | - | 要编码的内容（URL、文本等） |
| `preset` | `QrCodePreset \| undefined` | 否 | `"text"` | 预设场景，自动推断容错等级和样式 |
| `size` | `number \| undefined` | 否 | `160` | 尺寸（边长 px），默认 160 |
| `withLogo` | `boolean \| undefined` | 否 | `false` | 是否内嵌 logo 到二维码中央 |
| `logoUrl` | `string \| undefined` | 否 | `""` | logo 图片 URL（withLogo=true 时需要） |
| `logoScale` | `number \| undefined` | 否 | `0.2` | logo 占二维码整体比例，默认 0.2 |
| `themeColor` | `string \| undefined` | 否 | `"primary"` | 主题色，默认 'primary'（取 Tailwind primary token） |
| `bgColor` | `string \| undefined` | 否 | `"#ffffff"` | 背景色，默认 #ffffff |
| `downloadOnMount` | `boolean \| undefined` | 否 | `false` | 下载主题色下的二维码图片（挂载后自动触发一次下载） |
| `filename` | `string \| undefined` | 否 | `"qrcode"` | 下载文件名前缀，最终文件名 = {prefix}-{timestamp}.png |
| `description` | `string \| undefined` | 否 | `""` | 是否显示底部说明文字 |
| `class` | `any` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `rendered` | `[]` | - |
| `download` | `[dataUrl: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { footer?: ((props: {}) => any) \| undefined; }` | - |
| `size` | `number` | 尺寸（边长 px），默认 160 |
| `description` | `string` | 是否显示底部说明文字 |
| `preset` | `QrCodePreset` | 预设场景，自动推断容错等级和样式 |
| `bgColor` | `string` | 背景色，默认 #ffffff |
| `withLogo` | `boolean` | 是否内嵌 logo 到二维码中央 |
| `logoUrl` | `string` | logo 图片 URL（withLogo=true 时需要） |
| `logoScale` | `number` | logo 占二维码整体比例，默认 0.2 |
| `themeColor` | `string` | 主题色，默认 'primary'（取 Tailwind primary token） |
| `downloadOnMount` | `boolean` | 下载主题色下的二维码图片（挂载后自动触发一次下载） |
| `filename` | `string` | 下载文件名前缀，最终文件名 = {prefix}-{timestamp}.png |
| `class` | `any` | 自定义类名 |
| `value` | `string` | 要编码的内容（URL、文本等） |
| `onRendered` | `(() => any) \| undefined` | - |
| `onDownload` | `((dataUrl: string) => any) \| undefined` | - |
