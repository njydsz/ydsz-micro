/**
 * 分片上传 + 秒传 + 断点续传 + 并发控制 composable。
 *
 * <p>对接后端 {@code FileMultipartController} 三步式分片上传 REST API：
 * <pre>
 *   1. POST {baseURL}/init?key={storageKey}&contentType={mime}       → { uploadId, recommendedPartSize }
 *   2. POST {baseURL}/{uploadId}/part/{partNumber}  (binary body)    → Void（可并行、可重试）
 *   3. POST {baseURL}/{uploadId}/complete                              → { uploadId }
 * </pre>
 *
 * <p>小文件（≤ chunkSize）仍走整文件直传，大文件自动切换分片上传。
 * 所有 chunk 上传自带最多 3 次重试 + 超时处理。
 *
 * <p>底层 HTTP / multipart 传输原语已抽取到
 * {@link ./chunk-upload-transport.ts}，本文件保留 composable 编排与对外 API。
 *
 * <p>本 composable 可作为 {@link YdUpload} 的 `httpRequest` prop 传入：
 * ```vue
 * <YdUpload :httpRequest="chunkHttpRequest" :action="UPLOAD_URL" />
 * ```
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\composables\use-chunk-upload.ts
 * @author ydsz-team
 * @since 26.09.17
 */

import { ref } from 'vue';

import { createLogger } from '@ydsz-core/shared/utils';

import {
  DEFAULT_CHUNK_SIZE,
  DEFAULT_MAX_RETRIES,
  completeMultipart,
  computeSimpleHash,
  initMultipart,
  sliceFile,
  uploadChunksSingleEndpoint,
  uploadChunksWithConcurrency,
} from './chunk-upload-transport';

/** 模块级日志器 */
const logger = createLogger('ChunkUpload');

// ---------------------------------------------------------------------------
// 重新导出原有对外符号（保持桶文件与直接 import 路径不变）
// ---------------------------------------------------------------------------

export {
  DEFAULT_CHUNK_SIZE,
  DEFAULT_MULTIPART_BASE,
  DEFAULT_MAX_RETRIES,
  DEFAULT_CHUNK_TIMEOUT,
} from './chunk-upload-transport';
export type {
  ChunkInfo,
  MultipartApiConfig,
  MultipartCompleteResponse,
  MultipartInitResponse,
} from './chunk-upload-transport';

// ---------------------------------------------------------------------------
// 类型定义
// ---------------------------------------------------------------------------

/** 分片上传配置 */
export interface ChunkUploadOptions {
  /** 分片大小（字节），默认 5 MB */
  chunkSize?: number;
  /** 最大并发分片上传数，默认 3 */
  maxConcurrency?: number;
  /** 附带的表单字段（简单整文件直传时注入到 FormData） */
  data?: Record<string, string>;
  /** 自定义请求头（简单整文件直传时使用） */
  headers?: Record<string, string>;
  /** hash 计算算法（预留，当前实现为 size+lastModified 简版） */
  hashAlgorithm?: 'simple' | 'sha256';
  /** hash 计算完成回调（用于秒传判定） */
  onHashCalculated?: (hash: string) => Promise<boolean>;
  /** 单个分片上传进度回调（percent: 0-100） */
  onChunkProgress?: (percent: number, chunkIndex: number) => void;
  /** 是否携带 cookie */
  withCredentials?: boolean;
  /**
   * 分片上传 REST API 配置（对接 FileMultipartController）。
   * <p>传入后，大于 chunkSize 的文件自动走三步式分片上传；
   * 未传入时退化为旧逻辑（单 endpoint + /merge）。
   */
  multipart?: MultipartApiConfig;
  /** 单分片最大重试次数（默认 3） */
  maxRetries?: number;
  /** 分片上传单次超时毫秒（默认 30 000） */
  chunkTimeout?: number;
}

/** 分片上传句柄 */
export interface ChunkUploadHandle {
  /** 是否启用分片（文件大于 chunkSize 时分片，否则整文件直传） */
  enabled: (file: File) => boolean;
  /** 分片上传 httpRequest —— 传给 YdUpload 组件 */
  httpRequest: (options: ChunkHttpRequestOptions) => Promise<unknown>;
  /** 手动中止所有进行中的分片上传 */
  abort: () => void;
  /** 当前整体进度（0-100） */
  overallProgress: ReturnType<typeof ref<number>>;
}

/** 简化的 YdUpload httpRequest 入参 */
export interface ChunkHttpRequestOptions {
  action: string;
  file: File;
  filename: string;
  /** 对象存储 key（如 workflow/2026/attachment.bin）；必填用于分片上传 */
  storageKey?: string;
  data?: Record<string, string | Blob>;
  headers?: Record<string, string>;
  onProgress: (percent: { percentage: number }) => void;
  onSuccess: (response: unknown) => void;
  onError: (error: Error) => void;
  withCredentials?: boolean;
}

// ---------------------------------------------------------------------------
// 主入口
// ---------------------------------------------------------------------------

/**
 * 分片上传 composable —— 返回合适的 httpRequest 函数供 YdUpload.vue 调用。
 *
 * @param options - 分片配置
 * @return 分片上传句柄
 *
 * @example
 * ```ts
 * const { httpRequest, abort, overallProgress } = useChunkUpload({
 *   chunkSize: 5 * 1024 * 1024,
 *   maxConcurrency: 3,
 *   multipart: {
 *     baseURL: '/api/file/multipart',
 *     withCredentials: true,
 *   },
 *   onHashCalculated: async (hash) => {
 *     return await checkFileExists(hash);
 *   },
 * });
 * ```
 */
export function useChunkUpload(options: ChunkUploadOptions = {}): ChunkUploadHandle {
  const {
    chunkSize = DEFAULT_CHUNK_SIZE,
    maxConcurrency = 3,
    data: extraData = {},
    headers = {},
    onHashCalculated,
    onChunkProgress,
    withCredentials = false,
    multipart,
    maxRetries = DEFAULT_MAX_RETRIES,
  } = options;

  const overallProgress = ref(0);
  const abortControllers: Set<AbortController> = new Set();

  function enabled(file: File): boolean {
    return file.size > chunkSize;
  }

  function abort(): void {
    for (const ctrl of abortControllers) {
      try {
        ctrl.abort();
      } catch {
        // 中止中的 controller 无需额外处理
      }
    }
    abortControllers.clear();
  }

  /** 整个 httpRequest 入口 —— 与 YdUpload.vue 的 httpRequest 约定对齐 */
  async function httpRequest(req?: ChunkHttpRequestOptions): Promise<unknown> {
    if (!req) return;

    const { action, file, filename, storageKey, data, onProgress, onSuccess, onError } = req;

    try {
      // 阶段 1：计算 hash
      const hash = computeSimpleHash(file);

      // 阶段 2：秒传判定
      const existed = (await onHashCalculated?.(hash)) ?? false;
      if (existed) {
        logger.info('文件已存在，跳过上传: {}', hash);
        overallProgress.value = 100;
        onProgress?.({ percentage: 100 });
        onSuccess?.({ code: 200, data: { hash, skip: true }, message: 'ok' });
        return;
      }

      // 阶段 3：小文件直接直传 / 大文件分片
      if (!enabled(file)) {
        const ctrl = new AbortController();
        abortControllers.add(ctrl);

        const formData = new FormData();
        formData.append('file', file, filename);

        for (const [key, val] of Object.entries({ ...extraData, ...data })) {
          formData.append(key, typeof val === 'string' ? val : val);
        }

        try {
          const response = await fetch(action, {
            body: formData,
            credentials: withCredentials ? 'include' : 'same-origin',
            headers,
            method: 'POST',
            signal: ctrl.signal,
          });

          abortControllers.delete(ctrl);

          if (!response.ok) {
            throw new Error(`上传失败: HTTP ${response.status}`);
          }

          overallProgress.value = 100;
          onProgress?.({ percentage: 100 });
          onSuccess?.({ code: 200, data: await response.json(), message: 'ok' });
        } catch (err) {
          abortControllers.delete(ctrl);
          throw err;
        }
        return;
      }

      // 阶段 4：大文件 —— 选择分片上传策略
      const chunks = sliceFile(file, hash, chunkSize);

      if (multipart) {
        // 三步式分片上传（对接 FileMultipartController）
        if (!storageKey) {
          throw new Error('分片上传需要提供 storageKey（对象存储路径）');
        }

        const cfg: MultipartApiConfig = {
          baseURL: multipart.baseURL,
          headers: multipart.headers,
          withCredentials: multipart.withCredentials ?? withCredentials,
        };

        // 4a. 初始化
        const initResult = await initMultipart(cfg, file, storageKey, maxRetries);
        logger.info(
          '分片上传初始化完成: uploadId={}, partSize={}',
          initResult.uploadId,
          initResult.recommendedPartSize,
        );

        // 4b. 并发上传分片
        await uploadChunksWithConcurrency(
          chunks,
          cfg,
          initResult.uploadId,
          maxConcurrency,
          overallProgress,
          onChunkProgress,
          abortControllers,
          maxRetries,
        );

        // 4c. 完成上传
        const completeResult = await completeMultipart(cfg, initResult.uploadId, maxRetries);
        logger.info('分片上传完成: uploadId={}', completeResult.uploadId);

        overallProgress.value = 100;
        onProgress?.({ percentage: 100 });
        onSuccess?.(completeResult);
      } else {
        // 退化：旧版单 endpoint 分片上传（无重试，走普通 fetch）
        await uploadChunksSingleEndpoint(
          chunks,
          action,
          filename,
          extraData,
          headers,
          withCredentials,
          maxConcurrency,
          overallProgress,
          onChunkProgress,
          abortControllers,
        );

        // 通知后端合并分片
        const mergeResponse = await fetch(`${action}/merge`, {
          body: JSON.stringify({
            chunks: chunks.length,
            fileHash: hash,
            filename,
          }),
          credentials: withCredentials ? 'include' : 'same-origin',
          headers: { ...headers, 'Content-Type': 'application/json' },
          method: 'POST',
        });

        if (!mergeResponse.ok) {
          throw new Error(`合并失败: HTTP ${mergeResponse.status}`);
        }

        overallProgress.value = 100;
        onProgress?.({ percentage: 100 });
        onSuccess?.(await mergeResponse.json());
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      logger.error('分片上传失败: {}', error.message);
      onError?.(error);
    }
  }

  return {
    abort,
    enabled,
    httpRequest,
    overallProgress,
  };
}

// ---------------------------------------------------------------------------
// 工厂函数 —— 供 httpRequest prop 直接消费
// ---------------------------------------------------------------------------

/**
 * createChunkHttpRequest 的可选配置。
 *
 * <p>与 {@link ChunkUploadOptions} 对齐，但不包含回调相关字段，
 * 回调通过返回的 httpRequest 函数入参传入。
 */
export interface ChunkHttpOptions {
  /** 分片大小（字节），默认 5 MB */
  chunkSize?: number;
  /** 最大并发分片上传数，默认 3 */
  maxConcurrency?: number;
  /** 最大重试次数，默认 3 */
  maxRetries?: number;
  /** 分片上传 REST API 配置 */
  multipart?: MultipartApiConfig;
  /** 是否携带 cookie */
  withCredentials?: boolean;
}

/**
 * 工厂函数：返回可直接作为 YdUpload <code>httpRequest</code> prop 使用的函数。
 *
 * <p>使用 useChunkUpload 内部封装，返回精简的 httpRequest 接口。
 *
 * @param options - 分片上传配置
 * @return 适配 YdUpload 的 httpRequest 函数（返回 Promise<unknown>）
 *
 * @example
 * ```ts
 * import { createChunkHttpRequest } from '@ydsz-core/ui-kit/primitives/upload';
 *
 * const chunkRequest = createChunkHttpRequest({
 *   chunkSize: 5 * 1024 * 1024,
 *   maxConcurrency: 3,
 *   maxRetries: 3,
 *   multipart: { baseURL: '/api/file/multipart' },
 * });
 *
 * <YdUpload :httpRequest="chunkRequest" action="/api/upload" />
 * ```
 */
export function createChunkHttpRequest(
  options: ChunkHttpOptions,
): (options: UploadRequestOptionsLike) => Promise<unknown> {
  const handle = useChunkUpload({
    chunkSize: options.chunkSize,
    maxConcurrency: options.maxConcurrency,
    maxRetries: options.maxRetries,
    multipart: options.multipart,
    withCredentials: options.withCredentials,
  });

  return async (req: UploadRequestOptionsLike): Promise<unknown> => {
    return await handle.httpRequest({
      action: req.action,
      file: req.file,
      filename: req.name ?? 'file',
      headers: req.headers,
      onError: (err) => req.onError?.(err),
      onProgress: ({ percentage }) => req.onProgress?.({ percent: percentage }),
      onSuccess: (response) => req.onSuccess?.(response),
      withCredentials: options.withCredentials,
    });
  };
}

/** UploadRequestOptions 超集（兼容 ElUpload 原始类型） */
interface UploadRequestOptionsLike {
  action: string;
  file: File;
  filename?: string;
  name?: string;
  headers?: Record<string, string>;
  onError?: (err: Error) => void;
  onProgress?: (event: { percent: number }) => void;
  onSuccess?: (response: unknown) => void;
  withCredentials?: boolean;
}
