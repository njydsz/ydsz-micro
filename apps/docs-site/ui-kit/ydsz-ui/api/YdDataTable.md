# YdDataTable

工具栏：列选择器 / Excel 导出 / 已选行导出（showToolbar=true 时显示）

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\data-table\YdDataTable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `dataSource` | `Record<string, unknown>[]` | 是 | - | 数据源 |
| `columns` | `DataTableColumnDef<Record<string, unknown>>[]` | 是 | - | 列定义（可扩展 fixed / width / children / label / editable / formatter） |
| `rowKey` | `((row: Record<string, unknown>, index: number) => string) | undefined` | 否 | `String(idx)` | 行 key 获取函数 |
| `isSelectable` | `boolean | undefined` | 否 | `false` | 是否开启行选择 |
| `selectType` | `"checkbox" | "radio" | undefined` | 否 | `"checkbox"` | 选择类型 |
| `isRemote` | `boolean | undefined` | 否 | `false` | 是否远程模式（true 时关闭本地排序/筛选） |
| `sortState` | `SortState | undefined` | 否 | - | 当前排序状态（受控） |
| `multipleSort` | `boolean | undefined` | 否 | `false` | 是否允许多列排序（表头 Shift+点击追加到排序链） |
| `loading` | `boolean | undefined` | 否 | `false` | 是否处于加载中（覆盖层 + aria-busy，并隐藏空态行） |
| `summary` | `SummaryRowFn<Record<string, unknown>> | undefined` | 否 | - | 汇总行计算函数 |
| `class` | `string | undefined` | 否 | `""` | 自定义类名 |
| `enableFixedColumns` | `boolean | undefined` | 否 | `false` | 是否启用列固定（基于 width + fixed 字段） |
| `enableGroupHeader` | `boolean | undefined` | 否 | `false` | 是否启用多级表头（基于 children 字段） |
| `columnVirtualizer` | `boolean | undefined` | 否 | `false` | 是否启用列虚拟滚动（horizontal，基于 |
| `estimateColumnWidth` | `number | undefined` | 否 | `120` | 列虚拟估算宽度（像素），默认 120 |
| `virtual` | `boolean | undefined` | 否 | `false` | 是否启用行虚拟滚动（vertical，需配合 virtualHeight 限定容器高度） |
| `virtualHeight` | `number | undefined` | 否 | `480` | 行虚拟滚动可视区高度（像素），默认 480 |
| `estimateRowHeight` | `number | undefined` | 否 | `40` | 行高估算值（像素），默认 40 |
| `virtualOverscan` | `number | undefined` | 否 | `8` | 行虚拟滚动视口外预渲染行数，默认 8 |
| `resizable` | `boolean | undefined` | 否 | `false` | 是否启用列宽拖拽 |
| `reorderable` | `boolean | undefined` | 否 | `false` | 是否启用列顺序拖拽 |
| `exportFileName` | `string | undefined` | 否 | `"table-export"` | 导出默认文件名（不含扩展名） |
| `treeConfig` | `TreeConfig | undefined` | 否 | - | 树形表格配置（传值即启用树形模式） |
| `editable` | `boolean | undefined` | 否 | `false` | 是否开启行内编辑模式（总开关） |
| `editingKeys` | `Set<string> | undefined` | 否 | - | 当前正在编辑的单元格 key 集合（受控）。key = composeCellKey(rowKey, columnKey) |
| `editConfig` | `Map<string, CellEditType> | undefined` | 否 | - | 单元格编辑类型映射：columnKey → editType（优先级高于列 def 上的 editType） |
| `showToolbar` | `boolean | undefined` | 否 | `false` | 是否显示工具栏（含列选择器 / 导出按钮）；默认 false |
| `enableColumnChooser` | `boolean | undefined` | 否 | `false` | 是否启用列选择器（仅在 showToolbar 为 true 时生效）；默认 false |
| `storageKey` | `string | undefined` | 否 | `undefined` | 列配置持久化 key；传入则启用列宽/顺序/显隐的 localStorage 持久化 |
| `columnVisibility` | `Record<string, boolean> | undefined` | 否 | - | 列初始可见性 map（受控模式）；不传则由组件内部管理 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `sort-change` | `[prop: string, order: SortOrder | null]` | - |
| `sort-chain-change` | `[chain: SortRule[]]` | - |
| `selection-change` | `[keys: string[]]` | - |
| `update:sortState` | `[state: SortState]` | - |
| `update:expandedKeys` | `[keys: string[]]` | - |
| `update:columnVisibility` | `[visibility: Record<string, boolean>]` | - |
| `columnResize` | `[payload: { columnKey: string; newWidth: number; }]` | - |
| `columnReorder` | `[payload: { columns: DataTableColumnDef<Record<string, unknown>>[]; fromIndex: number; toIndex: number; }]` | - |
| `cell-edit-start` | `[rowKey: string, columnKey: string]` | - |
| `cell-edit-end` | `[rowKey: string, columnKey: string, value: string]` | - |
| `cell-edit` | `[rowKey: string, columnKey: string, value: string, row: Record<string, unknown>]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `cell` | `CellSlotProps<Record<string, unknown>> & { column: ColumnView; }` | - |
| `header` | `HeaderSlotProps` | - |
| `empty` | `any` | - |
| `loading` | `any` | - |
| `toolbar-left` | `any` | - |
| `toolbar-right` | `any` | - |
