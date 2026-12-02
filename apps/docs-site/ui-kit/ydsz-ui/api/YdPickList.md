# YdPickList

===== 双栏主体 =====

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pick-list\YdPickList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `source` | `Record<string, unknown>[] | undefined` | 否 | `[]` | 源列表数据 |
| `target` | `Record<string, unknown>[] | undefined` | 否 | `[]` | 目标列表数据 |
| `sourceLabel` | `string | undefined` | 否 | `undefined` | 源列表标题 |
| `targetLabel` | `string | undefined` | 否 | `undefined` | 目标列表标题 |
| `itemLabel` | `string | ((item: Record<string, unknown>) => string) | undefined` | 否 | `undefined` | 项显示字段或自定义取值函数 |
| `dragdrop` | `boolean | undefined` | 否 | `false` | 是否启用拖拽排序 |
| `filter` | `boolean | undefined` | 否 | `false` | 是否启用搜索过滤 |
| `filterBy` | `string[] | undefined` | 否 | `[]` | 过滤字段（优先于全字段匹配） |
| `template` | `((item: Record<string, unknown>) => string) | undefined` | 否 | `undefined` | 自定义项渲染函数 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `move-to-target` | `[event: PickListMoveEvent<Record<string, unknown>>]` | - |
| `move-to-source` | `[event: PickListMoveEvent<Record<string, unknown>>]` | - |
| `move-all-to-target` | `[event: PickListMoveEvent<Record<string, unknown>>]` | - |
| `move-all-to-source` | `[event: PickListMoveEvent<Record<string, unknown>>]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `filter` | `boolean` | 是否启用搜索过滤 |
| `template` | `(item: Record<string, unknown>) => string` | 自定义项渲染函数 |
| `target` | `Record<string, unknown>[]` | 目标列表数据 |
| `dragdrop` | `boolean` | 是否启用拖拽排序 |
| `source` | `Record<string, unknown>[]` | 源列表数据 |
| `filterBy` | `string[]` | 过滤字段（优先于全字段匹配） |
| `sourceLabel` | `string` | 源列表标题 |
| `targetLabel` | `string` | 目标列表标题 |
| `itemLabel` | `string | ((item: Record<string, unknown>) => string)` | 项显示字段或自定义取值函数 |
| `onMove-to-target` | `((event: PickListMoveEvent<Record<string, unknown>>) => any) | undefined` | - |
| `onMove-to-source` | `((event: PickListMoveEvent<Record<string, unknown>>) => any) | undefined` | - |
| `onMove-all-to-target` | `((event: PickListMoveEvent<Record<string, unknown>>) => any) | undefined` | - |
| `onMove-all-to-source` | `((event: PickListMoveEvent<Record<string, unknown>>) => any) | undefined` | - |
