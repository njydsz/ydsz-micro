# watermark

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\watermark\watermark.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `content` | `string | undefined` | 否 | - | 水印文字内容（与 image 二选一，同时传 image 优先） |
| `image` | `string | undefined` | 否 | - | 水印图片 URL（与 content 二选一，同时传 image 优先） |
| `width` | `number | undefined` | 否 | `120` | 单个水印宽度（px） |
| `height` | `number | undefined` | 否 | `64` | 单个水印高度（px） |
| `rotate` | `number | undefined` | 否 | `-22` | 旋转角度（负数为逆时针，单位 deg） |
| `fontSize` | `number | undefined` | 否 | `14` | 文字水印字号（px） |
| `fontColor` | `string | undefined` | 否 | `"rgba(0,0,0,0.1)"` | 文字水印颜色（CSS 颜色值） |
| `fontFamily` | `string | undefined` | 否 | `"PingFang SC, Microsoft YaHei, sans-serif"` | 文字水印字体族 |
| `gap` | `WatermarkGap | undefined` | 否 | `[100, 100] as [     number,     number ]` | 水印间距 [水平, 垂直]（px） |
| `offset` | `WatermarkOffset | undefined` | 否 | `[0, 0] as [     number,     number ]` | 水印偏移量 [水平, 垂直]（px），用于微调起始位置 |
| `zIndex` | `number | undefined` | 否 | `10` | 水印层级 |
| `antiTamper` | `boolean | undefined` | 否 | `true` | 是否开启 MutationObserver 防篡改监听 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `offset` | `WatermarkOffset` | 水印偏移量 [水平, 垂直]（px），用于微调起始位置 |
| `zIndex` | `number` | 水印层级 |
| `gap` | `WatermarkGap` | 水印间距 [水平, 垂直]（px） |
| `height` | `number` | 单个水印高度（px） |
| `width` | `number` | 单个水印宽度（px） |
| `rotate` | `number` | 旋转角度（负数为逆时针，单位 deg） |
| `fontSize` | `number` | 文字水印字号（px） |
| `fontColor` | `string` | 文字水印颜色（CSS 颜色值） |
| `fontFamily` | `string` | 文字水印字体族 |
| `antiTamper` | `boolean` | 是否开启 MutationObserver 防篡改监听 |
| `class` | `string | undefined` | 自定义 CSS class |
| `content` | `string | undefined` | 水印文字内容（与 image 二选一，同时传 image 优先） |
| `image` | `string | undefined` | 水印图片 URL（与 content 二选一，同时传 image 优先） |
| `regenerate` | `() => void` | 重新生成水印 |
