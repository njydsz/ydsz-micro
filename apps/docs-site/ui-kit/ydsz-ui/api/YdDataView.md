# YdDataView

头部插槽

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\data-view\YdDataView.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `data` | `Record<string, unknown>[]` | 否 | `[]` | 数据源 |
| `layout` | `DataViewLayout | undefined` | 否 | `"list"` | 布局模式：list（单行）/ grid（卡片网格），默认 'list' |
| `pageSize` | `number | undefined` | 否 | `10` | 每页条数，默认 10 |
| `paginated` | `boolean | undefined` | 否 | `true` | 是否分页，默认 true |
| `page` | `number | undefined` | 否 | `1` | 当前页码（受控） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:page` | `number` | 当前页变化（v-model:page） |
| `update:pageSize` | `number` | 每页条数变化（v-model:pageSize） |
| `page-change` | `number` | 分页变化（页码或每页条数变化时触发） |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `header` | `{}` | - |
| `empty` | `{}` | - |
| `default` | `{ item: Record<string, unknown>; index: number; }` | - |
| `footer` | `{}` | - |
| `pagination` | `{ page: number; pageSize: number; total: number; }` | - |
