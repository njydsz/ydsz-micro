# YdColumnChooser

YdColumnChooser —— 表格列显隐配置面板。 <p>以 Popover 形式展示全部可隐藏列的 checkbox 列表，提供：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\data-table\YdColumnChooser.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `columns` | `{ key: string; label: string; hideable?: boolean | undefined; }[]` | 是 | - | 完整列定义（label 用于展示，key 用于映射） |
| `visibility` | `Record<string, boolean> | undefined` | 否 | - | 受控可见性 map（可选） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[visibleKeys: string[]]` | - |
| `reset` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `onChange` | `((visibleKeys: string[]) => any) | undefined` | - |
| `onReset` | `(() => any) | undefined` | - |
| `columns` | `{ key: string; label: string; hideable?: boolean | undefined; }[]` | 完整列定义（label 用于展示，key 用于映射） |
| `visibility` | `Record<string, boolean> | undefined` | 受控可见性 map（可选） |
| `states` | `ColumnVisibilityState[]` | 全部列状态列表（含 label/visible/hideable） |
| `visibleKeys` | `string[]` | 当前可见列 keys |
| `allVisible` | `boolean` | 是否所有 hideable 列都可见 |
| `someVisible` | `boolean` | 是否部分 hideable 列可见（不全满也不全空） |
| `toggle` | `(key: string) => void` | 切换单列 visibility |
| `setVisible` | `(key: string, visible: boolean) => void` | 设置指定列可见性 |
| `showAll` | `() => void` | 全选（将所有 hideable 列设为可见） |
| `hideAll` | `() => void` | 全不选（将所有 hideable 列设为隐藏） |
| `reset` | `() => void` | 重置为初始状态（全部可见） |
| `apply` | `(visibility: Record<string, boolean>) => void` | 应用新的可见性 map（批量） |
