# YdDataTableHeadCell

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\data-table\YdDataTableHeadCell.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `columnKey` | `string` | 是 | - | 列 key |
| `label` | `string` | 是 | - | 表头文本 |
| `sortable` | `boolean \| undefined` | 否 | `false` | 是否可排序（渲染 button 并响应点击） |
| `order` | `SortOrder \| null \| undefined` | 否 | `null` | 当前排序方向 |
| `rank` | `number \| null \| undefined` | 否 | `null` | 多列排序次序（1 起；单列排序为 null） |
| `resizable` | `boolean \| undefined` | 否 | `false` | 是否可拖拽列宽 |
| `reorderable` | `boolean \| undefined` | 否 | - | 是否可拖拽列顺序 |
| `dragIndex` | `number \| undefined` | 否 | `0` | 拖拽时的列下标 |
| `resizing` | `boolean \| undefined` | 否 | - | 该列是否正在拖拽宽度 |
| `align` | `"right" \| "left" \| "center" \| undefined` | 否 | `"left"` | 对齐方式 |
| `headClass` | `string \| undefined` | 否 | `""` | 附加类名（sticky / relative） |
| `headStyle` | `CSSProperties \| undefined` | 否 | - | 附加样式（列宽 / 固定偏移） |
| `rowspan` | `number \| undefined` | 否 | - | 跨越的表头行数（多级表头下的固定列需单列纵向合并） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `sort` | `[columnKey: string, additive: boolean]` | - |
| `resize-start` | `[columnKey: string, event: PointerEvent]` | - |
| `drag-start` | `[event: PointerEvent, index: number]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ columnKey: string; label: string; order: SortOrder \| null; rank: number \| null; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: { columnKey: string; label: string; order: SortOrder \| null; rank: number \| null; }) => any) \| undefined; } & { ...; }` | - |
| `align` | `"right" \| "left" \| "center"` | 对齐方式 |
| `resizable` | `boolean` | 是否可拖拽列宽 |
| `order` | `SortOrder \| null` | 当前排序方向 |
| `rank` | `number \| null` | 多列排序次序（1 起；单列排序为 null） |
| `sortable` | `boolean` | 是否可排序（渲染 button 并响应点击） |
| `dragIndex` | `number` | 拖拽时的列下标 |
| `headClass` | `string` | 附加类名（sticky / relative） |
| `label` | `string` | 表头文本 |
| `reorderable` | `boolean \| undefined` | 是否可拖拽列顺序 |
| `columnKey` | `string` | 列 key |
| `resizing` | `boolean \| undefined` | 该列是否正在拖拽宽度 |
| `headStyle` | `CSSProperties \| undefined` | 附加样式（列宽 / 固定偏移） |
| `rowspan` | `number \| undefined` | 跨越的表头行数（多级表头下的固定列需单列纵向合并） |
| `onSort` | `((columnKey: string, additive: boolean) => any) \| undefined` | - |
| `onResize-start` | `((columnKey: string, event: PointerEvent) => any) \| undefined` | - |
| `onDrag-start` | `((event: PointerEvent, index: number) => any) \| undefined` | - |
