# YdPopconfirm

箭头

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\popconfirm\YdPopconfirm.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `title` | `string \| undefined` | 否 | `undefined` | 气泡标题 |
| `description` | `string \| undefined` | 否 | `""` | 气泡描述 |
| `confirmText` | `string \| undefined` | 否 | `undefined` | 确认按钮文案 |
| `cancelText` | `string \| undefined` | 否 | `undefined` | 取消按钮文案 |
| `confirmButtonProps` | `{ variant?: "default" \| "destructive" \| undefined; loading?: boolean \| undefined; } \| undefined` | 否 | `{ variant: "default" as const }` | 确认按钮类型 |
| `open` | `boolean \| undefined` | 否 | `undefined` | 是否显示 |
| `icon` | `any` | 否 | - | 图标 |
| `align` | `"start" \| "end" \| "center" \| undefined` | 否 | `"end"` | 对齐位置 |
| `side` | `"top" \| "bottom" \| "right" \| "left" \| undefined` | 否 | `"top"` | 位置 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `confirm` | `[]` | - |
| `cancel` | `[]` | - |
| `update:open` | `[open: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `trigger` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; } & { trigger?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `open` | `boolean` | 是否显示 |
| `title` | `string` | 气泡标题 |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | 位置 |
| `align` | `"start" \| "end" \| "center"` | 对齐位置 |
| `description` | `string` | 气泡描述 |
| `confirmText` | `string` | 确认按钮文案 |
| `cancelText` | `string` | 取消按钮文案 |
| `confirmButtonProps` | `{ variant?: "default" \| "destructive" \| undefined; loading?: boolean \| undefined; }` | 确认按钮类型 |
| `class` | `any` | 自定义类名 |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((open: boolean) => any) \| undefined` | - |
| `icon` | `any` | 图标 |
