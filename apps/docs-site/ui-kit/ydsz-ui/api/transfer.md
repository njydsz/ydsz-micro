# transfer

左侧面板

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\transfer\transfer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `dataSource` | `TransferItem[]` | 是 | - | 数据源 |
| `targetKeys` | `(string \| number)[]` | 是 | - | 已选中的键列表 |
| `isDisabled` | `boolean \| undefined` | 否 | - | 是否禁用 |
| `filterable` | `boolean \| undefined` | 否 | `true` | 是否可搜索 |
| `filterPlaceholder` | `string \| undefined` | 否 | `"\u8BF7\u8F93\u5165\u641C\u7D22\u5185\u5BB9"` | 搜索占位符 |
| `titles` | `[string, string] \| undefined` | 否 | `["\u6E90\u5217\u8868", "\u76EE\u6807\u5217\u8868"]` | 左侧面板标题 |
| `notFoundContent` | `string \| undefined` | 否 | `"\u5217\u8868\u4E3A\u7A7A"` | 空数据提示文案 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[targetKeys: (string \| number)[], direction: "right" \| "left", moveKeys: (string \| number)[]]` | - |
| `update:targetKeys` | `[keys: (string \| number)[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `filterable` | `boolean` | 是否可搜索 |
| `filterPlaceholder` | `string` | 搜索占位符 |
| `titles` | `[string, string]` | 左侧面板标题 |
| `notFoundContent` | `string` | 空数据提示文案 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onChange` | `((targetKeys: (string \| number)[], direction: "right" \| "left", moveKeys: (string \| number)[]) => any) \| undefined` | - |
| `isDisabled` | `boolean \| undefined` | 是否禁用 |
| `dataSource` | `TransferItem[]` | 数据源 |
| `targetKeys` | `(string \| number)[]` | 已选中的键列表 |
| `onUpdate:targetKeys` | `((keys: (string \| number)[]) => any) \| undefined` | - |
