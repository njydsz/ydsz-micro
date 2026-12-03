# YdFloatButton

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\float-button\YdFloatButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `badge` | `number \| undefined` | 否 | - | badge 数字 |
| `description` | `string \| undefined` | 否 | - | tooltip 文案 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `icon` | `any` | 否 | `ArrowUp` | 图标组件 |
| `shape` | `"circle" \| "square" \| undefined` | 否 | `"circle"` | 形状 |
| `visible` | `boolean \| undefined` | 否 | `true` | 是否可见 |
| `type` | `"default" \| "primary" \| undefined` | 否 | `"default"` | 类型 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `click` | `[event: MouseEvent]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { icon?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `type` | `"default" \| "primary"` | 类型 |
| `shape` | `"circle" \| "square"` | 形状 |
| `icon` | `any` | 图标组件 |
| `visible` | `boolean` | 是否可见 |
| `class` | `any` | 自定义类名 |
| `onClick` | `((event: MouseEvent) => any) \| undefined` | - |
| `description` | `string \| undefined` | tooltip 文案 |
| `badge` | `number \| undefined` | badge 数字 |
