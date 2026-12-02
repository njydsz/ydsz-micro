# YdToastContainer

Toast 全局容器：按 position 分组渲染 YdToast 子项。 作为 Toast 的显示层，消费 useToast 注入的 messages，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\toast\YdToastContainer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `messages` | `ToastMessage[] | undefined` | 否 | `undefined` | 需要渲染的 Toast 消息列表；不传则取全局单例 |
| `appendTo` | `string | false | undefined` | 否 | `"body"` | 挂载目标（Teleport to）；传 false 关闭 Teleport，原地渲染 |
| `zIndex` | `number | undefined` | 否 | `9999` | 覆盖浮层层级的 z-index；默认 9999，需高于抽屉与对话框 |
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
| `default` | `{ message: ToastMessage; position: ToastPosition; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { message: ToastMessage; position: ToastPosition; }) => any) | undefined; }` | - |
| `zIndex` | `number` | 覆盖浮层层级的 z-index；默认 9999，需高于抽屉与对话框 |
| `appendTo` | `string | false` | 挂载目标（Teleport to）；传 false 关闭 Teleport，原地渲染 |
| `messages` | `ToastMessage[]` | 需要渲染的 Toast 消息列表；不传则取全局单例 |
| `onClose` | `((id: string) => any) | undefined` | - |
