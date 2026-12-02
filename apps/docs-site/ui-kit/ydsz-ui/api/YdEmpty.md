# YdEmpty

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\empty\YdEmpty.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `description` | `string | undefined` | 否 | `undefined` | 描述文案 |
| `showIcon` | `boolean | undefined` | 否 | `true` | 是否显示默认图标 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `image` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { image?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `showIcon` | `boolean` | 是否显示默认图标 |
| `description` | `string` | 描述文案 |
| `class` | `any` | 自定义类名 |
