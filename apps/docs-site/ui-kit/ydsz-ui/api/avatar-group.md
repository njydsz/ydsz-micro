# avatar-group

可见头像

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\avatar-group\avatar-group.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `AvatarItem[]` | 是 | - | 头像数据列表 |
| `maxCount` | `number \| undefined` | 否 | `undefined` | 最大显示数，超出部分以 +N 折叠并以 Popover 展示 |
| `maxPopoverTrigger` | `"hover" \| "click" \| undefined` | 否 | `"hover"` | Popover 触发方式（默认 hover） |
| `size` | `"sm" \| "lg" \| "md" \| undefined` | 否 | `"md"` | 头像尺寸 |
| `overlap` | `boolean \| undefined` | 否 | `true` | 是否重叠排列（默认 true） |
| `class` | `any` | 否 | `undefined` | 自定义 CSS class |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `overflowClick` | `[count: number]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | 自定义 CSS class |
| `size` | `"sm" \| "lg" \| "md"` | 头像尺寸 |
| `maxCount` | `number` | 最大显示数，超出部分以 +N 折叠并以 Popover 展示 |
| `maxPopoverTrigger` | `"hover" \| "click"` | Popover 触发方式（默认 hover） |
| `overlap` | `boolean` | 是否重叠排列（默认 true） |
| `items` | `AvatarItem[]` | 头像数据列表 |
| `onOverflowClick` | `((count: number) => any) \| undefined` | - |
