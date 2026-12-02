# YdHoverCard

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\hover-card\YdHoverCard.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultOpen` | `false | undefined` | 否 | - | The open state of the hover card when it is initially rendered. Use when you do not need to control its open state. |
| `open` | `boolean | undefined` | 否 | - | The controlled open state of the hover card. Can be binded as `v-model:open`. |
| `openDelay` | `number | undefined` | 否 | - | The duration from when the mouse enters the trigger until the hover card opens. |
| `closeDelay` | `number | undefined` | 否 | - | The duration from when the mouse leaves the trigger or content until the hover card closes. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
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
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `open` | `boolean | undefined` | The controlled open state of the hover card. Can be binded as `v-model:open`. |
| `onUpdate:open` | `((value: boolean) => any) | undefined` | - |
| `defaultOpen` | `false | undefined` | The open state of the hover card when it is initially rendered. Use when you do not need to control its open state. |
| `openDelay` | `number | undefined` | The duration from when the mouse enters the trigger until the hover card opens. |
| `closeDelay` | `number | undefined` | The duration from when the mouse leaves the trigger or content until the hover card closes. |
