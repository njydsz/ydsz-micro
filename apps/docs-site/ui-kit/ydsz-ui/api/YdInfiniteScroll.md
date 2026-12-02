# YdInfiniteScroll

内容区

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\infinite-scroll\YdInfiniteScroll.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `finished` | `boolean | undefined` | 否 | `false` | 是否已加载完毕（不再触发 load-more） |
| `loading` | `boolean | undefined` | 否 | `false` | 是否正在加载（防重复触发） |
| `threshold` | `number | undefined` | 否 | `100` | 触发阈值（px），默认 100 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `load-more` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `loading` | `{}` | - |
| `finished` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; } & { loading?: ((props: {}) => any) | undefined; } & { finished?: ((props: {}) => any) | undefined; }` | - |
| `loading` | `boolean` | 是否正在加载（防重复触发） |
| `finished` | `boolean` | 是否已加载完毕（不再触发 load-more） |
| `threshold` | `number` | 触发阈值（px），默认 100 |
| `class` | `string | undefined` | 自定义 CSS class |
| `onLoad-more` | `(() => any) | undefined` | - |
