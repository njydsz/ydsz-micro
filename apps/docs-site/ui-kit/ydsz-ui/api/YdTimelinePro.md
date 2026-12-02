# YdTimelinePro

时间轴 Pro——带 alternate / ghost 增强模式。 alternate 模式下，内容项自动在时间轴左右交替排列。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\timeline\YdTimelinePro.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `pending` | `string | undefined` | 否 | - | pending 节点文案 |
| `pendingDot` | `boolean | undefined` | 否 | `true` | 是否显示 pending 脉冲动画 |
| `reverse` | `boolean | undefined` | 否 | `false` | 是否反转排序 |
| `alternate` | `boolean | undefined` | 否 | `false` | 交替模式：内容项在时间轴两侧交替显示 |
| `ghost` | `boolean | undefined` | 否 | `false` | 幽灵模式：更轻量的视觉风格 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `any` | - |
| `pending` | `any` | - |
| `dot` | `any` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & __VLS_Slots` | - |
| `reverse` | `boolean` | 是否反转排序 |
| `ghost` | `boolean` | 幽灵模式：更轻量的视觉风格 |
| `pendingDot` | `boolean` | 是否显示 pending 脉冲动画 |
| `alternate` | `boolean` | 交替模式：内容项在时间轴两侧交替显示 |
| `class` | `any` | 自定义类名 |
| `pending` | `string | undefined` | pending 节点文案 |
