# YdResult

图标

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\result\YdResult.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `description` | `string | undefined` | 否 | - | 结果描述（副标题区域） |
| `icon` | `ResultStatus | undefined` | 否 | `undefined` | 结果图标（传入时不使用内置 icon 组件） |
| `status` | `ResultStatus | undefined` | 否 | `"info"` | 结果状态 |
| `title` | `string` | 是 | - | 结果标题 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `title` | `{}` | - |
| `description` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: {}) => any) | undefined; } & { title?: ((props: {}) => any) | undefined; } & { description?: ((props: {}) => any) | undefined; } & { ...; }` | - |
| `icon` | `ResultStatus` | 结果图标（传入时不使用内置 icon 组件） |
| `status` | `ResultStatus` | 结果状态 |
| `class` | `any` | 自定义类名 |
| `title` | `string` | 结果标题 |
| `description` | `string | undefined` | 结果描述（副标题区域） |
