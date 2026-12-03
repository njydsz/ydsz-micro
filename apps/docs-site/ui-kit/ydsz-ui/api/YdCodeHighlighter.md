# YdCodeHighlighter

[\s\S]*?

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\code-highlighter\YdCodeHighlighter.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `code` | `string` | 是 | - | 代码内容 |
| `language` | `CodeLanguage \| undefined` | 否 | `"text"` | 语言，默认 'text' |
| `maxHeight` | `number \| undefined` | 否 | `0` | 最大高度（px），超出滚动；0 表示不限 |
| `showLineNumbers` | `boolean \| undefined` | 否 | `false` | 是否显示行号，默认 false |
| `theme` | `CodeTheme \| undefined` | 否 | `undefined` | 主题，默认跟随系统 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `language` | `CodeLanguage` | 语言，默认 'text' |
| `maxHeight` | `number` | 最大高度（px），超出滚动；0 表示不限 |
| `showLineNumbers` | `boolean` | 是否显示行号，默认 false |
| `theme` | `CodeTheme` | 主题，默认跟随系统 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `code` | `string` | 代码内容 |
