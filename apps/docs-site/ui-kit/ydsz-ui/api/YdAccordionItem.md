# YdAccordionItem

手风琴的单条目：转发 radix YdAccordionItem 的 value / disabled 等属性，并统一加下分隔线。 分隔线固定在条目底部（border-b）而非顶部，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\accordion\YdAccordionItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `disabled` | `boolean | undefined` | 否 | - | Whether or not an accordion item is disabled from user interaction. When `true`, prevents the user from interacting with the item. |
| `value` | `string` | 是 | - | A string value for the accordion item. All items within an accordion should use a unique value. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `ClassValue | undefined` | - |
| `disabled` | `boolean | undefined` | Whether or not an accordion item is disabled from user interaction. When `true`, prevents the user from interacting with the item. |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `value` | `string` | A string value for the accordion item. All items within an accordion should use a unique value. |
