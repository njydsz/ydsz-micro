# YdTableCell

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\table\YdTableCell.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `align` | `"right" | "left" | "center" | undefined` | 否 | `"left"` | 对齐方式，默认 'left' |
| `truncate` | `boolean | undefined` | 否 | `false` | 文本截断（单行），默认 false |
| `class` | `string | undefined` | 否 | - | - |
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
| `align` | `"right" | "left" | "center"` | 对齐方式，默认 'left' |
| `truncate` | `boolean` | 文本截断（单行），默认 false |
| `class` | `string | undefined` | - |
