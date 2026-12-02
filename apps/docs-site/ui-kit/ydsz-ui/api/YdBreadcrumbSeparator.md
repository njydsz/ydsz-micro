# YdBreadcrumbSeparator

面包屑的分隔符：渲染为 li 并标记 aria-hidden，默认图标为 ChevronRight。 对辅助技术隐藏是因为分隔符纯属视觉装饰，若参与播报，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\breadcrumb\YdBreadcrumbSeparator.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue | undefined` | 否 | - | - |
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
| `class` | `ClassValue | undefined` | - |
