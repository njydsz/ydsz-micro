# YdContextMenuPortal

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\context-menu\YdContextMenuPortal.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `to` | `string | HTMLElement | undefined` | 否 | - | Vue native teleport component prop `:to`  {@link https://vuejs.org/guide/built-ins/teleport.html#basic-usage} |
| `disabled` | `boolean | undefined` | 否 | - | Disable teleport and render the component inline  {@link https://vuejs.org/guide/built-ins/teleport.html#disabling-teleport} |
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean | undefined` | Disable teleport and render the component inline  {@link https://vuejs.org/guide/built-ins/teleport.html#disabling-teleport} |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `to` | `string | HTMLElement | undefined` | Vue native teleport component prop `:to`  {@link https://vuejs.org/guide/built-ins/teleport.html#basic-usage} |
