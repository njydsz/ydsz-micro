# YdNotification

Notification 单条通知卡片：标题 + 描述 + 级别图标的浮层条目。 支持：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\notification\YdNotification.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | `undefined` | 自定义类名 |
| `description` | `string | undefined` | 否 | `undefined` | 描述文本 |
| `duration` | `number | undefined` | 否 | `4500` | 自动关闭时长（毫秒），0 表示常驻 |
| `icon` | `Component | undefined` | 否 | `undefined` | 自定义图标组件 |
| `id` | `string` | 是 | - | 唯一标识 |
| `message` | `string` | 是 | - | 通知消息文本 |
| `showIcon` | `boolean | undefined` | 否 | `true` | 是否显示级别图标 |
| `type` | `NotificationType | undefined` | 否 | `"info"` | 语义级别 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[id: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{ type: NotificationType; }` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: { type: NotificationType; }) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `string` | 自定义类名 |
| `type` | `NotificationType` | 语义级别 |
| `showIcon` | `boolean` | 是否显示级别图标 |
| `icon` | `Component` | 自定义图标组件 |
| `duration` | `number` | 自动关闭时长（毫秒），0 表示常驻 |
| `description` | `string` | 描述文本 |
| `onClose` | `((id: string) => any) | undefined` | - |
| `id` | `string` | 唯一标识 |
| `message` | `string` | 通知消息文本 |
