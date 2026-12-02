# YdDataTableCell

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\data-table\YdDataTableCell.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `row` | `Record<string, unknown>` | 是 | - | 行数据（树形模式下为扁平行的 row 对象） |
| `rowKey` | `string` | 是 | - | 行唯一 key |
| `columnKey` | `string` | 是 | - | 列 key |
| `value` | `unknown` | 否 | `undefined` | 单元格取值（draft 优先，由父级解析后传入） |
| `rowIndex` | `number | undefined` | 否 | `0` | 行下标（插槽透出） |
| `editing` | `boolean | undefined` | 否 | `false` | 是否处于编辑态 |
| `editable` | `boolean | undefined` | 否 | `false` | 该列是否允许编辑（决定 dblclick 与 cell 光标） |
| `editType` | `CellEditType | undefined` | 否 | `"input"` | 编辑控件类型 |
| `editOptions` | `CellEditOption[] | undefined` | 否 | `[]` | select 编辑候选项 |
| `align` | `"right" | "left" | "center" | undefined` | 否 | `"left"` | 对齐方式 |
| `cellClass` | `string | undefined` | 否 | - | 附加类名（sticky / 可编辑提示） |
| `cellStyle` | `CSSProperties | undefined` | 否 | - | 附加样式（列宽 / 固定偏移） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `edit-start` | `[rowKey: string, columnKey: string]` | - |
| `edit-draft` | `[rowKey: string, columnKey: string, value: string]` | - |
| `edit-save` | `[rowKey: string, columnKey: string, value: string, row: Record<string, unknown>]` | - |
| `edit-cancel` | `[rowKey: string, columnKey: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ row: Record<string, unknown>; rowIndex: number; columnKey: string; value: unknown; text: string | number; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { row: Record<string, unknown>; rowIndex: number; columnKey: string; value: unknown; text: string | number; }) => any) | undefined; }` | - |
| `value` | `undefined` | 单元格取值（draft 优先，由父级解析后传入） |
| `align` | `"right" | "left" | "center"` | 对齐方式 |
| `editable` | `boolean` | 该列是否允许编辑（决定 dblclick 与 cell 光标） |
| `editing` | `boolean` | 是否处于编辑态 |
| `rowIndex` | `number` | 行下标（插槽透出） |
| `editType` | `CellEditType` | 编辑控件类型 |
| `editOptions` | `CellEditOption[]` | select 编辑候选项 |
| `rowKey` | `string` | 行唯一 key |
| `row` | `Record<string, unknown>` | 行数据（树形模式下为扁平行的 row 对象） |
| `columnKey` | `string` | 列 key |
| `cellClass` | `string | undefined` | 附加类名（sticky / 可编辑提示） |
| `cellStyle` | `CSSProperties | undefined` | 附加样式（列宽 / 固定偏移） |
| `onEdit-start` | `((rowKey: string, columnKey: string) => any) | undefined` | - |
| `onEdit-draft` | `((rowKey: string, columnKey: string, value: string) => any) | undefined` | - |
| `onEdit-save` | `((rowKey: string, columnKey: string, value: string, row: Record<string, unknown>) => any) | undefined` | - |
| `onEdit-cancel` | `((rowKey: string, columnKey: string) => any) | undefined` | - |
