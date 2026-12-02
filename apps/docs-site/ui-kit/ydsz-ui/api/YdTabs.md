# YdTabs

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tabs\YdTabs.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultValue` | `StringOrNumber | undefined` | 否 | - | The value of the tab that should be active when initially rendered. Use when you do not need to control the state of the tabs |
| `orientation` | `DataOrientation | undefined` | 否 | - | The orientation the tabs are laid out. Mainly so arrow navigation is done accordingly (left & right vs. up & down) |
| `dir` | `Direction | undefined` | 否 | - | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `activationMode` | `"automatic" | "manual" | undefined` | 否 | - | Whether a tab is activated automatically (on focus) or manually (on click). |
| `modelValue` | `StringOrNumber | undefined` | 否 | - | The controlled value of the tab to activate. Can be bind as `v-model`. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: StringOrNumber]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `dir` | `Direction | undefined` | The reading direction of the combobox when applicable. <br> If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `orientation` | `DataOrientation | undefined` | The orientation the tabs are laid out. Mainly so arrow navigation is done accordingly (left & right vs. up & down) |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `modelValue` | `StringOrNumber | undefined` | The controlled value of the tab to activate. Can be bind as `v-model`. |
| `defaultValue` | `StringOrNumber | undefined` | The value of the tab that should be active when initially rendered. Use when you do not need to control the state of the tabs |
| `onUpdate:modelValue` | `((payload: StringOrNumber) => any) | undefined` | - |
| `activationMode` | `"automatic" | "manual" | undefined` | Whether a tab is activated automatically (on focus) or manually (on click). |
