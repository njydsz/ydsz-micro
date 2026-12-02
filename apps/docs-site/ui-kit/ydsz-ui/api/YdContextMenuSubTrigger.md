# YdContextMenuSubTrigger

子菜单触发器：渲染带展开指示的菜单项，悬停或右方向键展开子菜单。 展开与收起的延迟由 radix 处理，避免鼠标斜向移动时误收起子菜单。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\context-menu\YdContextMenuSubTrigger.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `disabled` | `boolean | undefined` | 否 | - | When `true`, prevents the user from interacting with the item. |
| `textValue` | `string | undefined` | 否 | - | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `any` | 否 | - | - |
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
| `class` | `any` | - |
| `disabled` | `boolean | undefined` | When `true`, prevents the user from interacting with the item. |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `textValue` | `string | undefined` | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
| `inset` | `boolean | undefined` | - |
