# YdCountTag

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\count-tag\YdCountTag.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `color` | `string \| undefined` | 否 | - | - |
| `count` | `number \| undefined` | 否 | `0` | - |
| `dot` | `boolean \| undefined` | 否 | `false` | - |
| `showZero` | `boolean \| undefined` | 否 | `false` | 是否仅在有值时显示 |
| `overflowCount` | `number \| undefined` | 否 | `99` | - |
| `status` | `"default" \| "success" \| "warning" \| "error" \| "processing" \| undefined` | 否 | `"default"` | - |
| `text` | `string \| undefined` | 否 | `""` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `dot` | `boolean` | - |
| `count` | `number` | - |
| `text` | `string` | - |
| `showZero` | `boolean` | 是否仅在有值时显示 |
| `overflowCount` | `number` | - |
| `status` | `"default" \| "success" \| "warning" \| "error" \| "processing"` | - |
| `class` | `any` | - |
| `color` | `string \| undefined` | - |
