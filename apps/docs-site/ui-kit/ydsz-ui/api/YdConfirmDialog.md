# YdConfirmDialog

关闭按钮

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\confirm-dialog\YdConfirmDialog.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `open` | `boolean \| undefined` | 否 | `false` | 受控开关；非受控使用时由组件内部管理 |
| `header` | `string \| undefined` | 否 | `undefined` | 弹窗标题 |
| `message` | `string \| undefined` | 否 | `""` | 确认消息正文 |
| `icon` | `string \| undefined` | 否 | `undefined` | Iconify 图标名 |
| `confirmLabel` | `string \| undefined` | 否 | `undefined` | 确认按钮文案 |
| `rejectLabel` | `string \| undefined` | 否 | `undefined` | 取消按钮文案 |
| `confirmButtonType` | `ConfirmButtonType \| undefined` | 否 | `"primary"` | 确认按钮类型 |
| `rejectButtonType` | `RejectButtonType \| undefined` | 否 | `"default"` | 取消按钮类型 |
| `closeOnOverlayClick` | `boolean \| undefined` | 否 | `true` | 点击遮罩是否关闭 |
| `closeOnEsc` | `boolean \| undefined` | 否 | `true` | ESC 是否关闭 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `confirm` | `[]` | - |
| `cancel` | `[]` | - |
| `update:open` | `[value: boolean]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `open` | `boolean` | 受控开关；非受控使用时由组件内部管理 |
| `icon` | `string` | Iconify 图标名 |
| `header` | `string` | 弹窗标题 |
| `message` | `string` | 确认消息正文 |
| `confirmLabel` | `string` | 确认按钮文案 |
| `rejectLabel` | `string` | 取消按钮文案 |
| `confirmButtonType` | `ConfirmButtonType` | 确认按钮类型 |
| `rejectButtonType` | `RejectButtonType` | 取消按钮类型 |
| `closeOnOverlayClick` | `boolean` | 点击遮罩是否关闭 |
| `closeOnEsc` | `boolean` | ESC 是否关闭 |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `handleConfirm` | `() => void` | - |
| `handleCancel` | `() => void` | - |
