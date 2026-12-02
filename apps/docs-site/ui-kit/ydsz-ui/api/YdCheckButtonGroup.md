# YdCheckButtonGroup

可勾选按钮组：把一组按钮当作单选/多选控件使用。 适用于筛选器等「选项少、需要一眼看全」的场景，比下拉少一次点击。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\button\YdCheckButtonGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `allowClear` | `boolean | undefined` | 否 | `false` | 单选模式下允许清除选中 |
| `beforeChange` | `((value: ValueType, isChecked: boolean) => boolean | PromiseLike<boolean | undefined> | undefined) | undefined` | 否 | - | 值改变前的回调 |
| `btnClass` | `any` | 否 | - | 按钮样式 |
| `gap` | `number | undefined` | 否 | `0` | 按钮间隔距离 |
| `maxCount` | `number | undefined` | 否 | `0` | 多选模式下限制最多选择的数量。0表示不限制 |
| `multiple` | `boolean | undefined` | 否 | `false` | 是否允许多选 |
| `options` | `{ [key: string]: any; label: CustomRenderType; value: ValueType; }[] | undefined` | 否 | - | 选项 |
| `showIcon` | `boolean | undefined` | 否 | `true` | 显示图标 |
| `size` | `"middle" | "large" | "small" | undefined` | 否 | `"middle"` | 尺寸 |
| `disabled` | `boolean | undefined` | 否 | - | - |
| `modelValue` | `Arrayable<ValueType> | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: Arrayable<ValueType> | undefined]` | - |
| `btnClick` | `any[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{ loading: boolean; checked: boolean; }` | - |
| `option` | `{ label: CustomRenderType; value: ValueType; data: { [key: string]: any; label: CustomRenderType; value: ValueType; }; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { icon?: ((props: { loading: boolean; checked: boolean; }) => any) | undefined; } & { option?: ((props: { label: CustomRenderType; value: ValueType; data: { ...; }; }) => any) | undefined; }` | - |
| `multiple` | `boolean` | 是否允许多选 |
| `size` | `"middle" | "large" | "small"` | 尺寸 |
| `showIcon` | `boolean` | 显示图标 |
| `maxCount` | `number` | 多选模式下限制最多选择的数量。0表示不限制 |
| `gap` | `number` | 按钮间隔距离 |
| `allowClear` | `boolean` | 单选模式下允许清除选中 |
| `disabled` | `boolean | undefined` | - |
| `modelValue` | `Arrayable<ValueType> | undefined` | - |
| `onUpdate:modelValue` | `((value: Arrayable<ValueType> | undefined) => any) | undefined` | - |
| `options` | `{ [key: string]: any; label: CustomRenderType; value: ValueType; }[] | undefined` | 选项 |
| `beforeChange` | `((value: ValueType, isChecked: boolean) => boolean | PromiseLike<boolean | undefined> | undefined) | undefined` | 值改变前的回调 |
| `btnClass` | `any` | 按钮样式 |
| `onBtnClick` | `((...args: any[]) => any) | undefined` | - |
