# YdTooltip

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tooltip\YdTooltip.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultOpen` | `boolean \| undefined` | 否 | - | The open state of the tooltip when it is initially rendered. Use when you do not need to control its open state. |
| `open` | `boolean \| undefined` | 否 | - | The controlled open state of the tooltip. |
| `delayDuration` | `number \| undefined` | 否 | - | Override the duration given to the `Provider` to customise the open delay for a specific tooltip. |
| `disableHoverableContent` | `boolean \| undefined` | 否 | - | Prevents Tooltip.Content from remaining open when hovering. Disabling this has accessibility consequences. Inherits from Tooltip.Provider. |
| `disableClosingTrigger` | `boolean \| undefined` | 否 | - | When `true`, clicking on trigger will not close the content. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, disable tooltip |
| `ignoreNonKeyboardFocus` | `boolean \| undefined` | 否 | - | Prevent the tooltip from opening if the focus did not come from the keyboard by matching against the `:focus-visible` selector. This is useful if you want to avoid opening it when switching browser tabs or closing a dialog. |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean \| undefined` | When `true`, disable tooltip |
| `open` | `boolean \| undefined` | The controlled open state of the tooltip. |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `defaultOpen` | `boolean \| undefined` | The open state of the tooltip when it is initially rendered. Use when you do not need to control its open state. |
| `delayDuration` | `number \| undefined` | Override the duration given to the `Provider` to customise the open delay for a specific tooltip. |
| `disableHoverableContent` | `boolean \| undefined` | Prevents Tooltip.Content from remaining open when hovering. Disabling this has accessibility consequences. Inherits from Tooltip.Provider. |
| `disableClosingTrigger` | `boolean \| undefined` | When `true`, clicking on trigger will not close the content. |
| `ignoreNonKeyboardFocus` | `boolean \| undefined` | Prevent the tooltip from opening if the focus did not come from the keyboard by matching against the `:focus-visible` selector. This is useful if you want to avoid opening it when switching browser tabs or closing a dialog. |
