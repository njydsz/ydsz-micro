# YdConfirmPopup

箭头

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\confirm-dialog\YdConfirmPopup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `header` | `string \| undefined` | 否 | `undefined` | 气泡标题 |
| `message` | `string` | 是 | - | 确认消息正文 |
| `icon` | `string \| undefined` | 否 | `undefined` | Iconify 图标名 |
| `confirmLabel` | `string \| undefined` | 否 | `undefined` | 确认按钮文案 |
| `rejectLabel` | `string \| undefined` | 否 | `undefined` | 取消按钮文案 |
| `confirmButtonType` | `ConfirmButtonType \| undefined` | 否 | `"primary"` | 确认按钮类型 |
| `rejectButtonType` | `RejectButtonType \| undefined` | 否 | `"default"` | 取消按钮类型 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `side` | `"top" \| "bottom" \| "right" \| "left" \| undefined` | 否 | `"top"` | 气泡出现方向 |
| `align` | `"start" \| "end" \| "center" \| undefined` | 否 | `"center"` | 对齐方式 |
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

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `icon` | `string` | Iconify 图标名 |
| `header` | `string` | 气泡标题 |
| `confirmLabel` | `string` | 确认按钮文案 |
| `rejectLabel` | `string` | 取消按钮文案 |
| `confirmButtonType` | `ConfirmButtonType` | 确认按钮类型 |
| `rejectButtonType` | `RejectButtonType` | 取消按钮类型 |
| `side` | `"top" \| "bottom" \| "right" \| "left"` | 气泡出现方向 |
| `align` | `"start" \| "end" \| "center"` | 对齐方式 |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `message` | `string` | 确认消息正文 |
