# YdTreeTable

===============================================

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tree-table\YdTreeTable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `dataSource` | `Record<string, unknown>[]` | 是 | - | 树形数据源 |
| `columns` | `YdTreeTableColumnDef<Record<string, unknown>>[]` | 是 | - | 列定义（普通列定义，无需关心 tree 列如何渲染） |
| `childrenKey` | `string | undefined` | 否 | `"children"` | 子节点字段名 |
| `rowKey` | `string | undefined` | 否 | `"id"` | 节点 key 字段名 |
| `defaultExpandedKeys` | `string[] | undefined` | 否 | `[]` | 默认展开的 key 列表 |
| `showLine` | `boolean | undefined` | 否 | `true` | 是否显示连接线 |
| `indentSize` | `number | undefined` | 否 | `24` | 缩进单位（px）@default 24 |
| `treeColumnIndex` | `number | undefined` | 否 | `0` | 展开图标放在第几列，从 0 开始 |
| `draggable` | `boolean | undefined` | 否 | `false` | 是否可拖拽排序行 |
| `loadData` | `((node: Record<string, unknown>) => Promise<Record<string, unknown>[]>) | undefined` | 否 | - | **流式** 异步加载函数（仅 lazy=true 时生效）：展开无子节点的节点时自动调用 |
| `lazy` | `boolean | undefined` | 否 | `false` | 是否懒加载（展开空节点时调用 loadData）@default false |
| `loadingKeys` | `string[] | undefined` | 否 | `[]` | 正在加载中的节点 key 集合（外部可传入以指示加载态） |
| `checkable` | `boolean | undefined` | 否 | `false` | 是否启用复选框（父子级联选择）@default false |
| `checkStrictly` | `boolean | undefined` | 否 | `false` | 是否严格模式（父子选择互不影响）@default false |
| `defaultCheckedKeys` | `string[] | undefined` | 否 | `[]` | 默认已勾选 keys |
| `class` | `string | undefined` | 否 | `""` | 自定义 props 透传类名 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:expandedKeys` | `string[]` | 展开/收起 keys 变化（受控模式：v-model:expandedKeys） |
| `check-change` | `string[]` | 节点勾选变化 |
| `expand` | `string` | 单个节点展开 |
| `collapse` | `string` | 单个节点收起 |
| `load-success` | `string` | 节点异步加载完成 |
| `drag-end` | `number` | 拖拽结束 |
