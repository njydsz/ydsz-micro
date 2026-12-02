# YdTable

加载遮罩

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\table\YdTable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `data` | `Record<string, unknown>[] | undefined` | 否 | - | 行数据数组（列驱动模式必须） |
| `width` | `string | undefined` | 否 | `"100%"` | 整个表格的宽度，默认 '100%' |
| `border` | `boolean | undefined` | 否 | `false` | 显示外边框与单元格边框 |
| `stripe` | `boolean | undefined` | 否 | - | 隔行变色 |
| `size` | `"default" | "large" | "small" | undefined` | 否 | `"default"` | 密度：default / small / large |
| `maxHeight` | `string | number | undefined` | 否 | - | 最大高度（超出时表头固定、表体滚动） |
| `loading` | `boolean | undefined` | 否 | `false` | 加载状态（显示 loading 遮罩） |
| `emptyText` | `string | undefined` | 否 | - | 空数据文本 |
| `class` | `string | undefined` | 否 | - | 自定义类名 |
| `rowKey` | `string | undefined` | 否 | - | 行数据的唯一 key 字段，用于 :key 绑定 |
| `emptyTextCompat` | `string | undefined` | 否 | - | 空数据文本，同 empty-text（兼容 EP 习惯拼写） |
| `sortProp` | `string | undefined` | 否 | - | 当前排序列的 prop |
| `sortOrder` | `"asc" | "desc" | null | undefined` | 否 | `null` | 当前排序方向 |
| `virtual` | `boolean | undefined` | 否 | `false` | 开启虚拟滚动（大数据量场景） |
| `itemHeight` | `number | undefined` | 否 | `40` | 虚拟滚动单行高度（px），默认 40 |
| `overscan` | `number | undefined` | 否 | `5` | 虚拟滚动缓冲区行数，默认 5 |
| `viewportHeight` | `number | undefined` | 否 | `400` | 虚拟滚动视口高度（px），默认 400（也可由 maxHeight 推导） |
| `summaryData` | `Record<string, unknown> | undefined` | 否 | - | 聚合行数据 |
| `columnResizable` | `boolean | undefined` | 否 | `false` | 开启列宽拖拽调整 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `sort-change` | `[prop: string, order: "asc" | "desc" | null]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `empty` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { [x: `header-${string}`]: ((props: {}) => any) | undefined; [x: `header-${number}`]: ((props: {}) => any) | undefined; } & { [x: `col-${string}`]: ((props: { row: Record<string, unknown>; index: number; value: unknown; }) => any) | undefined; } & { ...; } & { ...; } & { ...; } & { ...; }` | - |
| `size` | `"default" | "large" | "small"` | 密度：default / small / large |
| `loading` | `boolean` | 加载状态（显示 loading 遮罩） |
| `border` | `boolean` | 显示外边框与单元格边框 |
| `itemHeight` | `number` | 虚拟滚动单行高度（px），默认 40 |
| `overscan` | `number` | 虚拟滚动缓冲区行数，默认 5 |
| `width` | `string` | 整个表格的宽度，默认 '100%' |
| `virtual` | `boolean` | 开启虚拟滚动（大数据量场景） |
| `sortOrder` | `"asc" | "desc" | null` | 当前排序方向 |
| `viewportHeight` | `number` | 虚拟滚动视口高度（px），默认 400（也可由 maxHeight 推导） |
| `columnResizable` | `boolean` | 开启列宽拖拽调整 |
| `class` | `string | undefined` | 自定义类名 |
| `emptyText` | `string | undefined` | 空数据文本 |
| `maxHeight` | `string | number | undefined` | 最大高度（超出时表头固定、表体滚动） |
| `data` | `Record<string, unknown>[] | undefined` | 行数据数组（列驱动模式必须） |
| `onSort-change` | `((prop: string, order: "asc" | "desc" | null) => any) | undefined` | - |
| `rowKey` | `string | undefined` | 行数据的唯一 key 字段，用于 :key 绑定 |
| `stripe` | `boolean | undefined` | 隔行变色 |
| `emptyTextCompat` | `string | undefined` | 空数据文本，同 empty-text（兼容 EP 习惯拼写） |
| `sortProp` | `string | undefined` | 当前排序列的 prop |
| `summaryData` | `Record<string, unknown> | undefined` | 聚合行数据 |
| `columnWidths` | `Record<string, number>` | - |
| `columns` | `ColumnDef[]` | - |
