# YdAlertBanner

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\alert\YdAlertBanner.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `title` | `string \| undefined` | 否 | `""` | 标题 |
| `showIcon` | `boolean \| undefined` | 否 | `true` | 是否展示图标 |
| `closable` | `boolean \| undefined` | 否 | `false` | 是否可关闭 |
| `type` | `"info" \| "success" \| "warning" \| "error" \| undefined` | 否 | `"warning"` | 语义类型 |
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
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `type` | `"info" \| "success" \| "warning" \| "error"` | 语义类型 |
| `showIcon` | `boolean` | 是否展示图标 |
| `closable` | `boolean` | 是否可关闭 |
| `title` | `string` | 标题 |
| `onClose` | `(() => any) \| undefined` | - |
