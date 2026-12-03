# YdBadge

状态标签：按语义 variant 取 cva 变体类名，用于标注状态、计数与分类。 刻意不提供 size 维度 —— 标签需要跟随所在文本的行高，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\badge\YdBadge.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "primary" \| "destructive" \| "outline" \| "secondary" \| null \| undefined` | 否 | - | - |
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
| `class` | `ClassValue \| undefined` | - |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "primary" \| "destructive" \| "outline" \| "secondary" \| null \| undefined` | - |
