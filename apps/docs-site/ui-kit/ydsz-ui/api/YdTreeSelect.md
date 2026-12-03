# YdTreeSelect

多选：标签 + 折叠计数

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tree-select\YdTreeSelect.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `options` | `TreeSelectNode[] \| undefined` | 否 | `[]` | 树形数据源 |
| `placeholder` | `string \| undefined` | 否 | `undefined` | 占位文本，缺省取词典 select.placeholder |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `multiple` | `boolean \| undefined` | 否 | `false` | 是否多选 |
| `showSearch` | `boolean \| undefined` | 否 | `false` | 是否显示搜索框 |
| `treeCheckable` | `boolean \| undefined` | 否 | `false` | 是否以复选框方式多选（等价于 multiple，保留旧 API） |
| `checkStrategy` | `TreeCheckStrategy \| undefined` | 否 | `undefined` | 父子勾选关联策略 - 'all'（显式传入）：父子完全关联； - 'parent'：只提交父节点值； - 'children'：只提交叶子节点值； - undefined（默认）：扁平点选，无父子级联（向后兼容旧行为）。 |
| `defaultExpandLevel` | `number \| undefined` | 否 | `Number.POSITIVE_INFINITY` | 打开时默认展开的层级数，Infinity 表示全部展开 |
| `maxTagCount` | `number \| undefined` | 否 | `undefined` | 多选触发区内最多展示的标签数，超出折叠为 +N |
| `allowClear` | `boolean \| undefined` | 否 | `false` | 是否允许清除 |
| `virtualHeight` | `number \| undefined` | 否 | `256` | 面板可视区高度（像素），虚拟滚动据此切片 |
| `itemHeight` | `number \| undefined` | 否 | `32` | 单行高度（像素） |
| `class` | `string \| undefined` | 否 | `""` | 触发器类名 |
| `modelValue` | `TreeSelectModelValue` | 否 | `undefined` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: TreeSelectModelValue]` | - |
| `change` | `[value: TreeSelectModelValue]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 触发器类名 |
| `disabled` | `boolean` | 是否禁用 |
| `multiple` | `boolean` | 是否多选 |
| `showSearch` | `boolean` | 是否显示搜索框 |
| `placeholder` | `string` | 占位文本，缺省取词典 select.placeholder |
| `options` | `TreeSelectNode[]` | 树形数据源 |
| `allowClear` | `boolean` | 是否允许清除 |
| `maxTagCount` | `number` | 多选触发区内最多展示的标签数，超出折叠为 +N |
| `itemHeight` | `number` | 单行高度（像素） |
| `virtualHeight` | `number` | 面板可视区高度（像素），虚拟滚动据此切片 |
| `treeCheckable` | `boolean` | 是否以复选框方式多选（等价于 multiple，保留旧 API） |
| `checkStrategy` | `TreeCheckStrategy` | 父子勾选关联策略 - 'all'（显式传入）：父子完全关联； - 'parent'：只提交父节点值； - 'children'：只提交叶子节点值； - undefined（默认）：扁平点选，无父子级联（向后兼容旧行为）。 |
| `defaultExpandLevel` | `number` | 打开时默认展开的层级数，Infinity 表示全部展开 |
| `modelValue` | `TreeSelectModelValue` | - |
| `onUpdate:modelValue` | `((value: TreeSelectModelValue) => any) \| undefined` | - |
| `onChange` | `((value: TreeSelectModelValue) => any) \| undefined` | - |
| `focus` | `() => void \| undefined` | 聚焦触发器 |
| `clear` | `() => void` | 清空选择 |
