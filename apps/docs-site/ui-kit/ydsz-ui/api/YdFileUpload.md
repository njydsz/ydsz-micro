# YdFileUpload

========== 拖拽区域（text 模式 + draggable） ==========

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\file-upload\YdFileUpload.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `action` | `string | undefined` | 否 | `undefined` | 上传地址 |
| `multiple` | `boolean | undefined` | 否 | `false` | 是否多选 |
| `accept` | `string | undefined` | 否 | `undefined` | 接受的文件类型（MIME 或扩展名，如 'image/*' 或 '.png,.jpg'） |
| `maxSize` | `number | undefined` | 否 | `undefined` | 最大文件大小（字节） |
| `maxCount` | `number | undefined` | 否 | `undefined` | 最大文件数量 |
| `draggable` | `boolean | undefined` | 否 | `false` | 是否拖拽上传 |
| `autoUpload` | `boolean | undefined` | 否 | `true` | 是否自动上传 |
| `fileList` | `UploadFileItem[] | undefined` | 否 | `[]` | 已上传文件列表（受控） |
| `showFileList` | `boolean | undefined` | 否 | `true` | 是否显示文件列表 |
| `preview` | `boolean | undefined` | 否 | `false` | 是否支持图片预览 |
| `chunked` | `boolean | undefined` | 否 | `false` | 是否分片上传 |
| `chunkSize` | `number | undefined` | 否 | `5` | 分片大小（MB） |
| `method` | `string | undefined` | 否 | `"POST"` | HTTP 方法 |
| `headers` | `Record<string, string> | undefined` | 否 | `{}` | 请求 headers |
| `data` | `Record<string, string> | undefined` | 否 | `{}` | 附加表单数据 |
| `uploadText` | `string | undefined` | 否 | `undefined` | 上传按钮文本 |
| `dragText` | `string | undefined` | 否 | `undefined` | 拖拽区域提示文本 |
| `disabled` | `boolean | undefined` | 否 | `false` | 禁用状态 |
| `listType` | `FileUploadListType | undefined` | 否 | `"text"` | 呈现模式 |
| `locale` | `string | undefined` | 否 | - | 当前语言，默认 'zh' |
| `name` | `string | undefined` | 否 | `"file"` | 表单字段名，默认 'file' |
| `withCredentials` | `boolean | undefined` | 否 | `false` | 是否携带 cookie |
| `multipartApiBase` | `string | undefined` | 否 | `"/api/file/multipart"` | 分片上传 REST API 基础路径 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[file: UploadFileItem, fileList: UploadFileItem[]]` | - |
| `success` | `[response: unknown, file: UploadFileItem]` | - |
| `error` | `[error: Error, file: UploadFileItem]` | - |
| `preview` | `[file: UploadFileItem]` | - |
| `progress` | `[percent: number, file: UploadFileItem]` | - |
| `exceed` | `[files: File[], fileList: UploadFileItem[]]` | - |
| `remove` | `[file: UploadFileItem, fileList: UploadFileItem[]]` | - |
| `update:fileList` | `[fileList: UploadFileItem[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 禁用状态 |
| `multiple` | `boolean` | 是否多选 |
| `maxCount` | `number` | 最大文件数量 |
| `name` | `string` | 表单字段名，默认 'file' |
| `data` | `Record<string, string>` | 附加表单数据 |
| `action` | `string` | 上传地址 |
| `accept` | `string` | 接受的文件类型（MIME 或扩展名，如 'image/*' 或 '.png,.jpg'） |
| `maxSize` | `number` | 最大文件大小（字节） |
| `draggable` | `boolean` | 是否拖拽上传 |
| `autoUpload` | `boolean` | 是否自动上传 |
| `fileList` | `UploadFileItem[]` | 已上传文件列表（受控） |
| `showFileList` | `boolean` | 是否显示文件列表 |
| `preview` | `boolean` | 是否支持图片预览 |
| `chunked` | `boolean` | 是否分片上传 |
| `chunkSize` | `number` | 分片大小（MB） |
| `method` | `string` | HTTP 方法 |
| `headers` | `Record<string, string>` | 请求 headers |
| `uploadText` | `string` | 上传按钮文本 |
| `dragText` | `string` | 拖拽区域提示文本 |
| `listType` | `FileUploadListType` | 呈现模式 |
| `withCredentials` | `boolean` | 是否携带 cookie |
| `multipartApiBase` | `string` | 分片上传 REST API 基础路径 |
| `onChange` | `((file: UploadFileItem, fileList: UploadFileItem[]) => any) | undefined` | - |
| `onError` | `((error: Error, file: UploadFileItem) => any) | undefined` | - |
| `onProgress` | `((percent: number, file: UploadFileItem) => any) | undefined` | - |
| `locale` | `string | undefined` | 当前语言，默认 'zh' |
| `onSuccess` | `((response: unknown, file: UploadFileItem) => any) | undefined` | - |
| `onPreview` | `((file: UploadFileItem) => any) | undefined` | - |
| `onExceed` | `((files: File[], fileList: UploadFileItem[]) => any) | undefined` | - |
| `onRemove` | `((file: UploadFileItem, fileList: UploadFileItem[]) => any) | undefined` | - |
| `onUpdate:fileList` | `((fileList: UploadFileItem[]) => any) | undefined` | - |
| `abort` | `(uid?: string | undefined) => void` | - |
| `clear` | `() => void` | - |
| `getFileList` | `() => UploadFileItem[]` | - |
| `submit` | `() => void` | - |
