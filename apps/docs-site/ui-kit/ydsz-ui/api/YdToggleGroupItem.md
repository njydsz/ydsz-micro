# YdToggleGroupItem

切换按钮组中的一项：从 toggleGroup 上下文取 variant / size，自身 props 优先。 变体取值先从 inject 的上下文中取、再与本地 props 合并，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\toggle-group\YdToggleGroupItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `string` | 是 | - | A string value for the toggle group item. All items within a toggle group should use a unique value. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the toggle. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `size` | `"default" \| "sm" \| "lg" \| null \| undefined` | 否 | - | - |
| `variant` | `"default" \| "outline" \| null \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `ClassValue \| undefined` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the toggle. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `size` | `"default" \| "sm" \| "lg" \| null \| undefined` | - |
| `value` | `string` | A string value for the toggle group item. All items within a toggle group should use a unique value. |
| `variant` | `"default" \| "outline" \| null \| undefined` | - |
