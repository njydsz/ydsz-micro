# YdBreadcrumbView

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\breadcrumb\YdBreadcrumbView.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `breadcrumbs` | `IBreadcrumb[]` | 是 | - | 面包屑节点列表，顺序即展示顺序，最后一项通常视为当前页。 |
| `showIcon` | `boolean \| undefined` | 否 | - | 是否渲染节点图标；关闭后即使节点配置了 `icon` 也不显示 |
| `styleType` | `BreadcrumbStyleType \| undefined` | 否 | - | 展示风格（如普通/背景块样式），取值由全局主题类型定义 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | - |
| `showIcon` | `boolean \| undefined` | 是否渲染节点图标；关闭后即使节点配置了 `icon` 也不显示 |
| `onSelect` | `((args_0: string) => any) \| undefined` | - |
| `breadcrumbs` | `IBreadcrumb[]` | 面包屑节点列表，顺序即展示顺序，最后一项通常视为当前页。 |
| `styleType` | `BreadcrumbStyleType \| undefined` | 展示风格（如普通/背景块样式），取值由全局主题类型定义 |
