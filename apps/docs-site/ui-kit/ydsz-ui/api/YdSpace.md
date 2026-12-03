# YdSpace

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\space\YdSpace.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `align` | `"start" \| "end" \| "center" \| "baseline" \| undefined` | 否 | `undefined` | 对齐方式 |
| `block` | `boolean \| undefined` | 否 | `false` | 是否渲染为块级 wrapper |
| `direction` | `"vertical" \| "horizontal" \| undefined` | 否 | `"horizontal"` | 方向 |
| `size` | `SpaceSize \| [SpaceSize, SpaceSize] \| undefined` | 否 | `"small"` | 尺寸 |
| `wrap` | `boolean \| undefined` | 否 | `false` | 是否换行 |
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
| `size` | `SpaceSize \| [SpaceSize, SpaceSize]` | 尺寸 |
| `align` | `"start" \| "end" \| "center" \| "baseline"` | 对齐方式 |
| `direction` | `"vertical" \| "horizontal"` | 方向 |
| `wrap` | `boolean` | 是否换行 |
| `block` | `boolean` | 是否渲染为块级 wrapper |
| `class` | `any` | 自定义类名 |
