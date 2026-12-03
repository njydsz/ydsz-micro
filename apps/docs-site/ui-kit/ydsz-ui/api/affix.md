# affix

占位：固定后保持高度撑开

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\affix\affix.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `position` | `"top" \| "bottom" \| undefined` | 否 | `"top"` | 固定方向：top \| bottom，默认 top |
| `offset` | `number \| undefined` | 否 | `0` | 距离视图顶部/底部的偏移量，默认 0 |
| `target` | `string \| undefined` | 否 | `undefined` | 监听滚动的目标元素，默认 window |
| `zIndex` | `number \| undefined` | 否 | `100` | z-index 层级 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[isFixed: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `position` | `"top" \| "bottom"` | 固定方向：top \| bottom，默认 top |
| `offset` | `number` | 距离视图顶部/底部的偏移量，默认 0 |
| `target` | `string` | 监听滚动的目标元素，默认 window |
| `zIndex` | `number` | z-index 层级 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onChange` | `((isFixed: boolean) => any) \| undefined` | - |
