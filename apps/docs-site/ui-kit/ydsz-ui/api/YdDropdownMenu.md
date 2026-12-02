# YdDropdownMenu

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dropdown-menu\YdDropdownMenu.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `defaultOpen` | `boolean | undefined` | 否 | - | The open state of the dropdown menu when it is initially rendered. Use when you do not need to control its open state. |
| `open` | `boolean | undefined` | 否 | - | The controlled open state of the menu. Can be used as `v-model:open`. |
| `dir` | `Direction | undefined` | 否 | - | The reading direction of the combobox when applicable.  If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `modal` | `boolean | undefined` | 否 | `false` | The modality of the dropdown menu.  When set to `true`, interaction with outside elements will be disabled and only menu content will be visible to screen readers. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[payload: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `modal` | `boolean` | The modality of the dropdown menu.  When set to `true`, interaction with outside elements will be disabled and only menu content will be visible to screen readers. |
| `open` | `boolean | undefined` | The controlled open state of the menu. Can be used as `v-model:open`. |
| `onUpdate:open` | `((payload: boolean) => any) | undefined` | - |
| `dir` | `Direction | undefined` | The reading direction of the combobox when applicable.  If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `defaultOpen` | `boolean | undefined` | The open state of the dropdown menu when it is initially rendered. Use when you do not need to control its open state. |
