# YdPageHeader

顶部行：返回 / 面包屑 / extra

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\page-header\YdPageHeader.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `backIcon` | `boolean \| undefined` | 否 | `false` | 是否显示返回按钮 |
| `breadcrumb` | `{ title: string; onClick?: (() => void) \| undefined; }[] \| undefined` | 否 | `[]` | 面包屑数据 |
| `subtitle` | `string \| undefined` | 否 | - | 副标题 |
| `title` | `string \| undefined` | 否 | - | 标题 |
| `tags` | `string[] \| undefined` | 否 | `[]` | 标签区域 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `back` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `breadcrumb` | `{}` | - |
| `extra` | `{}` | - |
| `avatar` | `{}` | - |
| `tags` | `{}` | - |
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { breadcrumb?: ((props: {}) => any) \| undefined; } & { extra?: ((props: {}) => any) \| undefined; } & { avatar?: ((props: {}) => any) \| undefined; } & { ...; } & { ...; }` | - |
| `backIcon` | `boolean` | 是否显示返回按钮 |
| `breadcrumb` | `{ title: string; onClick?: (() => void) \| undefined; }[]` | 面包屑数据 |
| `tags` | `string[]` | 标签区域 |
| `class` | `any` | 自定义类名 |
| `title` | `string \| undefined` | 标题 |
| `subtitle` | `string \| undefined` | 副标题 |
| `onBack` | `(() => any) \| undefined` | - |
