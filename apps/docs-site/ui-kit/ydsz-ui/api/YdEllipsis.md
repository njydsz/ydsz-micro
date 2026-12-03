# YdEllipsis

eslint-disable

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\typography\YdEllipsis.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `content` | `string` | 是 | - | 要显示的文本内容 |
| `lines` | `number \| undefined` | 否 | `1` | 最大行数，1 = 单行省略（默认 1） |
| `width` | `string \| number \| undefined` | 否 | `undefined` | 容器宽度（不传则自动 fill parent） |
| `tooltip` | `boolean \| undefined` | 否 | `true` | 是否显示 Tooltip（默认 true） |
| `placement` | `EllipsisPlacement \| undefined` | 否 | `"top"` | Tooltip 位置 |
| `copyable` | `boolean \| undefined` | 否 | `false` | 是否带复制按钮 |
| `class` | `any` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `copy` | `[text: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `tooltip` | `boolean` | 是否显示 Tooltip（默认 true） |
| `width` | `string \| number` | 容器宽度（不传则自动 fill parent） |
| `lines` | `number` | 最大行数，1 = 单行省略（默认 1） |
| `placement` | `EllipsisPlacement` | Tooltip 位置 |
| `copyable` | `boolean` | 是否带复制按钮 |
| `class` | `any` | 自定义类名 |
| `onCopy` | `((text: string) => any) \| undefined` | - |
| `content` | `string` | 要显示的文本内容 |
