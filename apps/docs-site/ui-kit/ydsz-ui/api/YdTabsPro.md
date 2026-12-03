# YdTabsPro

标签栏

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tabs\YdTabsPro.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `TabItem[]` | 是 | - | 标签页配置列表 |
| `modelValue` | `string \| undefined` | 否 | - | 当前激活的 key（受控） |
| `defaultValue` | `string \| undefined` | 否 | - | 默认激活 key（非受控） |
| `editable` | `boolean \| undefined` | 否 | `false` | 是否可编辑（显示关闭按钮 + 新增按钮） |
| `addable` | `boolean \| undefined` | 否 | `false` | 是否显示「新增」按钮（editable 为 true 时生效） |
| `draggable` | `boolean \| undefined` | 否 | `false` | 是否可拖拽排序 |
| `keepAlive` | `boolean \| undefined` | 否 | `false` | 面板保活（未激活面板不销毁） |
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `orientation` | `DataOrientation \| undefined` | 否 | - | Radix TabsRoot: 标签方向 |
| `activationMode` | `"automatic" \| "manual" \| undefined` | 否 | - | Radix TabsRoot: 激活模式 |
| `dir` | `Direction \| undefined` | 否 | - | Radix TabsRoot: 文本方向 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string]` | - |
| `tabChange` | `[key: string]` | - |
| `tabRemove` | `[key: string]` | - |
| `tabAdd` | `[]` | - |
| `tabReorder` | `[items: TabItem[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { [x: string]: ((props: { item: TabItem; }) => any) \| undefined; }` | - |
| `editable` | `boolean` | 是否可编辑（显示关闭按钮 + 新增按钮） |
| `draggable` | `boolean` | 是否可拖拽排序 |
| `addable` | `boolean` | 是否显示「新增」按钮（editable 为 true 时生效） |
| `keepAlive` | `boolean` | 面板保活（未激活面板不销毁） |
| `class` | `string \| undefined` | 自定义类名 |
| `dir` | `Direction \| undefined` | Radix TabsRoot: 文本方向 |
| `orientation` | `DataOrientation \| undefined` | Radix TabsRoot: 标签方向 |
| `modelValue` | `string \| undefined` | 当前激活的 key（受控） |
| `defaultValue` | `string \| undefined` | 默认激活 key（非受控） |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
| `items` | `TabItem[]` | 标签页配置列表 |
| `activationMode` | `"automatic" \| "manual" \| undefined` | Radix TabsRoot: 激活模式 |
| `onTabChange` | `((key: string) => any) \| undefined` | - |
| `onTabRemove` | `((key: string) => any) \| undefined` | - |
| `onTabAdd` | `(() => any) \| undefined` | - |
| `onTabReorder` | `((items: TabItem[]) => any) \| undefined` | - |
