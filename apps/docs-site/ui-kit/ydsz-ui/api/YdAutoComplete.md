# YdAutoComplete

loading spinner 或 清空按钮

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\auto-complete\YdAutoComplete.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `isDisabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `placeholder` | `string | undefined` | 否 | - | 占位符 |
| `options` | `AutoCompleteOption[] | undefined` | 否 | `[]` | 选项列表 |
| `value` | `string | undefined` | 否 | `""` | 当前输入值（受控） |
| `isAsync` | `boolean | undefined` | 否 | `false` | 开启远程异步搜索模式 |
| `searchFn` | `((query: string) => Promise<AutoCompleteOption[]>) | undefined` | 否 | - | 异步搜索回调（返回 Promise<选项[]>） |
| `debounceMs` | `number | undefined` | 否 | `300` | 防抖延迟（ms），默认 300 |
| `clearable` | `boolean | undefined` | 否 | `true` | 是否显示清空按钮 |
| `emptyText` | `string | undefined` | 否 | - | 空数据文本 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:value` | `[value: string]` | - |
| `search` | `[query: string]` | - |
| `select` | `[option: AutoCompleteOption]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `value` | `string` | 当前输入值（受控） |
| `isDisabled` | `boolean` | 是否禁用 |
| `options` | `AutoCompleteOption[]` | 选项列表 |
| `isAsync` | `boolean` | 开启远程异步搜索模式 |
| `debounceMs` | `number` | 防抖延迟（ms），默认 300 |
| `clearable` | `boolean` | 是否显示清空按钮 |
| `class` | `any` | 自定义类名 |
| `onSelect` | `((option: AutoCompleteOption) => any) | undefined` | - |
| `placeholder` | `string | undefined` | 占位符 |
| `searchFn` | `((query: string) => Promise<AutoCompleteOption[]>) | undefined` | 异步搜索回调（返回 Promise<选项[]>） |
| `emptyText` | `string | undefined` | 空数据文本 |
| `onUpdate:value` | `((value: string) => any) | undefined` | - |
| `onSearch` | `((query: string) => any) | undefined` | - |
