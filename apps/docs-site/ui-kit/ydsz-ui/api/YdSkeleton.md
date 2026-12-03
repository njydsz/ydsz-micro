# YdSkeleton

段落模式：多行文本骨架

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\skeleton\YdSkeleton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名（用于覆盖尺寸） |
| `height` | `string \| undefined` | 否 | - | 高度覆盖（px / rem / 任意 CSS 长度） |
| `lines` | `number \| undefined` | 否 | `1` | 段落模式下的行数（基础变体下无效） |
| `shimmer` | `boolean \| undefined` | 否 | `true` | 是否开启动画 |
| `variant` | `SkeletonVariant \| undefined` | 否 | `"text"` | 变体形态 |
| `width` | `string \| undefined` | 否 | - | 宽度覆盖 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `variant` | `SkeletonVariant` | 变体形态 |
| `lines` | `number` | 段落模式下的行数（基础变体下无效） |
| `shimmer` | `boolean` | 是否开启动画 |
| `class` | `any` | 自定义类名（用于覆盖尺寸） |
| `height` | `string \| undefined` | 高度覆盖（px / rem / 任意 CSS 长度） |
| `width` | `string \| undefined` | 宽度覆盖 |
