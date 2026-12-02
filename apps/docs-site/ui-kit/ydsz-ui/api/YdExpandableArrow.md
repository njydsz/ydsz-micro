# YdExpandableArrow

可展开箭头：点击切换展开态并旋转指示箭头，用于展开/收起区域。 用 div + role="button" 而非 button 元素，是为了能自由承载任意行内内容而不

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\expandable-arrow\YdExpandableArrow.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | - |
| `modelValue` | `boolean | undefined` | 否 | `false` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ isExpanded: false; }` | - |
| `icon` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { isExpanded: false; }) => any) | undefined; } & { icon?: ((props: {}) => any) | undefined; }` | - |
| `class` | `string | undefined` | - |
| `modelValue` | `boolean | undefined` | - |
| `onUpdate:modelValue` | `((value: boolean) => any) | undefined` | - |
