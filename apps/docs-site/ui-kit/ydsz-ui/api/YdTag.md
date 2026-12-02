# YdTag

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tag\YdTag.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `closable` | `boolean | undefined` | 否 | `false` | 是否可关闭（仅显示关闭图标，状态由父组件管理） |
| `size` | `any` | 否 | `"md"` | 尺寸 |
| `variant` | `any` | 否 | `"default"` | 语义变体 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `default` | `{}` | - |
| `close` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; } & { close?: ((props: {}) => any) | undefined; }` | - |
| `size` | `any` | 尺寸 |
| `closable` | `boolean` | 是否可关闭（仅显示关闭图标，状态由父组件管理） |
| `variant` | `any` | 语义变体 |
| `class` | `any` | 自定义类名 |
| `onClose` | `(() => any) | undefined` | - |
