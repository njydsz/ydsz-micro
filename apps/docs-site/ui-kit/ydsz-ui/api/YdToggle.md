# YdToggle

切换按钮：在 radix YdToggle 之上套用 toggleVariants 的 variant / size 变体。 size 与 variant 要从 props 中单独摘出再转发，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\toggle\YdToggle.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultValue` | `boolean \| undefined` | 否 | - | The pressed state of the toggle when it is initially rendered. Use when you do not need to control its open state. |
| `pressed` | `boolean \| undefined` | 否 | - | The controlled pressed state of the toggle. Can be bind as `v-model`. |
| `disabled` | `boolean \| undefined` | 否 | `false` | When `true`, prevents the user from interacting with the toggle. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `size` | `"default" \| "sm" \| "lg" \| null \| undefined` | 否 | `"default"` | - |
| `variant` | `"default" \| "outline" \| null \| undefined` | 否 | `"default"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:pressed` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | When `true`, prevents the user from interacting with the toggle. |
| `size` | `"default" \| "sm" \| "lg" \| null` | - |
| `variant` | `"default" \| "outline" \| null` | - |
| `class` | `ClassValue \| undefined` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `defaultValue` | `boolean \| undefined` | The pressed state of the toggle when it is initially rendered. Use when you do not need to control its open state. |
| `pressed` | `boolean \| undefined` | The controlled pressed state of the toggle. Can be bind as `v-model`. |
| `onUpdate:pressed` | `((value: boolean) => any) \| undefined` | - |
