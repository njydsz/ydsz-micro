# YdForm

提交 loading 遮罩

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\form\YdForm.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `initialValues` | `Record<string, unknown> | undefined` | 否 | - | 初始值 |
| `isDisabled` | `boolean | undefined` | 否 | `false` | 全局禁用所有字段 |
| `isSubmitting` | `boolean | undefined` | 否 | `false` | 提交中状态（显示 loading 遮罩） |
| `autoSave` | `boolean | undefined` | 否 | `false` | 是否启用草稿自动保存 |
| `draftId` | `string | undefined` | 否 | - | 草稿唯一标识（localStorage key 的一部分）。 autoSave=true 时必须传入。 建议格式：'{业务模块}:{表单用途}'，如 'leave:apply' |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `submit` | `[values: Record<string, unknown>]` | - |
| `invalidSubmit` | `[errors: GenericObject]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ errors: Partial<Record<string, string | undefined>>; isSubmitting: boolean; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { errors: Partial<Record<string, string | undefined>>; isSubmitting: boolean; }) => any) | undefined; }` | - |
| `isDisabled` | `boolean` | 全局禁用所有字段 |
| `isSubmitting` | `boolean` | 提交中状态（显示 loading 遮罩） |
| `autoSave` | `boolean` | 是否启用草稿自动保存 |
| `onSubmit` | `((values: Record<string, unknown>) => any) | undefined` | - |
| `initialValues` | `Record<string, unknown> | undefined` | 初始值 |
| `draftId` | `string | undefined` | 草稿唯一标识（localStorage key 的一部分）。 autoSave=true 时必须传入。 建议格式：'{业务模块}:{表单用途}'，如 'leave:apply' |
| `onInvalidSubmit` | `((errors: GenericObject) => any) | undefined` | - |
| `errors` | `Partial<Record<string, string | undefined>>` | - |
| `submitWithErrorFocus` | `(e?: Event | undefined) => Promise<void | undefined>` | - |
| `validate` | `(opts?: Partial<ValidationOptions$1> | undefined) => Promise<FormValidationResult<Record<string, unknown>, Record<string, unknown>>>` | - |
| `values` | `Record<string, unknown>` | - |
