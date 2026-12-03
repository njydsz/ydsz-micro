# YdMessage

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\message\YdMessage.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `closable` | `boolean \| undefined` | 否 | `true` | - |
| `description` | `string \| undefined` | 否 | - | - |
| `duration` | `number \| undefined` | 否 | `3000` | - |
| `icon` | `any` | 否 | - | - |
| `message` | `string \| undefined` | 否 | - | - |
| `showIcon` | `boolean \| undefined` | 否 | `true` | - |
| `type` | `"info" \| "success" \| "warning" \| "error" \| "loading" \| undefined` | 否 | `"info"` | - |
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
| `type` | `"info" \| "success" \| "warning" \| "error" \| "loading"` | - |
| `showIcon` | `boolean` | - |
| `closable` | `boolean` | - |
| `duration` | `number` | - |
| `class` | `any` | - |
| `onClose` | `(() => any) \| undefined` | - |
| `icon` | `any` | - |
| `message` | `string \| undefined` | - |
| `description` | `string \| undefined` | - |
