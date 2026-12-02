# YdCard

卡片容器：提供统一的圆角、边框、阴影与背景。 纯展示容器，不包装 radix 组件；hoverable 开启时叠加悬停反馈，用于可点击的卡片。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\card\YdCard.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue | undefined` | 否 | - | - |
| `hoverable` | `boolean | undefined` | 否 | - | - |
| `shadow` | `"hover" | "never" | "always" | undefined` | 否 | - | 阴影变体：never / always / hover（默认 always） |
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
| `class` | `ClassValue | undefined` | - |
| `shadow` | `"hover" | "never" | "always" | undefined` | 阴影变体：never / always / hover（默认 always） |
| `hoverable` | `boolean | undefined` | - |
