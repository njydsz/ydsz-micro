# YdTimelineItem

左侧：圆点 + 连接线

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\timeline\YdTimelineItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `color` | `"default" \| "success" \| "warning" \| "primary" \| "destructive" \| "foreground" \| undefined` | 否 | `"default"` | 圆点颜色 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `label` | `string \| undefined` | 否 | - | 节点标签（时间/标题） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `dot` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { dot?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `color` | `"default" \| "success" \| "warning" \| "primary" \| "destructive" \| "foreground"` | 圆点颜色 |
| `class` | `any` | 自定义类名 |
| `label` | `string \| undefined` | 节点标签（时间/标题） |
