# YdFloatLabel

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\float-label\YdFloatLabel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `variant` | `"on" \| "in" \| "over" \| undefined` | 否 | `"on"` | 浮动模式：on=永远浮动 \| in=输入/聚焦时浮动 \| over=未输入时盖在输入框上 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `label` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; } & { label?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `variant` | `"on" \| "in" \| "over"` | 浮动模式：on=永远浮动 \| in=输入/聚焦时浮动 \| over=未输入时盖在输入框上 |
