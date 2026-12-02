# YdUpload

text 模式：拖拽区域

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\upload\YdUpload.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `action` | `string | undefined` | 否 | - | 上传地址 |
| `autoUpload` | `boolean | undefined` | 否 | `true` | 是否自动上传 |
| `multipartApiBase` | `string | undefined` | 否 | `"/api/file/multipart"` | 分片上传 API 基础路径 |
| `chunkSize` | `number | undefined` | 否 | `5 * 1024 * 1024` | 分片大小（字节），默认 5 MB |
| `accept` | `string | undefined` | 否 | - | 限制文件类型，如 '.png,.jpg' 或 'image/*' |
| `data` | `Record<string, string | Blob> | undefined` | 否 | - | 随请求附带的额外字段 |
| `isDrag` | `boolean | undefined` | 否 | `false` | 是否启用拖拽上传 |
| `fileList` | `UploadUserFile[] | undefined` | 否 | - | v-model:file-list |
| `isDisabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `headers` | `Record<string, string> | undefined` | 否 | - | 自定义请求头 |
| `limit` | `number | undefined` | 否 | - | 最大上传数量 |
| `maxConcurrency` | `number | undefined` | 否 | `3` | 分片并发数，默认 3 |
| `maxRetries` | `number | undefined` | 否 | `3` | 分片最大重试次数，默认 3 |
| `isMultiple` | `boolean | undefined` | 否 | `false` | 是否多选 |
| `enableChunkUpload` | `boolean | undefined` | 否 | `false` | 是否启用分片上传 |
| `listType` | `"text" | "picture-card" | undefined` | 否 | `"text"` | 呈现模式：text | picture-card |
| `name` | `string | undefined` | 否 | `"file"` | 表单字段名 |
| `showFileList` | `boolean | undefined` | 否 | `true` | 是否显示文件列表 |
| `storageKey` | `string | undefined` | 否 | - | 对象存储 key（分片上传时可选） |
| `withCredentials` | `boolean | undefined` | 否 | `false` | 是否携带 cookie |
| `beforeUpload` | `((file: File) => boolean | Promise<boolean>) | undefined` | 否 | - | 上传前钩子 |
| `httpRequest` | `((options: UploadRequestOptions) => void | Promise<unknown>) | undefined` | 否 | - | 自定义上传方法 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:fileList` | `[value: UploadUserFile[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `isDisabled` | `boolean` | 是否禁用 |
| `name` | `string` | 表单字段名 |
| `autoUpload` | `boolean` | 是否自动上传 |
| `showFileList` | `boolean` | 是否显示文件列表 |
| `chunkSize` | `number` | 分片大小（字节），默认 5 MB |
| `listType` | `"text" | "picture-card"` | 呈现模式：text | picture-card |
| `withCredentials` | `boolean` | 是否携带 cookie |
| `multipartApiBase` | `string` | 分片上传 API 基础路径 |
| `isDrag` | `boolean` | 是否启用拖拽上传 |
| `maxConcurrency` | `number` | 分片并发数，默认 3 |
| `maxRetries` | `number` | 分片最大重试次数，默认 3 |
| `isMultiple` | `boolean` | 是否多选 |
| `enableChunkUpload` | `boolean` | 是否启用分片上传 |
| `onError` | `((error: Error, file: UploadFile) => void) | undefined` | 上传失败回调 |
| `onProgress` | `((percent: number, file: UploadFile) => void) | undefined` | 上传进度回调 |
| `storageKey` | `string | undefined` | 对象存储 key（分片上传时可选） |
| `data` | `Record<string, string | Blob> | undefined` | 随请求附带的额外字段 |
| `action` | `string | undefined` | 上传地址 |
| `accept` | `string | undefined` | 限制文件类型，如 '.png,.jpg' 或 'image/*' |
| `fileList` | `UploadUserFile[] | undefined` | v-model:file-list |
| `headers` | `Record<string, string> | undefined` | 自定义请求头 |
| `onSuccess` | `((response: unknown, file: UploadFile) => void) | undefined` | 上传成功回调 |
| `onRemove` | `((file: UploadFile) => void) | undefined` | 文件移除钩子 |
| `onUpdate:fileList` | `((value: UploadUserFile[]) => any) | undefined` | - |
| `limit` | `number | undefined` | 最大上传数量 |
| `beforeUpload` | `((file: File) => boolean | Promise<boolean>) | undefined` | 上传前钩子 |
| `httpRequest` | `((options: UploadRequestOptions) => void | Promise<unknown>) | undefined` | 自定义上传方法 |
| `clearFiles` | `() => void` | - |
