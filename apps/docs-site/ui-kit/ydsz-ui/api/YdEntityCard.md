# YdEntityCard

多选框（右上角绝对定位）

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\entity-card\YdEntityCard.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `avatarText` | `string \| undefined` | 否 | - | 图标区内容（图名字首字母 / emoji / 自定义图标），透传至具名 slot 上方作为默认视觉锚点 |
| `clickable` | `boolean \| undefined` | 否 | `true` | 卡片主体是否可点击 |
| `code` | `string \| undefined` | 否 | `""` | 实体编码/副标题文本 |
| `description` | `string \| undefined` | 否 | `""` | 描述文本（单行截断） |
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `selectable` | `boolean \| undefined` | 否 | `false` | 是否显示多选框 |
| `selected` | `boolean \| undefined` | 否 | `false` | 当前是否选中（v-model） |
| `avatarVariant` | `"primary" \| "purple" \| "orange" \| "red" \| "blue" \| "green" \| "neutral" \| undefined` | 否 | `"primary"` | 图标背景色语义：'primary' \| 'purple' \| 'orange' \| 'red' \| 'blue' \| 'green' \| 'neutral' |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `click` | `[]` | - |
| `update:selected` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `avatar` | `{}` | - |
| `title` | `{}` | - |
| `status-badge` | `{}` | - |
| `code` | `{}` | - |
| `meta` | `{}` | - |
| `footer-left` | `{}` | - |
| `actions` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { avatar?: ((props: {}) => any) \| undefined; } & { title?: ((props: {}) => any) \| undefined; } & { 'status-badge'?: ((props: {}) => any) \| undefined; } & { ...; } & { ...; } & { ...; } & { ...; }` | - |
| `code` | `string` | 实体编码/副标题文本 |
| `selected` | `boolean` | 当前是否选中（v-model） |
| `description` | `string` | 描述文本（单行截断） |
| `clickable` | `boolean` | 卡片主体是否可点击 |
| `selectable` | `boolean` | 是否显示多选框 |
| `avatarVariant` | `"primary" \| "purple" \| "orange" \| "red" \| "blue" \| "green" \| "neutral"` | 图标背景色语义：'primary' \| 'purple' \| 'orange' \| 'red' \| 'blue' \| 'green' \| 'neutral' |
| `class` | `string \| undefined` | 自定义类名 |
| `onClick` | `(() => any) \| undefined` | - |
| `avatarText` | `string \| undefined` | 图标区内容（图名字首字母 / emoji / 自定义图标），透传至具名 slot 上方作为默认视觉锚点 |
| `onUpdate:selected` | `((value: boolean) => any) \| undefined` | - |
