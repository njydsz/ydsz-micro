# diff-viewer

header

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\diff-viewer\diff-viewer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | - |
| `oldValue` | `string` | 是 | - | 旧文本 |
| `newValue` | `string` | 是 | - | 新文本 |
| `mode` | `DiffViewMode \| undefined` | 否 | `"unified"` | 对比模式：split（分栏） / unified（单栏） |
| `contextSize` | `number \| undefined` | 否 | `3` | 上下文行数 |
| `showLineNumbers` | `boolean \| undefined` | 否 | `true` | 是否显示行号 |
| `oldTitle` | `string \| undefined` | 否 | - | 旧文本标题（显示在 header） |
| `newTitle` | `string \| undefined` | 否 | - | 新文本标题 |
| `expandable` | `boolean \| undefined` | 否 | `false` | 每个 chunk 上方是否显示展开按钮 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `showLineNumbers` | `boolean` | 是否显示行号 |
| `mode` | `DiffViewMode` | 对比模式：split（分栏） / unified（单栏） |
| `contextSize` | `number` | 上下文行数 |
| `expandable` | `boolean` | 每个 chunk 上方是否显示展开按钮 |
| `class` | `string \| undefined` | - |
| `oldValue` | `string` | 旧文本 |
| `newValue` | `string` | 新文本 |
| `oldTitle` | `string \| undefined` | 旧文本标题（显示在 header） |
| `newTitle` | `string \| undefined` | 新文本标题 |
