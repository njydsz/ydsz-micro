# YdDivider

水平带标签

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\divider\YdDivider.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `dashed` | `boolean | undefined` | 否 | `false` | 是否虚线 |
| `orientation` | `"right" | "left" | "center" | undefined` | 否 | `"center"` | 标签位置（仅带标签时生效） |
| `type` | `"vertical" | "horizontal" | undefined` | 否 | `"horizontal"` | 方向 |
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
| `type` | `"vertical" | "horizontal"` | 方向 |
| `orientation` | `"right" | "left" | "center"` | 标签位置（仅带标签时生效） |
| `dashed` | `boolean` | 是否虚线 |
| `class` | `any` | 自定义类名 |
