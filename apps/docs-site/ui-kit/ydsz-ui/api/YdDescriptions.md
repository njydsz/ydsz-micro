# YdDescriptions

描述列表组件：以网格布局展示多个「标签 — 文本」字段对， 用于详情页、审计记录等场景的结构化信息展示。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\descriptions\YdDescriptions.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue | undefined` | 否 | - | - |
| `column` | `number | undefined` | 否 | `3` | 每行展示的字段数，默认 3 |
| `size` | `DescriptionsSize | undefined` | 否 | `"default"` | 尺寸变体：default / small / large |
| `border` | `boolean | undefined` | 否 | `false` | 是否显示边框与分割线 |
| `title` | `string | undefined` | 否 | - | 标题（可选） |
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
| `size` | `DescriptionsSize` | 尺寸变体：default / small / large |
| `border` | `boolean` | 是否显示边框与分割线 |
| `column` | `number` | 每行展示的字段数，默认 3 |
| `class` | `ClassValue | undefined` | - |
| `title` | `string | undefined` | 标题（可选） |
