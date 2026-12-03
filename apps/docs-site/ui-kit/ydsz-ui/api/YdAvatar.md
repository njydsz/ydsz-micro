# YdAvatar

头像容器：按 shape / size 两个维度从 cva 变体中取类名，默认圆形小号。 尺寸与圆角全部由 avatarVariant 统一产出，外部若要覆盖必须走 cn()，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\avatar\YdAvatar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `shape` | `"circle" \| "square" \| null \| undefined` | 否 | `"circle"` | - |
| `size` | `"sm" \| "xs" \| "base" \| "lg" \| "xl" \| "2xl" \| "3xl" \| null \| undefined` | 否 | `"sm"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `size` | `"sm" \| "xs" \| "base" \| "lg" \| "xl" \| "2xl" \| "3xl" \| null` | - |
| `shape` | `"circle" \| "square" \| null` | - |
| `class` | `ClassValue \| undefined` | - |
