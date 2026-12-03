# YdCol

栅格列组件 —— 与 YdRow 配对使用。 API 对齐 Element Plus ElCol：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\layout\YdCol.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `span` | `number \| undefined` | 否 | `24` | 栅格占位格数（1-24），0 时隐藏 |
| `offset` | `number \| undefined` | 否 | `0` | 栅格左侧的间隔格数 |
| `push` | `number \| undefined` | 否 | `0` | 栅格向右移动的格数 |
| `pull` | `number \| undefined` | 否 | `0` | 栅格向左移动的格数 |
| `xs` | `number \| undefined` | 否 | - | 响应式 xs (<768px) 列数 |
| `sm` | `number \| undefined` | 否 | - | 响应式 sm (≥768px) 列数 |
| `md` | `number \| undefined` | 否 | - | 响应式 md (≥992px) 列数 |
| `lg` | `number \| undefined` | 否 | - | 响应式 lg (≥1200px) 列数 |
| `xl` | `number \| undefined` | 否 | - | 响应式 xl (≥1600px) 列数 |
| `xxl` | `number \| undefined` | 否 | - | 响应式 xxl (≥1920px) 列数 |
| `class` | `ClassValue` | 否 | - | 自定义 class |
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
| `push` | `number` | 栅格向右移动的格数 |
| `span` | `number` | 栅格占位格数（1-24），0 时隐藏 |
| `offset` | `number` | 栅格左侧的间隔格数 |
| `pull` | `number` | 栅格向左移动的格数 |
| `class` | `ClassValue` | 自定义 class |
| `sm` | `number \| undefined` | 响应式 sm (≥768px) 列数 |
| `xs` | `number \| undefined` | 响应式 xs (<768px) 列数 |
| `lg` | `number \| undefined` | 响应式 lg (≥1200px) 列数 |
| `xl` | `number \| undefined` | 响应式 xl (≥1600px) 列数 |
| `md` | `number \| undefined` | 响应式 md (≥992px) 列数 |
| `xxl` | `number \| undefined` | 响应式 xxl (≥1920px) 列数 |
