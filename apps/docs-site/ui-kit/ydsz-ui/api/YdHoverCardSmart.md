# YdHoverCardSmart

悬停卡片：鼠标悬停触发器时浮出详情卡片。 用于「补充说明但不打断当前操作」的场景（如用户名悬停展示资料），

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\hover-card\YdHoverCardSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassType \| undefined` | 否 | - | - |
| `contentClass` | `ClassType \| undefined` | 否 | - | - |
| `contentProps` | `HoverCardContentProps \| undefined` | 否 | - | - |
| `defaultOpen` | `false \| undefined` | 否 | - | The open state of the hover card when it is initially rendered. Use when you do not need to control its open state. |
| `open` | `boolean \| undefined` | 否 | - | The controlled open state of the hover card. Can be binded as `v-model:open`. |
| `openDelay` | `number \| undefined` | 否 | - | The duration from when the mouse enters the trigger until the hover card opens. |
| `closeDelay` | `number \| undefined` | 否 | - | The duration from when the mouse leaves the trigger or content until the hover card closes. |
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
| `open` | `boolean \| undefined` | The controlled open state of the hover card. Can be binded as `v-model:open`. |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `defaultOpen` | `false \| undefined` | The open state of the hover card when it is initially rendered. Use when you do not need to control its open state. |
| `contentClass` | `ClassType \| undefined` | - |
| `contentProps` | `HoverCardContentProps \| undefined` | - |
| `openDelay` | `number \| undefined` | The duration from when the mouse enters the trigger until the hover card opens. |
| `closeDelay` | `number \| undefined` | The duration from when the mouse leaves the trigger or content until the hover card closes. |
