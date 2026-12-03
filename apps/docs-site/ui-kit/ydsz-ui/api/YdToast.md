# YdToast

Toast 单条通知组件：渲染一条带图标、标题、内容的轻量通知卡片。 支持：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\toast\YdToast.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `severity` | `ToastSeverity \| undefined` | 否 | `"info"` | 严重级别 |
| `summary` | `string \| undefined` | 否 | `undefined` | 标题 |
| `detail` | `string \| undefined` | 否 | `undefined` | 内容详情 |
| `icon` | `Component \| undefined` | 否 | `undefined` | 自定义图标组件（覆盖默认图标） |
| `life` | `number \| undefined` | 否 | `4500` | 持续时长（毫秒），0 表示常驻 |
| `closable` | `boolean \| undefined` | 否 | `true` | 是否可关闭 |
| `animate` | `boolean \| undefined` | 否 | `true` | 是否进入动画 |
| `pt` | `PtOptions \| undefined` | 否 | `undefined` | Pass-Through 配置 |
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

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{ severity: ToastSeverity; }` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { icon?: ((props: { severity: ToastSeverity; }) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `closable` | `boolean` | 是否可关闭 |
| `icon` | `Component` | 自定义图标组件（覆盖默认图标） |
| `summary` | `string` | 标题 |
| `pt` | `PtOptions` | Pass-Through 配置 |
| `severity` | `ToastSeverity` | 严重级别 |
| `detail` | `string` | 内容详情 |
| `life` | `number` | 持续时长（毫秒），0 表示常驻 |
| `animate` | `boolean` | 是否进入动画 |
| `onClose` | `(() => any) \| undefined` | - |
