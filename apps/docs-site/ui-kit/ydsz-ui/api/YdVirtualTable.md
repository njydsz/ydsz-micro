# YdVirtualTable

固定表头

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\virtual-table\YdVirtualTable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `columns` | `VirtualTableColumn<Record<string, unknown>>[]` | 是 | - | 列定义 |
| `estimateRowHeight` | `number | undefined` | 否 | `48` | 行高估算值（px） |
| `dataSource` | `Record<string, unknown>[]` | 是 | - | 行数据 |
| `scrollY` | `number | undefined` | 否 | `400` | 滚动容器高度 |
| `rowKey` | `((record: Record<string, unknown>, index: number) => string) | undefined` | 否 | - | 行 key 获取函数 |
| `sortProp` | `string | undefined` | 否 | - | 当前排序字段 |
| `sortOrder` | `"asc" | "desc" | null | undefined` | 否 | `null` | 排序方向 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `sort-change` | `[prop: string, order: "asc" | "desc" | null]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `estimateRowHeight` | `number` | 行高估算值（px） |
| `sortOrder` | `"asc" | "desc" | null` | 排序方向 |
| `scrollY` | `number` | 滚动容器高度 |
| `class` | `any` | 自定义类名 |
| `columns` | `VirtualTableColumn<Record<string, unknown>>[]` | 列定义 |
| `onSort-change` | `((prop: string, order: "asc" | "desc" | null) => any) | undefined` | - |
| `dataSource` | `Record<string, unknown>[]` | 行数据 |
| `rowKey` | `((record: Record<string, unknown>, index: number) => string) | undefined` | 行 key 获取函数 |
| `sortProp` | `string | undefined` | 当前排序字段 |
