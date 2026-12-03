# OrgTreeNode

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\org-chart\OrgTreeNode.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `collapsible` | `boolean \| undefined` | 否 | `false` | - |
| `horizontal` | `boolean \| undefined` | 否 | `false` | - |
| `hasChildren` | `boolean \| undefined` | 否 | `false` | - |
| `expanded` | `boolean \| undefined` | 否 | `true` | - |
| `connectorBorder` | `string \| undefined` | 否 | `"border-solid"` | - |
| `class` | `unknown` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |
| `node` | `OrgChartNode` | 是 | - | - |
| `nodeClasses` | `string` | 是 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `collapsible` | `boolean` | - |
| `horizontal` | `boolean` | - |
| `hasChildren` | `boolean` | - |
| `expanded` | `boolean` | - |
| `connectorBorder` | `string` | - |
| `node` | `OrgChartNode` | - |
| `nodeClasses` | `string` | - |
| `onToggle-expand` | `((...args: any[]) => any) \| undefined` | - |
| `onToggle-select` | `((...args: any[]) => any) \| undefined` | - |
