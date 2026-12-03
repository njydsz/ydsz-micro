# space

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\space\space.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `size` | `SpaceSize \| undefined` | 否 | `8` | 间距大小（默认 8px；支持 [水平, 垂直] 二维数组） |
| `direction` | `"vertical" \| "horizontal" \| undefined` | 否 | `"horizontal"` | 排列方向（默认 horizontal） |
| `align` | `"start" \| "end" \| "center" \| "baseline" \| "stretch" \| undefined` | 否 | - | 交叉轴对齐方式（默认 undefined，继承 flex 默认值 stretch） |
| `wrap` | `boolean \| undefined` | 否 | `false` | 是否自动换行（默认 false） |
| `fill` | `boolean \| undefined` | 否 | `false` | 子元素等宽填满容器（默认 false） |
| `class` | `any` | 否 | - | 自定义 CSS class |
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
| `fill` | `boolean` | 子元素等宽填满容器（默认 false） |
| `size` | `SpaceSize` | 间距大小（默认 8px；支持 [水平, 垂直] 二维数组） |
| `direction` | `"vertical" \| "horizontal"` | 排列方向（默认 horizontal） |
| `wrap` | `boolean` | 是否自动换行（默认 false） |
| `class` | `any` | 自定义 CSS class |
| `align` | `"start" \| "end" \| "center" \| "baseline" \| "stretch" \| undefined` | 交叉轴对齐方式（默认 undefined，继承 flex 默认值 stretch） |
