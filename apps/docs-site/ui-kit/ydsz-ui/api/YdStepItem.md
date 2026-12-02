# YdStepItem

左侧：图标 + 连接线

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\steps\YdStepItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `isLast` | `boolean | undefined` | 否 | `false` | 是否为末步骤（不渲染连接线） |
| `labelPlacement` | `"vertical" | "horizontal" | undefined` | 否 | `"horizontal"` | 标签位置 |
| `dot` | `boolean | undefined` | 否 | `false` | 是否点状样式 |
| `step` | `StepItem & { index: number; status: string; }` | 是 | - | 步骤数据 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `click` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `title` | `{}` | - |
| `description` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: {}) => any) | undefined; } & { title?: ((props: {}) => any) | undefined; } & { description?: ((props: {}) => any) | undefined; }` | - |
| `dot` | `boolean` | 是否点状样式 |
| `isLast` | `boolean` | 是否为末步骤（不渲染连接线） |
| `labelPlacement` | `"vertical" | "horizontal"` | 标签位置 |
| `class` | `any` | 自定义类名 |
| `onClick` | `(() => any) | undefined` | - |
| `step` | `StepItem & { index: number; status: string; }` | 步骤数据 |
