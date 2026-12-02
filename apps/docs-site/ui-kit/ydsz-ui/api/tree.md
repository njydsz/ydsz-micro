# tree

树形选择组件：在扁平化后的节点列表上做渲染，支持单选/多选、复选框、搜索与展开动画。 先把树压平成一维数组再渲染，是为了用虚拟滚动和下标定位代替递归组件：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tree\tree.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `allowClear` | `boolean | undefined` | 否 | `false` | 单选时允许取消已有选项 |
| `autoCheckParent` | `boolean | undefined` | 否 | `true` | 非关联选择时，自动选中上级节点 |
| `bordered` | `boolean | undefined` | 否 | `false` | 显示边框 |
| `checkStrictly` | `boolean | undefined` | 否 | `false` | 取消父子关联选择 |
| `childrenField` | `string | undefined` | 否 | `"children"` | 子级字段名 |
| `defaultExpandedKeys` | `(string | number)[] | undefined` | 否 | `[]` | 默认展开的键 |
| `defaultExpandedLevel` | `number | undefined` | 否 | `0` | 默认展开的级别（优先级高于defaultExpandedKeys） |
| `defaultValue` | `Arrayable<string | number> | undefined` | 否 | - | 默认值 |
| `disabled` | `boolean | undefined` | 否 | `false` | 禁用 |
| `disabledField` | `string | undefined` | 否 | `"disabled"` | 禁用字段名 |
| `getNodeClass` | `((item: FlattenedItem<Recordable<any>>) => string) | undefined` | 否 | - | 自定义节点类名 |
| `iconField` | `string | undefined` | 否 | `"icon"` | 节点图标所在的字段名，需配合 `showIcon` 开启才会渲染 |
| `labelField` | `string | undefined` | 否 | `"label"` | label字段 |
| `multiple` | `boolean | undefined` | 否 | `false` | 是否多选 |
| `showIcon` | `boolean | undefined` | 否 | `true` | 显示由iconField指定的图标 |
| `showLine` | `boolean | undefined` | 否 | `false` | 显示层级连接线 |
| `transition` | `boolean | undefined` | 否 | `true` | 启用展开收缩动画 |
| `treeData` | `Recordable<any>[]` | 是 | - | 树数据 |
| `valueField` | `string | undefined` | 否 | `"value"` | 值字段 |
| `modelValue` | `Arrayable<string | number> | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: Arrayable<string | number> | undefined]` | - |
| `select` | `[value: FlattenedItem<Recordable<any>>]` | - |
| `expand` | `[value: FlattenedItem<Recordable<any>>]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `header` | `{}` | - |
| `node` | `{ _id: string; index: number; value: Recordable<any>; level: number; hasChildren: boolean; parentItem?: Recordable<any> | undefined; bind: { [key: string]: any; value: Recordable<...>; level: number; }; }` | - |
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { header?: ((props: {}) => any) | undefined; } & { node?: ((props: { _id: string; index: number; value: Recordable<any>; level: number; hasChildren: boolean; parentItem?: Recordable<...> | undefined; bind: { ...; }; }) => any) | undefined; } & { ...; }` | - |
| `disabled` | `boolean` | 禁用 |
| `multiple` | `boolean` | 是否多选 |
| `showIcon` | `boolean` | 显示由iconField指定的图标 |
| `allowClear` | `boolean` | 单选时允许取消已有选项 |
| `checkStrictly` | `boolean` | 取消父子关联选择 |
| `bordered` | `boolean` | 显示边框 |
| `transition` | `boolean` | 启用展开收缩动画 |
| `autoCheckParent` | `boolean` | 非关联选择时，自动选中上级节点 |
| `childrenField` | `string` | 子级字段名 |
| `defaultExpandedKeys` | `(string | number)[]` | 默认展开的键 |
| `defaultExpandedLevel` | `number` | 默认展开的级别（优先级高于defaultExpandedKeys） |
| `disabledField` | `string` | 禁用字段名 |
| `iconField` | `string` | 节点图标所在的字段名，需配合 `showIcon` 开启才会渲染 |
| `labelField` | `string` | label字段 |
| `showLine` | `boolean` | 显示层级连接线 |
| `valueField` | `string` | 值字段 |
| `modelValue` | `Arrayable<string | number> | undefined` | - |
| `defaultValue` | `Arrayable<string | number> | undefined` | 默认值 |
| `onUpdate:modelValue` | `((value: Arrayable<string | number> | undefined) => any) | undefined` | - |
| `onSelect` | `((value: FlattenedItem<Recordable<any>>) => any) | undefined` | - |
| `onExpand` | `((value: FlattenedItem<Recordable<any>>) => any) | undefined` | - |
| `getNodeClass` | `((item: FlattenedItem<Recordable<any>>) => string) | undefined` | 自定义节点类名 |
| `treeData` | `Recordable<any>[]` | 树数据 |
| `collapseAll` | `() => void` | - |
| `collapseNodes` | `(value: Arrayable<string | number>) => void` | - |
| `expandAll` | `() => void` | - |
| `expandNodes` | `(value: Arrayable<string | number>) => void` | - |
| `expandToLevel` | `(level: number) => void` | - |
| `getItemByValue` | `(value: string | number) => Recordable<any> | undefined` | - |
