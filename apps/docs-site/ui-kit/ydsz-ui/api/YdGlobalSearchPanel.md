# YdGlobalSearchPanel

搜索输入

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\search\YdGlobalSearchPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `modal` | `boolean \| undefined` | 否 | `false` | 是否显示模态框（false 时为 inline panel） |
| `placeholder` | `string \| undefined` | 否 | `undefined` | 占位文案 |
| `autofocus` | `boolean \| undefined` | 否 | `false` | 自动聚焦 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[]` | - |
| `select` | `[hit: SearchHit]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `modal` | `boolean` | 是否显示模态框（false 时为 inline panel） |
| `placeholder` | `string` | 占位文案 |
| `autofocus` | `boolean` | 自动聚焦 |
| `onClose` | `(() => any) \| undefined` | - |
| `onSelect` | `((hit: SearchHit) => any) \| undefined` | - |
| `open` | `() => void` | - |
| `close` | `() => void` | - |
