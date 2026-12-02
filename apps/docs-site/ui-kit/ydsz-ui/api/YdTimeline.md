# YdTimeline

pending 占位

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\timeline\YdTimeline.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `pending` | `string | undefined` | 否 | - | pending 节点文案 |
| `pendingDot` | `boolean | undefined` | 否 | `true` | 是否显示 pending 脉冲动画 |
| `reverse` | `boolean | undefined` | 否 | `false` | 是否反转排序 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `reverse` | `boolean` | 是否反转排序 |
| `pendingDot` | `boolean` | 是否显示 pending 脉冲动画 |
| `class` | `any` | 自定义类名 |
| `pending` | `string | undefined` | pending 节点文案 |
