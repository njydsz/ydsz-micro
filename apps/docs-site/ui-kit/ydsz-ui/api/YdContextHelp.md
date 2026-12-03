# YdContextHelp

横条风格

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\context-help\YdContextHelp.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `dismissible` | `boolean \| undefined` | 否 | `false` | 是否可被用户关闭（显示 ✕ 按钮） |
| `helpText` | `string` | 是 | - | 帮助正文（tooltip 或展开层内展示的帮助文案） |
| `storageKey` | `string \| undefined` | 否 | `""` | dismiss 时 localStorage 的 key，默认自动基于 helpText 计算 |
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `variant` | `"bar" \| "inline" \| undefined` | 否 | `"bar"` | 展示风格：'bar' 横条 / 'inline' 行内气泡 |
| `summary` | `string` | 是 | - | 简要帮助说明（常驻显示一行） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `dismiss` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `variant` | `"bar" \| "inline"` | 展示风格：'bar' 横条 / 'inline' 行内气泡 |
| `dismissible` | `boolean` | 是否可被用户关闭（显示 ✕ 按钮） |
| `storageKey` | `string` | dismiss 时 localStorage 的 key，默认自动基于 helpText 计算 |
| `class` | `string \| undefined` | 自定义类名 |
| `helpText` | `string` | 帮助正文（tooltip 或展开层内展示的帮助文案） |
| `summary` | `string` | 简要帮助说明（常驻显示一行） |
| `onDismiss` | `(() => any) \| undefined` | - |
