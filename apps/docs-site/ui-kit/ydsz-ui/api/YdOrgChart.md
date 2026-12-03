# YdOrgChart

节点图标只接受 safeIconHtml 白名单内的单根 svg/i/span/em 标记， 事件属性与危险协议已在守卫中拒绝，故下方 v-html 注入面由白名单收敛

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\org-chart\YdOrgChart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `OrgChartNode[]` | 是 | - | - |
| `class` | `any` | 否 | `undefined` | - |
| `collapsible` | `boolean \| undefined` | 否 | `false` | 是否可折叠 |
| `selectionMode` | `"single" \| "multiple" \| undefined` | 否 | `undefined` | 选择模式 |
| `selection` | `OrgChartNode \| OrgChartNode[] \| null \| undefined` | 否 | `null` | 当前选中节点 |
| `horizontal` | `boolean \| undefined` | 否 | `false` | 横向树（默认 false 纵向） |
| `connectorStyle` | `"dashed" \| "solid" \| "dotted" \| undefined` | 否 | `"solid"` | 连接线样式 |
| `filter` | `boolean \| undefined` | 否 | `false` | 过滤 |
| `filterBy` | `string \| undefined` | 否 | `"label"` | 过滤字段 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:selection` | `[node: OrgChartNode \| OrgChartNode[] \| null]` | - |
| `node-select` | `[node: OrgChartNode]` | - |
| `node-unselect` | `[node: OrgChartNode]` | - |
| `node-expand` | `[node: OrgChartNode]` | - |
| `node-collapse` | `[node: OrgChartNode]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { [x: string]: ((props: { node: OrgChartNode; }) => any) \| undefined; [x: number]: ((props: { node: OrgChartNode; }) => any) \| undefined; } & { ...; } & { ...; } & { ...; }` | - |
| `class` | `any` | - |
| `filter` | `boolean` | 过滤 |
| `collapsible` | `boolean` | 是否可折叠 |
| `horizontal` | `boolean` | 横向树（默认 false 纵向） |
| `selection` | `OrgChartNode \| OrgChartNode[] \| null` | 当前选中节点 |
| `selectionMode` | `"single" \| "multiple"` | 选择模式 |
| `connectorStyle` | `"dashed" \| "solid" \| "dotted"` | 连接线样式 |
| `filterBy` | `string` | 过滤字段 |
| `value` | `OrgChartNode[]` | - |
| `onUpdate:selection` | `((node: OrgChartNode \| OrgChartNode[] \| null) => any) \| undefined` | - |
| `onNode-select` | `((node: OrgChartNode) => any) \| undefined` | - |
| `onNode-unselect` | `((node: OrgChartNode) => any) \| undefined` | - |
| `onNode-expand` | `((node: OrgChartNode) => any) \| undefined` | - |
| `onNode-collapse` | `((node: OrgChartNode) => any) \| undefined` | - |
| `isExpanded` | `(node: OrgChartNode) => boolean` | - |
| `isSelected` | `(node: OrgChartNode) => boolean` | - |
| `toggleExpand` | `(node: OrgChartNode) => void` | - |
| `toggleSelect` | `(node: OrgChartNode) => void` | - |
