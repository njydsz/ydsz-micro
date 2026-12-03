# YdTooltipProvider

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tooltip\YdTooltipProvider.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `delayDuration` | `number \| undefined` | 否 | - | The duration from when the pointer enters the trigger until the tooltip gets opened. |
| `skipDelayDuration` | `number \| undefined` | 否 | - | How much time a user has to enter another trigger without incurring a delay again. |
| `disableHoverableContent` | `boolean \| undefined` | 否 | - | When `true`, trying to hover the content will result in the tooltip closing as the pointer leaves the trigger. |
| `disableClosingTrigger` | `boolean \| undefined` | 否 | - | When `true`, clicking on trigger will not close the content. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, disable tooltip |
| `ignoreNonKeyboardFocus` | `boolean \| undefined` | 否 | - | Prevent the tooltip from opening if the focus did not come from the keyboard by matching against the `:focus-visible` selector. This is useful if you want to avoid opening it when switching browser tabs or closing a dialog. |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean \| undefined` | When `true`, disable tooltip |
| `delayDuration` | `number \| undefined` | The duration from when the pointer enters the trigger until the tooltip gets opened. |
| `disableHoverableContent` | `boolean \| undefined` | When `true`, trying to hover the content will result in the tooltip closing as the pointer leaves the trigger. |
| `disableClosingTrigger` | `boolean \| undefined` | When `true`, clicking on trigger will not close the content. |
| `ignoreNonKeyboardFocus` | `boolean \| undefined` | Prevent the tooltip from opening if the focus did not come from the keyboard by matching against the `:focus-visible` selector. This is useful if you want to avoid opening it when switching browser tabs or closing a dialog. |
| `skipDelayDuration` | `number \| undefined` | How much time a user has to enter another trigger without incurring a delay again. |
