# YdUploadItem

text 模式

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\upload\YdUploadItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `file` | `UploadFile` | 是 | - | 文件对象 |
| `progress` | `number \| undefined` | 否 | `undefined` | 上传进度（0-100），覆盖 file.percentage |
| `showRetry` | `boolean \| undefined` | 否 | `true` | 是否显示重试按钮 |
| `listType` | `"text" \| "picture-card" \| undefined` | 否 | `"text"` | 呈现模式：text \| picture-card |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `remove` | `[file: UploadFile]` | - |
| `retry` | `[file: UploadFile]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `listType` | `"text" \| "picture-card"` | 呈现模式：text \| picture-card |
| `progress` | `number` | 上传进度（0-100），覆盖 file.percentage |
| `showRetry` | `boolean` | 是否显示重试按钮 |
| `file` | `UploadFile` | 文件对象 |
| `onRemove` | `((file: UploadFile) => any) \| undefined` | - |
| `onRetry` | `((file: UploadFile) => any) \| undefined` | - |
