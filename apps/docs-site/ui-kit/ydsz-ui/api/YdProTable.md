# YdProTable

====================================================

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pro-table\YdProTable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `columns` | `TableColumnDef<Record<string, unknown>>[]` | 是 | - | 列定义（含排序/筛选配置） |
| `dataSource` | `Record<string, unknown>[]` | 是 | - | 数据源 |
| `rowKey` | `((row: Record<string, unknown>, index: number) => string) | undefined` | 否 | `String(idx)` | 行唯一 key 获取函数 |
| `isLoading` | `boolean | undefined` | 否 | `false` | 加载状态 |
| `pagination` | `PaginationConfig | null | undefined` | 否 | - | 分页配置（传 null 则隐藏分页） |
| `rowSelection` | `RowSelectionConfig | undefined` | 否 | - | 行选择配置（不传则不启用行选择） |
| `isRemote` | `boolean | undefined` | 否 | `false` | 是否远程模式（关闭本地排序/筛选） |
| `class` | `string | undefined` | 否 | `""` | 容器类名 |
| `summary` | `((data: Record<string, unknown>[]) => Record<string, string | number>) | undefined` | 否 | - | 汇总行计算函数 |
| `searchFields` | `SearchField[] | undefined` | 否 | - | 搜索表单配置（自动生成搜索栏） |
| `editable` | `boolean | EditableConfig | undefined` | 否 | - | 是否启用行内编辑 |
| `formRules` | `Record<string, any[]> | undefined` | 否 | - | 表单校验规则（透传 vee-validate） |
| `createText` | `string | undefined` | 否 | - | 新增按钮文字 |
| `editText` | `string | undefined` | 否 | - | 编辑按钮文字 |
| `deleteText` | `string | undefined` | 否 | - | 删除按钮文字 |
| `multipleSort` | `boolean | undefined` | 否 | - | 是否允许多列排序（Shift + 点击表头追加到排序链） |
| `virtual` | `boolean | undefined` | 否 | - | 是否启用行虚拟滚动（超大数据量，需配合 virtualHeight 限定可视区高度） |
| `virtualHeight` | `number | undefined` | 否 | - | 行虚拟滚动可视区高度（像素） |
| `exportFileName` | `string | undefined` | 否 | - | 导出默认文件名（不含扩展名） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `{ current: number; pageSize: number; total: number; }` | - |
| `rowSelectionChange` | `string[]` | - |
| `pageChange` | `number` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `search` | `{}` | - |
| `toolbar-left` | `{}` | - |
| `toolbar` | `{ selectedCount: number; loading: boolean; }` | - |
| `select-all` | `{}` | - |
| `select-cell` | `{ row: Record<string, unknown>; index: number; }` | - |
| `cell` | `{ row: Record<string, unknown>; index: number; column: TableColumnDef<Record<string, unknown>>; value: unknown; }` | - |
| `create-modal` | `{ opened: boolean; }` | - |
