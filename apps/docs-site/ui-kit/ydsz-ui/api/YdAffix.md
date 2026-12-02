# YdAffix

占位元素

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\affix\YdAffix.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `offsetBottom` | `number | undefined` | 否 | `undefined` | 底部吸附偏移量（px） |
| `offsetTop` | `number | undefined` | 否 | `0` | 顶部吸附偏移量（px） |
| `target` | `(() => HTMLElement | null) | undefined` | 否 | `undefined` | 目标滚动容器 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[affixed: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `target` | `() => HTMLElement | null` | 目标滚动容器 |
| `offsetBottom` | `number` | 底部吸附偏移量（px） |
| `offsetTop` | `number` | 顶部吸附偏移量（px） |
| `class` | `any` | 自定义类名 |
| `onChange` | `((affixed: boolean) => any) | undefined` | - |
