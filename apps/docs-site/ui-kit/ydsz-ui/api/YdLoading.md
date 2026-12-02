# YdLoading

面板级加载遮罩：绝对定位铺满父容器，用于卡片、表格等局部区域，并支持在转圈下方显示文案。 minLoadingTime 是本组件的关键设计 —— 请求过快时遮罩一闪而过反而造成视觉抖动，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\spinner\YdLoading.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | - |
| `minLoadingTime` | `number | undefined` | 否 | `50` | - |
| `spinning` | `boolean | undefined` | 否 | - | - |
| `text` | `string | undefined` | 否 | `""` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `text` | `string` | - |
| `minLoadingTime` | `number` | - |
| `class` | `string | undefined` | - |
| `spinning` | `boolean | undefined` | - |
