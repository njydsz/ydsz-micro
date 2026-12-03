# YdEmptyState

图标区

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\empty-state\YdEmptyState.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `description` | `string \| undefined` | 否 | `""` | 描述文本（副标题，解释为何为空） |
| `preset` | `"error" \| "no-data" \| "created" \| "no-permission" \| "no-result" \| undefined` | 否 | `"no-data"` | 预设场景图标，传入后不再使用自定义 icon 插槽 |
| `class` | `string \| undefined` | 否 | `""` | 自定义类名 |
| `title` | `string \| undefined` | 否 | - | 标题（主说明）；传入后不走 i18n，直接使用该值 |
| `actionText` | `string \| undefined` | 否 | - | 操作按钮文案，传入后显示操作按钮 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `action` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `default-action` | `{}` | - |
| `extra` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { icon?: ((props: {}) => any) \| undefined; } & { 'default-action'?: ((props: {}) => any) \| undefined; } & { extra?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `string` | 自定义类名 |
| `description` | `string` | 描述文本（副标题，解释为何为空） |
| `preset` | `"error" \| "no-data" \| "created" \| "no-permission" \| "no-result"` | 预设场景图标，传入后不再使用自定义 icon 插槽 |
| `title` | `string \| undefined` | 标题（主说明）；传入后不走 i18n，直接使用该值 |
| `actionText` | `string \| undefined` | 操作按钮文案，传入后显示操作按钮 |
| `onAction` | `(() => any) \| undefined` | - |
