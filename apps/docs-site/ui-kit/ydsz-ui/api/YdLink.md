# YdLink

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\link\YdLink.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `href` | `string \| undefined` | 否 | - | 跳转 href |
| `underline` | `boolean \| undefined` | 否 | `"hover"` | 是否显示下划线 |
| `target` | `"_blank" \| "_self" \| "_parent" \| "_top" \| undefined` | 否 | - | 链接目标 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `click` | `[event: MouseEvent]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `underline` | `boolean` | 是否显示下划线 |
| `class` | `any` | 自定义类名 |
| `target` | `"_blank" \| "_self" \| "_parent" \| "_top" \| undefined` | 链接目标 |
| `onClick` | `((event: MouseEvent) => any) \| undefined` | - |
| `href` | `string \| undefined` | 跳转 href |
