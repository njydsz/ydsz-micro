# YdAvatarGroup

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\avatar-group\YdAvatarGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| string[] \| undefined` | 否 | - | - |
| `items` | `AvatarItem[]` | 是 | - | 头像数据 |
| `max` | `number \| undefined` | 否 | `undefined` | 最大显示数，超出以 +N 表示 |
| `overlap` | `number \| undefined` | 否 | `8` | 头像间距压缩量（px，负值） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `overlap` | `number` | 头像间距压缩量（px，负值） |
| `max` | `number` | 最大显示数，超出以 +N 表示 |
| `class` | `string \| string[] \| undefined` | - |
| `items` | `AvatarItem[]` | 头像数据 |
