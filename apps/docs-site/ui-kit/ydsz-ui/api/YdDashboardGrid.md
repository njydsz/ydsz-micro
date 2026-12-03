# YdDashboardGrid

空状态

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dashboard\YdDashboardGrid.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `columns` | `2 \| 3 \| 4 \| undefined` | 否 | `4` | 列数：2 \| 3 \| 4（响应式断点自动降级） |
| `gapClass` | `string \| undefined` | 否 | `"gap-4"` | 自定义间距 class |
| `empty` | `boolean \| undefined` | 否 | `false` | 是否为空（显示 empty slot） |
| `className` | `string \| undefined` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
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
| `$slots` | `Readonly & { empty?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `columns` | `2 \| 3 \| 4` | 列数：2 \| 3 \| 4（响应式断点自动降级） |
| `gapClass` | `string` | 自定义间距 class |
| `empty` | `boolean` | 是否为空（显示 empty slot） |
| `className` | `string \| undefined` | 自定义类名 |
