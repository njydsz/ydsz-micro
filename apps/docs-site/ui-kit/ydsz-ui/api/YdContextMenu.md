# YdContextMenu

右键菜单：接收菜单数据并在触发区域内渲染上下文菜单。 以数据驱动（menus）而非插槽逐个声明，便于与路由、权限配置对接；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\context-menu\YdContextMenu.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `dir` | `Direction | undefined` | 否 | - | The reading direction of the combobox when applicable.  If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `modal` | `boolean | undefined` | 否 | - | The modality of the dropdown menu.  When set to `true`, interaction with outside elements will be disabled and only menu content will be visible to screen readers. |
| `class` | `ClassType | undefined` | 否 | - | - |
| `contentClass` | `ClassType | undefined` | 否 | - | - |
| `contentProps` | `ContextMenuContentProps | undefined` | 否 | - | - |
| `handlerData` | `Record<string, any> | undefined` | 否 | - | - |
| `itemClass` | `ClassType | undefined` | 否 | - | - |
| `menus` | `(data: any) => IContextMenuItem[]` | 是 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[payload: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `ClassType | undefined` | - |
| `onUpdate:open` | `((payload: boolean) => any) | undefined` | - |
| `dir` | `Direction | undefined` | The reading direction of the combobox when applicable.  If omitted, inherits globally from `ConfigProvider` or assumes LTR (left-to-right) reading mode. |
| `modal` | `boolean | undefined` | The modality of the dropdown menu.  When set to `true`, interaction with outside elements will be disabled and only menu content will be visible to screen readers. |
| `contentClass` | `ClassType | undefined` | - |
| `contentProps` | `ContextMenuContentProps | undefined` | - |
| `handlerData` | `Record<string, any> | undefined` | - |
| `itemClass` | `ClassType | undefined` | - |
| `menus` | `(data: any) => IContextMenuItem[]` | - |
