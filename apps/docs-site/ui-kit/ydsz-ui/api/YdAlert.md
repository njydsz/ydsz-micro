# YdAlert

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\alert\YdAlert.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `showIcon` | `boolean \| undefined` | 否 | `true` | 是否显示图标 |
| `closable` | `boolean \| undefined` | 否 | `false` | 是否可关闭 |
| `title` | `string \| undefined` | 否 | - | 标题 |
| `type` | `"info" \| "success" \| "warning" \| "error" \| undefined` | 否 | `"info"` | 关闭回调 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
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
| `type` | `"info" \| "success" \| "warning" \| "error"` | 关闭回调 |
| `showIcon` | `boolean` | 是否显示图标 |
| `closable` | `boolean` | 是否可关闭 |
| `class` | `any` | 自定义类名 |
| `title` | `string \| undefined` | 标题 |
| `onClose` | `(() => any) \| undefined` | - |
