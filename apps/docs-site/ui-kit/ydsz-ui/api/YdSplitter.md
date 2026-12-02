# YdSplitter

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\splitter\YdSplitter.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `defaultSizes` | `number[] | undefined` | 否 | `[50, 50]` | - |
| `direction` | `"vertical" | "horizontal" | undefined` | 否 | `"horizontal"` | 方向 |
| `lazy` | `boolean | undefined` | 否 | `false` | 是否缓存 |
| `sizes` | `number[] | undefined` | 否 | `undefined` | 面板尺寸 |
| `minSizes` | `number[] | undefined` | 否 | `[0, 0]` | 最小尺寸 |
| `maxSizes` | `number[] | undefined` | 否 | `[100, 100]` | 最大尺寸 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[sizes: number[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { [x: `panel-${number}`]: ((props: { index: number; }) => any) | undefined; }` | - |
| `direction` | `"vertical" | "horizontal"` | 方向 |
| `lazy` | `boolean` | 是否缓存 |
| `defaultSizes` | `number[]` | - |
| `sizes` | `number[]` | 面板尺寸 |
| `minSizes` | `number[]` | 最小尺寸 |
| `maxSizes` | `number[]` | 最大尺寸 |
| `class` | `any` | - |
| `onChange` | `((sizes: number[]) => any) | undefined` | - |
