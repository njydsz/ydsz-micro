# YdHelpTooltip

「帮助说明」场景的固化用法：默认渲染一个 CircleHelp 问号图标作为触发器， 外部可通过 trigger 插槽替换为任意元素。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tooltip\YdHelpTooltip.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `triggerClass` | `string | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `trigger` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { trigger?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `triggerClass` | `string | undefined` | - |
