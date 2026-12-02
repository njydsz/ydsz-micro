# YdSelectSmart

多选：标签 + 折叠计数

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\select\YdSelectSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `options` | `SelectSmartOption<string | number>[] | undefined` | 否 | `[]` | 选项数据 |
| `placeholder` | `string | undefined` | 否 | `undefined` | 占位文本，缺省取词典 select.placeholder |
| `allowClear` | `boolean | undefined` | 否 | `false` | 是否允许清除 |
| `multiple` | `boolean | undefined` | 否 | `false` | 是否多选 |
| `search` | `boolean | undefined` | 否 | `false` | 是否显示搜索框（输入即按 label 过滤） |
| `allowCreate` | `boolean | undefined` | 否 | `false` | 是否允许创建新选项（输入转选项 / tag 模式）  仅在 search + multiple 场景下生效。用户输入不匹配任何选项时， 可创建一个以输入文本为 label 与 value 的新选项。 |
| `remote` | `boolean | undefined` | 否 | `false` | 是否远程搜索  开启后，输入关键字会调用 `remoteMethod` 获取远端选项， 而非本地过滤 `options`。结果自动去重缓存。 |
| `remoteMethod` | `((query: string) => SelectSmartOption<string | number>[] | Promise<SelectSmartOption<string | number>[]>) | undefined` | 否 | `undefined` | 远程搜索方法（remote=true 时必传） |
| `remoteDebounce` | `number | undefined` | 否 | `300` | 远程搜索防抖时长（毫秒） |
| `filterOption` | `((input: string, option: SelectSmartOption<string | number>) => boolean) | undefined` | 否 | `undefined` | 自定义过滤函数  不传时默认用 label 包含匹配（不区分大小写）。 |
| `maxTagCount` | `number | undefined` | 否 | `undefined` | 多选时触发区内最多展示的标签数，超出折叠为 +N |
| `disabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `loading` | `boolean | undefined` | 否 | `false` | 是否加载中 |
| `virtual` | `boolean | undefined` | 否 | `undefined` | 强制开/关虚拟滚动；缺省时按 virtualThreshold 自动判断 |
| `virtualHeight` | `number | undefined` | 否 | `256` | 虚拟滚动可视区高度（像素） |
| `itemHeight` | `number | undefined` | 否 | `32` | 单项高度（像素），虚拟滚动据此估算偏移 |
| `virtualThreshold` | `number | undefined` | 否 | `100` | 启用虚拟滚动的选项数阈值 |
| `class` | `string | undefined` | 否 | `""` | 触发器类名 |
| `modelValue` | `SelectModelValue<string | number>` | 否 | `undefined` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[value: SelectModelValue<string | number>]` | - |
| `create` | `[option: SelectSmartOption<string | number>]` | - |
| `update:modelValue` | `[value: SelectModelValue<string | number>]` | - |
