# YdDrawerContainer

YdDrawerContainer —— 全局抽屉容器，承载命令式打开的多个抽屉。 <p>在应用根节点挂载一次即可：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\drawer\YdDrawerContainer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `unknown` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `closeAll` | `() => void` | - |
| `closeDrawer` | `(id: string, data?: unknown) => void` | - |
| `push` | `(entry: DrawerEntry, resolve: (payload: { data?: unknown; reason: DrawerCloseReason; }) => void) => void` | - |
