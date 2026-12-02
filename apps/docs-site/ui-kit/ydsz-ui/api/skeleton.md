# skeleton

avatar 占位

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\skeleton\skeleton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | `undefined` | 自定义 CSS class。 |
| `variant` | `SkeletonVariant | undefined` | 否 | `"text"` | 变体类型，默认 `text`。 |
| `animated` | `boolean | undefined` | 否 | `true` | 是否开启动画，默认 `true`。 |
| `repeat` | `number | undefined` | 否 | `3` | 段落模式下重复行数，默认 `3`。 |
| `round` | `boolean | undefined` | 否 | `false` | 是否圆角（用于文本/标题占位）。 |
| `circle` | `boolean | undefined` | 否 | `false` | 是否圆形（用于头像占位）。 |
| `size` | `SkeletonSize | undefined` | 否 | `"medium"` | 尺寸预设。 |
| `width` | `string | number | undefined` | 否 | `undefined` | 自定义宽度（支持 CSS 字符串或像素数值）。 |
| `height` | `string | number | undefined` | 否 | `undefined` | 自定义高度（支持 CSS 字符串或像素数值）。 |
| `style` | `Record<string, string> | undefined` | 否 | `{}` | 行内样式覆盖。 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义 CSS class。 |
| `style` | `Record<string, string>` | 行内样式覆盖。 |
| `size` | `SkeletonSize` | 尺寸预设。 |
| `circle` | `boolean` | 是否圆形（用于头像占位）。 |
| `variant` | `SkeletonVariant` | 变体类型，默认 `text`。 |
| `repeat` | `number` | 段落模式下重复行数，默认 `3`。 |
| `height` | `string | number` | 自定义高度（支持 CSS 字符串或像素数值）。 |
| `width` | `string | number` | 自定义宽度（支持 CSS 字符串或像素数值）。 |
| `animated` | `boolean` | 是否开启动画，默认 `true`。 |
| `round` | `boolean` | 是否圆角（用于文本/标题占位）。 |
