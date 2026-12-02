# qr-code

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\qr-code\qr-code.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `value` | `string | undefined` | 否 | `""` | 二维码编码文本内容 |
| `size` | `number | undefined` | 否 | `160` | 画布尺寸（像素，正方形），默认 160 |
| `level` | `QRLevel | undefined` | 否 | `"M"` | 纠错级别（L/M/Q/H），级别越高矩阵越大，默认 'M' |
| `color` | `string | undefined` | 否 | `"#000000"` | 前景色（模块颜色），默认 '#000000' |
| `bgColor` | `string | undefined` | 否 | `"#ffffff"` | 背景色，默认 '#ffffff' |
| `margin` | `number | undefined` | 否 | `2` | 静默区（边距像素数），默认 2 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `rendered` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `size` | `number` | 画布尺寸（像素，正方形），默认 160 |
| `value` | `string` | 二维码编码文本内容 |
| `color` | `string` | 前景色（模块颜色），默认 '#000000' |
| `level` | `QRLevel` | 纠错级别（L/M/Q/H），级别越高矩阵越大，默认 'M' |
| `bgColor` | `string` | 背景色，默认 '#ffffff' |
| `margin` | `number` | 静默区（边距像素数），默认 2 |
| `class` | `string | undefined` | 自定义 CSS class |
| `onRendered` | `(() => any) | undefined` | - |
| `download` | `(filename?: string | undefined) => void` | - |
