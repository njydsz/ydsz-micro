# YdSpineText

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\spine-text\YdSpineText.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `animationDuration` | `number | undefined` | 否 | `2` | - |
| `animationIterationCount` | `number | "infinite" | undefined` | 否 | `"infinite"` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `animationDuration` | `number | undefined` | - |
| `animationIterationCount` | `number | "infinite" | undefined` | - |
