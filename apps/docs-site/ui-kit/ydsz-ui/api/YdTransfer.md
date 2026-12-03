# YdTransfer

左侧：可选列表

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\transfer\YdTransfer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用全部交互 |
| `dataSource` | `TransferItem[]` | 否 | `[]` | 数据源 |
| `notFoundContent` | `string \| undefined` | 否 | - | 无数据时左侧提示文案 |
| `placeholder` | `string \| undefined` | 否 | - | 搜索占位符 |
| `selectedTitle` | `string \| undefined` | 否 | - | 右侧标题 |
| `title` | `string \| undefined` | 否 | - | 左侧标题 |
| `value` | `string[] \| undefined` | 否 | `[]` | 已选 key 集合（受控） |
| `virtualThreshold` | `number \| undefined` | 否 | `100` | 启用虚拟滚动的条目数阈值。 当左侧或右侧列表的条目数超过此值时，自动用 YdVirtualList 替代普通 v-for， 仅渲染视口可见项以保障大数据量下的滚动性能。 设为 0 时恒不启用虚拟化（默认 100）。 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:value` | `[keys: string[]]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `title` | `{}` | - |
| `selected-title` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { title?: ((props: {}) => any) \| undefined; } & { 'selected-title'?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用全部交互 |
| `value` | `string[]` | 已选 key 集合（受控） |
| `virtualThreshold` | `number` | 启用虚拟滚动的条目数阈值。 当左侧或右侧列表的条目数超过此值时，自动用 YdVirtualList 替代普通 v-for， 仅渲染视口可见项以保障大数据量下的滚动性能。 设为 0 时恒不启用虚拟化（默认 100）。 |
| `dataSource` | `TransferItem[]` | 数据源 |
| `class` | `any` | 自定义类名 |
| `title` | `string \| undefined` | 左侧标题 |
| `placeholder` | `string \| undefined` | 搜索占位符 |
| `onUpdate:value` | `((keys: string[]) => any) \| undefined` | - |
| `notFoundContent` | `string \| undefined` | 无数据时左侧提示文案 |
| `selectedTitle` | `string \| undefined` | 右侧标题 |
