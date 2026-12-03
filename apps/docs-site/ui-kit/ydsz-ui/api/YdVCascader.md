# YdVCascader

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\cascader\YdVCascader.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `itemHeight` | `number \| undefined` | 否 | `32` | 每列的预估行高（px），默认 32 |
| `columnHeight` | `number \| undefined` | 否 | `256` | 每列视口高度（px），默认 256 |
| `overscan` | `number \| undefined` | 否 | `5` | 上下缓冲项数，默认 5 |
| `virtualThreshold` | `number \| undefined` | 否 | `100` | 超过此阈值才启用虚拟滚动（单列项数），默认 100 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `multiple` | `boolean \| undefined` | 否 | - | 是否支持多选 |
| `modelValue` | `(string \| number)[] \| (string \| number)[][] \| undefined` | 否 | `[]` | 选中值（受控） |
| `size` | `"default" \| "large" \| "small" \| undefined` | 否 | `"default"` | 尺寸 |
| `showSearch` | `CascaderShowSearch \| undefined` | 否 | `false` | 是否显示搜索框 |
| `placeholder` | `string \| undefined` | 否 | `undefined` | 占位符 |
| `options` | `CascaderOption[]` | 否 | `[]` | 数据源 |
| `separator` | `string \| undefined` | 否 | - | 分隔符 |
| `allowClear` | `boolean \| undefined` | 否 | `true` | 是否允许清除 |
| `expandTrigger` | `"hover" \| "click" \| undefined` | 否 | `"click"` | 展开触发方式 |
| `displayRender` | `((labels: string[]) => string) \| undefined` | 否 | - | 仅显示末级标签 |
| `tagRender` | `((option: { label: string; value: string \| number; closable: boolean; }) => any) \| undefined` | 否 | - | 自定义标签渲染 |
| `getPopupContainer` | `(() => HTMLElement) \| undefined` | 否 | - | 自定义下拉容器 |
| `checkStrictly` | `boolean \| undefined` | 否 | - | 是否支持半选状态 |
| `loadData` | `((selectedOptions: CascaderOption[]) => Promise) \| undefined` | 否 | - | 加载数据异步回调 |
| `maxTagCount` | `number \| undefined` | 否 | - | 最大标签数（多选模式） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: (string \| number)[]]` | - |
| `change` | `[value: (string \| number)[], selectedOptions: CascaderOption[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `(string \| number)[] \| (string \| number)[][]` | 选中值（受控） |
| `size` | `"default" \| "large" \| "small"` | 尺寸 |
| `showSearch` | `CascaderShowSearch` | 是否显示搜索框 |
| `placeholder` | `string` | 占位符 |
| `options` | `CascaderOption[]` | 数据源 |
| `allowClear` | `boolean` | 是否允许清除 |
| `expandTrigger` | `"hover" \| "click"` | 展开触发方式 |
| `itemHeight` | `number` | 每列的预估行高（px），默认 32 |
| `columnHeight` | `number` | 每列视口高度（px），默认 256 |
| `overscan` | `number` | 上下缓冲项数，默认 5 |
| `virtualThreshold` | `number` | 超过此阈值才启用虚拟滚动（单列项数），默认 100 |
| `multiple` | `boolean \| undefined` | 是否支持多选 |
| `onUpdate:modelValue` | `((value: (string \| number)[]) => any) \| undefined` | - |
| `onChange` | `((value: (string \| number)[], selectedOptions: CascaderOption[]) => any) \| undefined` | - |
| `separator` | `string \| undefined` | 分隔符 |
| `displayRender` | `((labels: string[]) => string) \| undefined` | 仅显示末级标签 |
| `tagRender` | `((option: { label: string; value: string \| number; closable: boolean; }) => any) \| undefined` | 自定义标签渲染 |
| `getPopupContainer` | `(() => HTMLElement) \| undefined` | 自定义下拉容器 |
| `checkStrictly` | `boolean \| undefined` | 是否支持半选状态 |
| `loadData` | `((selectedOptions: CascaderOption[]) => Promise) \| undefined` | 加载数据异步回调 |
| `maxTagCount` | `number \| undefined` | 最大标签数（多选模式） |
