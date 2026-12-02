# YdDescriptionsItem

描述列表字段项：承载「标签 — 文本」一对信息，由 YdDescriptions 容器编排网格位置。 与 EP ElDescriptionsItem 的契约对齐：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\descriptions\YdDescriptionsItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue | undefined` | 否 | - | - |
| `label` | `string | undefined` | 否 | - | 标签文本 |
| `span` | `number | undefined` | 否 | `1` | 横向跨越列数，默认 1 |
| `labelClass` | `ClassValue | undefined` | 否 | - | 标签列自定义类名 |
| `contentClass` | `ClassValue | undefined` | 否 | - | 内容列自定义类名 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `label` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { label?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `span` | `number` | 横向跨越列数，默认 1 |
| `class` | `ClassValue | undefined` | - |
| `label` | `string | undefined` | 标签文本 |
| `contentClass` | `ClassValue | undefined` | 内容列自定义类名 |
| `labelClass` | `ClassValue | undefined` | 标签列自定义类名 |
