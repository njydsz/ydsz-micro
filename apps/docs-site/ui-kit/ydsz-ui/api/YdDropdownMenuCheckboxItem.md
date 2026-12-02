# YdDropdownMenuCheckboxItem

下拉菜单的勾选菜单项：用于可切换的开关型操作。 勾选状态由 radix 以 menuitemcheckbox 语义维护，读屏会播报选中与否；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dropdown-menu\YdDropdownMenuCheckboxItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `checked` | `CheckedState | undefined` | 否 | - | The controlled checked state of the item. Can be used as `v-model:checked`. |
| `disabled` | `boolean | undefined` | 否 | - | When `true`, prevents the user from interacting with the item. |
| `textValue` | `string | undefined` | 否 | - | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[event: Event]` | - |
| `update:checked` | `[payload: boolean]` | - |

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
| `onSelect` | `((event: Event) => any) | undefined` | - |
| `checked` | `CheckedState | undefined` | The controlled checked state of the item. Can be used as `v-model:checked`. |
| `onUpdate:checked` | `((payload: boolean) => any) | undefined` | - |
| `textValue` | `string | undefined` | Optional text used for typeahead purposes. By default the typeahead behavior will use the `.textContent` of the item. <br>  Use this when the content is complex, or you have non-textual content inside. |
