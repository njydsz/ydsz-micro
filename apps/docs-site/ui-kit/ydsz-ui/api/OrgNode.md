# OrgNode

节点卡片

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\organization-chart\OrgNode.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `node` | `OrgNode` | 是 | - | 当前节点数据 |
| `depth` | `number \| undefined` | 否 | `0` | 当前层级深度（0 = 根） |
| `horizontal` | `boolean \| undefined` | 否 | `false` | 是否处于水平布局模式 |
| `collapsible` | `boolean \| undefined` | 否 | `true` | 是否允许折叠 |
| `selectable` | `boolean \| undefined` | 否 | `false` | 是否启用选择 |
| `isSelected` | `boolean \| undefined` | 否 | `false` | 是否处于选中状态 |
| `isExpanded` | `boolean \| undefined` | 否 | `true` | 是否已展开（仅分支节点） |
| `isLast` | `boolean \| undefined` | 否 | `false` | 是否为同级最后一个节点 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `toggleExpand` | `[id: string]` | - |
| `toggleSelect` | `[id: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `collapsible` | `boolean` | 是否允许折叠 |
| `horizontal` | `boolean` | 是否处于水平布局模式 |
| `selectable` | `boolean` | 是否启用选择 |
| `isExpanded` | `boolean` | 是否已展开（仅分支节点） |
| `isSelected` | `boolean` | 是否处于选中状态 |
| `depth` | `number` | 当前层级深度（0 = 根） |
| `isLast` | `boolean` | 是否为同级最后一个节点 |
| `node` | `OrgNode` | 当前节点数据 |
| `onToggleExpand` | `((id: string) => any) \| undefined` | - |
| `onToggleSelect` | `((id: string) => any) \| undefined` | - |
