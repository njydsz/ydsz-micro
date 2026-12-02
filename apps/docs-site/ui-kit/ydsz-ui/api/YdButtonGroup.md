# YdButtonGroup

按钮组容器：为一组按钮提供统一的间距与圆角衔接。 相邻按钮共享边框（除首尾外去掉内侧圆角与重复边线），使一组操作在视觉上连成整体；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\button\YdButtonGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `border` | `boolean | undefined` | 否 | `false` | - |
| `gap` | `number | undefined` | 否 | `0` | - |
| `size` | `"middle" | "large" | "small" | undefined` | 否 | `"middle"` | - |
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
| `size` | `"middle" | "large" | "small"` | - |
| `border` | `boolean` | - |
| `gap` | `number` | - |
