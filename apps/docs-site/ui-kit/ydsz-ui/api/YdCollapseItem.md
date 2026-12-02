# YdCollapseItem

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\collapse\YdCollapseItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `key` | `string` | 是 | - | 展开内容（默认 slot） |
| `title` | `string` | 是 | - | 标题 |
| `disabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `title` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { title?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `class` | `any` | 自定义类名 |
| `key` | `string` | 展开内容（默认 slot） |
| `title` | `string` | 标题 |
