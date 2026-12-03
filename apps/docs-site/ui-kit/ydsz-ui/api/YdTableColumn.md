# YdTableColumn

无可见模板：列定义由父级 YdTable 收集后统一渲染

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\table\YdTableColumn.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `type` | `"expand" \| "selection" \| "index" \| undefined` | 否 | - | 列类型：index=序号列，selection=多选框，expand=展开行 |
| `prop` | `string \| undefined` | 否 | - | 对应行数据的字段名 |
| `label` | `string \| undefined` | 否 | - | 表头文本 |
| `width` | `string \| number \| undefined` | 否 | - | 列宽度（CSS 值，如 '120px' 或 '10%'） |
| `minWidth` | `string \| number \| undefined` | 否 | - | 最小宽度（当列可伸缩时使用） |
| `maxWidth` | `string \| number \| undefined` | 否 | - | 最大宽度（可拖拽拉宽场景使用） |
| `fixed` | `boolean \| "right" \| "left" \| undefined` | 否 | - | 固定列位置（left/right/true 等效 left） |
| `align` | `"right" \| "left" \| "center" \| undefined` | 否 | `"left"` | 单元格对齐方式，默认 'left' |
| `showOverflowTooltip` | `boolean \| undefined` | 否 | `false` | 内容超长时省略号+tooltip，默认 false |
| `formatter` | `((row: any, column: any, cellValue: unknown, index: number) => string) \| undefined` | 否 | - | 自定义格式化函数：(row, column, cellValue, index) → displayText |
| `isHidden` | `boolean \| undefined` | 否 | `false` | 是否隐藏该列 |
| `hideable` | `boolean \| undefined` | 否 | `true` | 是否允许用户通过列设置面板隐藏，默认 true |
| `draggable` | `boolean \| undefined` | 否 | `true` | 是否允许列拖拽排序，默认 true |
| `isSortable` | `boolean \| undefined` | 否 | `false` | 是否允许通过表头点击排序 |
| `sort` | `number \| undefined` | 否 | - | 排序顺序权重（用于持久化恢复） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `align` | `"right" \| "left" \| "center"` | 单元格对齐方式，默认 'left' |
| `isSortable` | `boolean` | 是否允许通过表头点击排序 |
| `draggable` | `boolean` | 是否允许列拖拽排序，默认 true |
| `showOverflowTooltip` | `boolean` | 内容超长时省略号+tooltip，默认 false |
| `isHidden` | `boolean` | 是否隐藏该列 |
| `hideable` | `boolean` | 是否允许用户通过列设置面板隐藏，默认 true |
| `type` | `"expand" \| "selection" \| "index" \| undefined` | 列类型：index=序号列，selection=多选框，expand=展开行 |
| `sort` | `number \| undefined` | 排序顺序权重（用于持久化恢复） |
| `label` | `string \| undefined` | 表头文本 |
| `fixed` | `boolean \| "right" \| "left" \| undefined` | 固定列位置（left/right/true 等效 left） |
| `width` | `string \| number \| undefined` | 列宽度（CSS 值，如 '120px' 或 '10%'） |
| `prop` | `string \| undefined` | 对应行数据的字段名 |
| `minWidth` | `string \| number \| undefined` | 最小宽度（当列可伸缩时使用） |
| `maxWidth` | `string \| number \| undefined` | 最大宽度（可拖拽拉宽场景使用） |
| `formatter` | `((row: any, column: any, cellValue: unknown, index: number) => string) \| undefined` | 自定义格式化函数：(row, column, cellValue, index) → displayText |
