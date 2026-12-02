# YdOrganizationChart

根节点

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\organization-chart\YdOrganizationChart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `root` | `OrgNode` | 是 | - | 根节点数据 |
| `horizontal` | `boolean | undefined` | 否 | `null as unknown as undefined` | 是否水平布局（默认垂直自上而下） |
| `collapsible` | `boolean | undefined` | 否 | `true` | 是否允许折叠（默认 true） |
| `selectionMode` | `"single" | "multiple" | null | undefined` | 否 | `null` | 选择模式：single / multiple / null（禁用选择） |
| `template` | `((node: OrgNode) => string | VNode<RendererNode, RendererElement, { [key: string]: any; }>) | undefined` | 否 | `undefined` | 自定义节点渲染模板。 |
| `showTypeBadge` | `boolean | undefined` | 否 | `true` | 是否显示节点的类型徽标 |
| `class` | `string | undefined` | 否 | - | 组件容器的额外类名 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `nodeSelect` | `[node: OrgNode]` | - |
| `nodeUnselect` | `[node: OrgNode]` | - |
| `nodeExpand` | `[node: OrgNode]` | - |
| `nodeCollapse` | `[node: OrgNode]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `collapsible` | `boolean` | 是否允许折叠（默认 true） |
| `horizontal` | `boolean` | 是否水平布局（默认垂直自上而下） |
| `template` | `(node: OrgNode) => string | VNode<RendererNode, RendererElement, { [key: string]: any; }>` | 自定义节点渲染模板。 |
| `selectionMode` | `"single" | "multiple" | null` | 选择模式：single / multiple / null（禁用选择） |
| `showTypeBadge` | `boolean` | 是否显示节点的类型徽标 |
| `class` | `string | undefined` | 组件容器的额外类名 |
| `root` | `OrgNode` | 根节点数据 |
| `onNodeSelect` | `((node: OrgNode) => any) | undefined` | - |
| `onNodeUnselect` | `((node: OrgNode) => any) | undefined` | - |
| `onNodeExpand` | `((node: OrgNode) => any) | undefined` | - |
| `onNodeCollapse` | `((node: OrgNode) => any) | undefined` | - |
