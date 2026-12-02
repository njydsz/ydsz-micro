# YdNotificationContainer

Notification 全局容器：按 position 分组渲染 YdNotification 子项。 作为 Notification 浮层命令式 API 的显示层，消费 useNotification 注入的 messages，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\notification\YdNotificationContainer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `messages` | `NotificationMessage[] | undefined` | 否 | `undefined` | 需要渲染的通知消息列表；不传则取全局单例 |
| `appendTo` | `string | false | undefined` | 否 | `"body"` | 挂载目标（Teleport to）；传 false 关闭 Teleport |
| `zIndex` | `number | undefined` | 否 | `9998` | 覆盖浮层层级的 z-index；默认 9998（比 Drawer 9999 低 1） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[id: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ message: NotificationMessage; position: NotificationPosition; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { message: NotificationMessage; position: NotificationPosition; }) => any) | undefined; }` | - |
| `zIndex` | `number` | 覆盖浮层层级的 z-index；默认 9998（比 Drawer 9999 低 1） |
| `appendTo` | `string | false` | 挂载目标（Teleport to）；传 false 关闭 Teleport |
| `messages` | `NotificationMessage[]` | 需要渲染的通知消息列表；不传则取全局单例 |
| `onClose` | `((id: string) => any) | undefined` | - |
