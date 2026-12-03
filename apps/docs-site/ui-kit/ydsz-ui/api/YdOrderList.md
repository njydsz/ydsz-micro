# YdOrderList

控制栏

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\order-list\YdOrderList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `unknown` | 否 | - | 自定义类名 |
| `dragdrop` | `boolean \| undefined` | 否 | `false` | 是否启用拖拽重排序 |
| `filter` | `boolean \| undefined` | 否 | `false` | 是否显示搜索过滤 |
| `modelValue` | `OrderListItem[] \| undefined` | 否 | `[]` | v-model：排序列表 |
| `optionLabel` | `string \| undefined` | 否 | `undefined` | 显示字段（默认遍历所有字段 join） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: OrderListItem[]]` | - |
| `reorder` | `[event: { value: OrderListItem[]; fromIndex: number; toIndex: number; }]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `filter` | `boolean` | 是否显示搜索过滤 |
| `modelValue` | `OrderListItem[]` | v-model：排序列表 |
| `dragdrop` | `boolean` | 是否启用拖拽重排序 |
| `optionLabel` | `string` | 显示字段（默认遍历所有字段 join） |
| `class` | `unknown` | 自定义类名 |
| `onUpdate:modelValue` | `((value: OrderListItem[]) => any) \| undefined` | - |
| `onReorder` | `((event: { value: OrderListItem[]; fromIndex: number; toIndex: number; }) => any) \| undefined` | - |
