# YdLogo

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\logo\YdLogo.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `collapsed` | `boolean \| undefined` | 否 | `false` | - |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down" \| undefined` | 否 | `"cover"` | - |
| `href` | `string \| undefined` | 否 | `"javascript:void 0"` | - |
| `logoSize` | `number \| undefined` | 否 | `32` | - |
| `src` | `string \| undefined` | 否 | `""` | - |
| `text` | `string` | 是 | - | - |
| `theme` | `string \| undefined` | 否 | `"light"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `text` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { text?: ((props: {}) => any) \| undefined; }` | - |
| `src` | `string` | - |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down"` | - |
| `theme` | `string` | - |
| `collapsed` | `boolean` | - |
| `href` | `string` | - |
| `logoSize` | `number` | - |
| `text` | `string` | - |
