# YdDropdownMenuItem

下拉菜单项：包装 radix YdDropdownMenuItem，补充 inset 对齐选项。 inset 用于与带图标或勾选标记的项保持左对齐；这些标记占用固定前置宽度，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dropdown-menu\YdDropdownMenuItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `disabled` | `boolean | undefined` | 否 | - | When `true`, prevents the user from interacting with the item. |
| `textValue` | `string | undefined` | 否 | - | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue | undefined` | 否 | - | - |
| `inset` | `boolean | undefined` | 否 | - | - |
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
| `disabled` | `boolean | undefined` | When `true`, prevents the user from interacting with the item. |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `textValue` | `string | undefined` | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
| `inset` | `boolean | undefined` | - |
