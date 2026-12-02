# YdTabsContent

标签页的内容面板：与 YdTabsTrigger 通过 value 配对，只有激活项被渲染。 mt-2 的间距写在这里而不是面板内部，是为了让内容与标签栏的距离在不同面板间保持一致；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tabs\YdTabsContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `StringOrNumber` | 是 | - | A unique value that associates the content with a trigger. |
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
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
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `value` | `StringOrNumber` | A unique value that associates the content with a trigger. |
