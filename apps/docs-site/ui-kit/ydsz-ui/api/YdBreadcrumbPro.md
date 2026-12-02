# YdBreadcrumbPro

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\breadcrumb\YdBreadcrumbPro.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `BreadcrumbItemOption[]` | 是 | - | 面包屑项列表 |
| `separator` | `string | undefined` | 否 | `"/"` | 分隔符（默认 /） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `separator` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { separator?: ((props: {}) => any) | undefined; }` | - |
| `separator` | `string` | 分隔符（默认 /） |
| `items` | `BreadcrumbItemOption[]` | 面包屑项列表 |
