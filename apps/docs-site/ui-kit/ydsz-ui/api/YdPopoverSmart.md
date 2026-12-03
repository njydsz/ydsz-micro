# YdPopoverSmart

YdPopoverSmart 的一体化封装：把 ydsz-vue 的 PopoverRoot / Trigger / Content 三段合成单个组件， 调用方只需给 trigger 与默认两个插槽即可得到定位与样式完备的浮层。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\popover\YdPopoverSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassType \| undefined` | 否 | - | - |
| `contentClass` | `ClassType \| undefined` | 否 | - | - |
| `contentProps` | `PopoverContentProps \| undefined` | 否 | - | - |
| `triggerClass` | `ClassType \| undefined` | 否 | - | - |
| `defaultOpen` | `boolean \| undefined` | 否 | - | The open state of the popover when it is initially rendered. Use when you do not need to control its open state. |
| `open` | `boolean \| undefined` | 否 | - | The controlled open state of the popover. |
| `modal` | `boolean \| undefined` | 否 | - | The modality of the popover. When set to true, interaction with outside elements will be disabled and only popover content will be visible to screen readers. |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `trigger` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { trigger?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `ClassType \| undefined` | - |
| `open` | `boolean \| undefined` | The controlled open state of the popover. |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `defaultOpen` | `boolean \| undefined` | The open state of the popover when it is initially rendered. Use when you do not need to control its open state. |
| `modal` | `boolean \| undefined` | The modality of the popover. When set to true, interaction with outside elements will be disabled and only popover content will be visible to screen readers. |
| `contentClass` | `ClassType \| undefined` | - |
| `contentProps` | `PopoverContentProps \| undefined` | - |
| `triggerClass` | `ClassType \| undefined` | - |
