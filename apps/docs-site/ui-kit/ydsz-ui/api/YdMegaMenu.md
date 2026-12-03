# YdMegaMenu

顶部导航

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\mega-menu\YdMegaMenu.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `MegaMenuItem[]` | 否 | `[]` | 菜单数据 |
| `orientation` | `"vertical" \| "horizontal" \| undefined` | 否 | `"horizontal"` | 排列方向 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `command` | `[item: MegaMenuSubItem]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `orientation` | `"vertical" \| "horizontal"` | 排列方向 |
| `items` | `MegaMenuItem[]` | 菜单数据 |
| `onCommand` | `((item: MegaMenuSubItem) => any) \| undefined` | - |
