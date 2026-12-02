# YdVTree

虚拟滚动模式：仅渲染可见节点

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tree\YdVTree.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `estimateSize` | `number | undefined` | 否 | `28` | 每项估算行高（px），默认 28 |
| `overscan` | `number | undefined` | 否 | `5` | 上下缓冲行数，默认 5 |
| `viewportHeight` | `number | undefined` | 否 | `300` | 滚动容器高度（px），默认 300 |
| `virtualEnabled` | `boolean | undefined` | 否 | `true` | 是否启用虚拟滚动，默认 true（节点数 >= 50 时生效） |
| `virtualThreshold` | `number | undefined` | 否 | `50` | 虚拟滚动启用阈值（节点数），默认 50 |
| `class` | `ClassType | undefined` | 否 | - | 自定义类名 |
| `disabled` | `boolean | undefined` | 否 | `false` | 禁用 |
| `multiple` | `boolean | undefined` | 否 | `false` | 是否多选 |
| `defaultValue` | `Arrayable<string | number> | undefined` | 否 | - | 默认值 |
| `showIcon` | `boolean | undefined` | 否 | `true` | 显示由iconField指定的图标 |
| `allowClear` | `boolean | undefined` | 否 | `false` | 单选时允许取消已有选项 |
| `checkStrictly` | `boolean | undefined` | 否 | `false` | 取消父子关联选择 |
| `bordered` | `boolean | undefined` | 否 | `false` | 显示边框 |
| `transition` | `boolean | undefined` | 否 | - | 启用展开收缩动画 |
| `autoCheckParent` | `boolean | undefined` | 否 | `true` | 非关联选择时，自动选中上级节点 |
| `childrenField` | `string | undefined` | 否 | `"children"` | 子级字段名 |
| `defaultExpandedKeys` | `(string | number)[] | undefined` | 否 | `[]` | 默认展开的键 |
| `defaultExpandedLevel` | `number | undefined` | 否 | `0` | 默认展开的级别（优先级高于defaultExpandedKeys） |
| `disabledField` | `string | undefined` | 否 | `"disabled"` | 禁用字段名 |
| `getNodeClass` | `((item: FlattenedItem<Recordable<any>>) => string) | undefined` | 否 | - | 自定义节点类名 |
| `iconField` | `string | undefined` | 否 | `"icon"` | 节点图标所在的字段名，需配合 `showIcon` 开启才会渲染 |
| `labelField` | `string | undefined` | 否 | `"label"` | label字段 |
| `showLine` | `boolean | undefined` | 否 | - | 显示层级连接线 |
| `treeData` | `Recordable<any>[]` | 是 | - | 树数据 |
| `valueField` | `string | undefined` | 否 | `"value"` | 值字段 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[value: FlattenedItem<Recordable<any>>]` | - |
| `expand` | `[value: FlattenedItem<Recordable<any>>]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `node` | `{ _id: string; index: number; value: Recordable<any>; level: number; hasChildren: boolean; parentItem?: Recordable<any> | undefined; bind: { [key: string]: any; value: Recordable<...>; level: number; }; }` | - |
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { node?: ((props: { _id: string; index: number; value: Recordable<any>; level: number; hasChildren: boolean; parentItem?: Recordable<...> | undefined; bind: { ...; }; }) => any) | undefined; } & { ...; }` | - |
| `disabled` | `boolean` | 禁用 |
| `multiple` | `boolean` | 是否多选 |
| `showIcon` | `boolean` | 显示由iconField指定的图标 |
| `allowClear` | `boolean` | 单选时允许取消已有选项 |
| `checkStrictly` | `boolean` | 取消父子关联选择 |
| `overscan` | `number` | 上下缓冲行数，默认 5 |
| `virtualThreshold` | `number` | 虚拟滚动启用阈值（节点数），默认 50 |
| `bordered` | `boolean` | 显示边框 |
| `viewportHeight` | `number` | 滚动容器高度（px），默认 300 |
| `autoCheckParent` | `boolean` | 非关联选择时，自动选中上级节点 |
| `childrenField` | `string` | 子级字段名 |
| `defaultExpandedKeys` | `(string | number)[]` | 默认展开的键 |
| `defaultExpandedLevel` | `number` | 默认展开的级别（优先级高于defaultExpandedKeys） |
| `disabledField` | `string` | 禁用字段名 |
| `iconField` | `string` | 节点图标所在的字段名，需配合 `showIcon` 开启才会渲染 |
| `labelField` | `string` | label字段 |
| `valueField` | `string` | 值字段 |
| `estimateSize` | `number` | 每项估算行高（px），默认 28 |
| `virtualEnabled` | `boolean` | 是否启用虚拟滚动，默认 true（节点数 >= 50 时生效） |
| `class` | `ClassType | undefined` | 自定义类名 |
| `defaultValue` | `Arrayable<string | number> | undefined` | 默认值 |
| `onSelect` | `((value: FlattenedItem<Recordable<any>>) => any) | undefined` | - |
| `onExpand` | `((value: FlattenedItem<Recordable<any>>) => any) | undefined` | - |
| `transition` | `boolean | undefined` | 启用展开收缩动画 |
| `getNodeClass` | `((item: FlattenedItem<Recordable<any>>) => string) | undefined` | 自定义节点类名 |
| `showLine` | `boolean | undefined` | 显示层级连接线 |
| `treeData` | `Recordable<any>[]` | 树数据 |
| `expandAll` | `() => void` | - |
| `collapseAll` | `() => void` | - |
