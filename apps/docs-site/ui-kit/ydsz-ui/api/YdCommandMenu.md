# YdCommandMenu

搜索框

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\command-menu\YdCommandMenu.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `CommandItem[]` | 否 | `[]` | 命令列表（支持嵌套） |
| `placeholder` | `string \| undefined` | 否 | `"Type a command..."` | 搜索框占位符 |
| `emptyText` | `string \| undefined` | 否 | `"No results found."` | 无匹配结果时显示文本 |
| `open` | `boolean \| undefined` | 否 | `false` | 命令面板显隐（受控） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |
| `select` | `[item: CommandItem]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `open` | `boolean` | 命令面板显隐（受控） |
| `items` | `CommandItem[]` | 命令列表（支持嵌套） |
| `placeholder` | `string` | 搜索框占位符 |
| `emptyText` | `string` | 无匹配结果时显示文本 |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
| `onSelect` | `((item: CommandItem) => any) \| undefined` | - |
