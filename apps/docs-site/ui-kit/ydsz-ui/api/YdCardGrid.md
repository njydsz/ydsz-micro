# YdCardGrid

加载态：栅格骨架

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\entity-card\YdCardGrid.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `className` | `string | undefined` | 否 | `""` | 自定义类名 |
| `isLoading` | `boolean | undefined` | 否 | `false` | 是否处于加载状态 |
| `gapClass` | `string | undefined` | 否 | `"gap-4"` | 自定义间距 class（默认 gap-4） |
| `isEmpty` | `boolean | undefined` | 否 | `false` | 数据是否为空（用于显示 empty slot） |
| `minCardWidth` | `number | undefined` | 否 | `280` | 默认最小卡片宽度（px），响应式断点下自动调整列数 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `empty` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { empty?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `className` | `string` | 自定义类名 |
| `gapClass` | `string` | 自定义间距 class（默认 gap-4） |
| `isLoading` | `boolean` | 是否处于加载状态 |
| `isEmpty` | `boolean` | 数据是否为空（用于显示 empty slot） |
| `minCardWidth` | `number` | 默认最小卡片宽度（px），响应式断点下自动调整列数 |
