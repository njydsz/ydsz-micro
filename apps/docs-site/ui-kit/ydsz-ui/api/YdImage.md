# YdImage

加载占位

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\image\YdImage.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | `""` | 自定义类名 |
| `alt` | `string \| undefined` | 否 | `""` | 替代文本（a11y 必备） |
| `rounded` | `"sm" \| "lg" \| "none" \| "md" \| "full" \| undefined` | 否 | `"none"` | 圆角变体 |
| `fallbackText` | `string \| undefined` | 否 | `"\u52A0\u8F7D\u5931\u8D25"` | 加载失败占位文案 |
| `height` | `string \| number \| undefined` | 否 | `undefined` | 图片高度 |
| `lazy` | `boolean \| undefined` | 否 | `false` | 是否懒加载 |
| `preview` | `boolean \| undefined` | 否 | `false` | 是否开启预览 |
| `src` | `string` | 是 | - | 图片源 |
| `width` | `string \| number \| undefined` | 否 | `undefined` | 图片宽度（px 或 tailwind 类） |
| `aspectRatio` | `string \| undefined` | 否 | `undefined` | 宽高比 |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down" \| undefined` | 否 | `"cover"` | object-fit |
| `srcList` | `string[] \| undefined` | 否 | `undefined` | 级联预览图片列表（Element 风格 srcList）。 传入后，预览时可在这些图片间切换。 |
| `previewSrcList` | `string[] \| undefined` | 否 | `undefined` | 预览专用图片列表（previewSrcList）。 优先于 srcList；通常用于预览时展示高清图。 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义类名 |
| `alt` | `string` | 替代文本（a11y 必备） |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down"` | object-fit |
| `height` | `string \| number` | 图片高度 |
| `width` | `string \| number` | 图片宽度（px 或 tailwind 类） |
| `preview` | `boolean` | 是否开启预览 |
| `rounded` | `"sm" \| "lg" \| "none" \| "md" \| "full"` | 圆角变体 |
| `fallbackText` | `string` | 加载失败占位文案 |
| `lazy` | `boolean` | 是否懒加载 |
| `aspectRatio` | `string` | 宽高比 |
| `srcList` | `string[]` | 级联预览图片列表（Element 风格 srcList）。 传入后，预览时可在这些图片间切换。 |
| `previewSrcList` | `string[]` | 预览专用图片列表（previewSrcList）。 优先于 srcList；通常用于预览时展示高清图。 |
| `src` | `string` | 图片源 |
