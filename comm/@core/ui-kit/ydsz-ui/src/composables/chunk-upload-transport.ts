/**
 * 分片上传底层 HTTP / multipart 传输原语。
 *
 * <p>从 {@code use-chunk-upload.ts} 抽取的纯传输层实现，包含：
 * <ul>
 *   <li>文件切片与简单 hash 计算</li>
 *   <li>带超时与指数退避重试的 fetch 封装</li>
 *   <li>三步式分片上传（init / part / complete）REST API 调用</li>
 *   <li>并发控制的分片上传调度（含旧版单 endpoint + /merge 退化模式）</li>
 * </ul>
 *
 * <p>本文件不依赖 Vue 响应式（除进度 ref 类型外），可被任意上层逻辑复用。
 * 行为与拆分前完全一致，仅做物理位置迁移。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\composables\chunk-upload-transport.ts
 * @author ydsz-team
 * @since 26.09.17
 */

import type { ref } from 'vue';

/** 默认分片大小 5 MB */
export const DEFAULT_CHUNK_SIZE = 5 * 1024 * 1024;

/** 默认分片上传基础路径（对应 FileMultipartController 的 @RequestMapping） */
export const DEFAULT_MULTIPART_BASE = '/api/file/multipart';

/** 默认重试次数 */
export const DEFAULT_MAX_RETRIES = 3;

/** 分片上传单次请求超时（毫秒） */
export const DEFAULT_CHUNK_TIMEOUT = 30_000;

// ---------------------------------------------------------------------------
// 类型定义
// ---------------------------------------------------------------------------

/**
 * 分片上传 REST API 端点配置。
 *
 * <p>调用方应传入与后端 {@code FileMultipartController} 对齐的 baseURL，
 * 例如 {@code /api/file/multipart}。
 */
export interface MultipartApiConfig {
  /** 分片上传控制器基础 URL（如 /api/file/multipart） */
  baseURL: string;
  /** 自定义请求头（如 X-Tenant-Id 等），合并到每个请求中 */
  headers?: Record<string, string>;
  /** 是否携带 cookie */
  withCredentials?: boolean;
}

/** 初始化上传响应 */
export interface MultipartInitResponse {
  /** 上传任务 ID */
  uploadId: string;
  /** 后端推荐的分片大小（字节） */
  recommendedPartSize: number;
}

/** 完成上传响应 */
export interface MultipartCompleteResponse {
  /** 上传任务 ID */
  uploadId: string;
}

/** 分片信息 */
export interface ChunkInfo {
  /** 分片序号 */
  index: number;
  /** 分片偏移量 */
  start: number;
  /** 分片结束偏移量 */
  end: number;
  /** 分片 Blob */
  blob: Blob;
  /** 文件 hash 标识 */
  hash: string;
}

// ---------------------------------------------------------------------------
// 工具函数
// ---------------------------------------------------------------------------

/** 简单 hash：size + lastModified + 文件名（真正的生产实现应使用 WebCrypto SHA-256） */
export function computeSimpleHash(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

/** 切片文件为 ChunkInfo 数组 */
export function sliceFile(file: File, hash: string, chunkSize: number): ChunkInfo[] {
  const chunks: ChunkInfo[] = [];
  let start = 0;
  let index = 0;
  while (start < file.size) {
    const end = Math.min(start + chunkSize, file.size);
    chunks.push({
      blob: file.slice(start, end),
      end,
      hash,
      index,
      start,
    });
    start = end;
    index++;
  }
  return chunks;
}

/**
 * 带超时的 fetch。
 *
 * @param url     - 请求 URL
 * @param init    - fetch RequestInit
 * @param timeout - 超时毫秒
 */
async function fetchWithTimeout(url: string, init: RequestInit, timeout: number): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);

  // 合并外部传入的 signal（如有）
  if (init.signal) {
    init.signal.addEventListener('abort', () => ctrl.abort(), { once: true });
  }

  return fetch(url, { ...init, signal: ctrl.signal }).finally(() => {
    clearTimeout(timer);
  });
}

/**
 * 带重试的请求。失败时按 attempt 指数退避等待后重试。
 *
 * @param fn      - 实际请求函数（返回 Promise<Response>）
 * @param maxRetries - 最大重试次数
 */
async function retryFetch(fn: () => Promise<Response>, maxRetries: number): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fn();
      if (response.ok) return response;
      // 4xx 不重试（客户端错误）
      if (response.status >= 400 && response.status < 500) {
        return response;
      }
      lastError = new Error(`HTTP ${response.status}`);
    } catch (err) {
      lastError = err;
      // 用户主动中止（abort）不重试
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
    }
    if (attempt < maxRetries) {
      // 指数退避：200ms, 400ms, 800ms
      const delay = 200 * 2 ** attempt;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

// ---------------------------------------------------------------------------
// 三步式分片上传核心
// ---------------------------------------------------------------------------

/**
 * 初始化分片上传。
 *
 * @param cfg  - API 配置
 * @param file - 待上传文件
 */
export async function initMultipart(
  cfg: MultipartApiConfig,
  file: File,
  storageKey: string,
  maxRetries: number = DEFAULT_MAX_RETRIES,
): Promise<MultipartInitResponse> {
  const { baseURL, headers = {}, withCredentials } = cfg;

  const queryParams = new URLSearchParams({
    contentType: file.type || 'application/octet-stream',
    key: storageKey,
  });

  const url = `${baseURL}/init?${queryParams.toString()}`;

  const response = await retryFetch(
    () =>
      fetchWithTimeout(
        url,
        {
          credentials: withCredentials ? 'include' : 'same-origin',
          headers,
          method: 'POST',
        },
        DEFAULT_CHUNK_TIMEOUT,
      ),
    maxRetries,
  );

  if (!response.ok) {
    throw new Error(`初始化上传失败: HTTP ${response.status}`);
  }

  const json = (await response.json()) as MultipartInitResponse;
  if (!json.uploadId) {
    throw new Error('初始化上传失败：后端未返回 uploadId');
  }
  return json;
}

/**
 * 上传单个分片（binary body）。使用路径参数 uploadId 和 partNumber。
 *
 * @param cfg        - API 配置
 * @param uploadId   - 初始化时返回的上传任务 ID
 * @param partNumber - 分片编号（与后端约定从 1 开始）
 * @param blob       - 分片二进制数据
 */
export async function uploadPart(
  cfg: MultipartApiConfig,
  uploadId: string,
  partNumber: number,
  blob: Blob,
  maxRetries: number = DEFAULT_MAX_RETRIES,
): Promise<void> {
  const { baseURL, headers = {}, withCredentials } = cfg;
  const url = `${baseURL}/${encodeURIComponent(uploadId)}/part/${partNumber}`;

  const response = await retryFetch(
    () =>
      fetchWithTimeout(
        url,
        {
          body: blob,
          credentials: withCredentials ? 'include' : 'same-origin',
          headers: {
            ...headers,
            'Content-Type': blob.type || 'application/octet-stream',
          },
          method: 'POST',
        },
        DEFAULT_CHUNK_TIMEOUT,
      ),
    maxRetries,
  );

  if (!response.ok) {
    throw new Error(`分片 ${partNumber} 上传失败: HTTP ${response.status}`);
  }
}

/**
 * 完成分片上传（合并所有分片）。
 *
 * @param cfg      - API 配置
 * @param uploadId - 初始化时返回的上传任务 ID
 */
export async function completeMultipart(
  cfg: MultipartApiConfig,
  uploadId: string,
  maxRetries: number = DEFAULT_MAX_RETRIES,
): Promise<MultipartCompleteResponse> {
  const { baseURL, headers = {}, withCredentials } = cfg;
  const url = `${baseURL}/${encodeURIComponent(uploadId)}/complete`;

  const response = await retryFetch(
    () =>
      fetchWithTimeout(
        url,
        {
          credentials: withCredentials ? 'include' : 'same-origin',
          headers: {
            ...headers,
            'Content-Type': 'application/json',
          },
          method: 'POST',
        },
        DEFAULT_CHUNK_TIMEOUT,
      ),
    maxRetries,
  );

  if (!response.ok) {
    throw new Error(`合并分片失败: HTTP ${response.status}`);
  }

  return (await response.json()) as MultipartCompleteResponse;
}

// ---------------------------------------------------------------------------
// 并发控制上传
// ---------------------------------------------------------------------------

/**
 * 执行分片上传并控制并发。
 * <p>顺序启动分片，活跃分片数达到 maxConcurrency 时等最旧的完成后再继续。
 */
export async function uploadChunksWithConcurrency(
  chunks: ChunkInfo[],
  cfg: MultipartApiConfig,
  uploadId: string,
  maxConcurrency: number,
  overallProgress: ReturnType<typeof ref<number>>,
  onChunkProgress?: (percent: number, chunkIndex: number) => void,
  abortControllers?: Set<AbortController>,
  maxRetries: number = DEFAULT_MAX_RETRIES,
): Promise<void> {
  const total = chunks.length;
  let completedCount = 0;
  let cursor = 0;

  async function uploadNext(): Promise<void> {
    if (cursor >= total) return;
    const chunk = chunks[cursor++];
    const ctrl = new AbortController();
    abortControllers?.add(ctrl);

    try {
      // partNumber 与后端约定从 1 开始
      await uploadPart(cfg, uploadId, chunk.index + 1, chunk.blob, maxRetries);

      abortControllers?.delete(ctrl);
      completedCount++;
      const percent = Math.round((completedCount / total) * 100);
      overallProgress.value = percent;
      onChunkProgress?.(percent, chunk.index);
    } catch (err) {
      abortControllers?.delete(ctrl);
      throw err;
    }

    // 启动下一个分片（维持最多 maxConcurrency 并发）
    await uploadNext();
  }

  await Promise.all(Array.from({ length: Math.min(maxConcurrency, total) }, () => uploadNext()));
}

// ---------------------------------------------------------------------------
// 旧逻辑（退化模式：未配置 multipart 时使用）
// ---------------------------------------------------------------------------

/**
 * 旧版分片上传（单 endpoint + /merge），保留向后兼容。
 */
export async function uploadChunksSingleEndpoint(
  chunks: ChunkInfo[],
  action: string,
  filename: string,
  extraData: Record<string, string>,
  headers: Record<string, string>,
  withCredentials: boolean,
  maxConcurrency: number,
  overallProgress: ReturnType<typeof ref<number>>,
  onChunkProgress?: (percent: number, chunkIndex: number) => void,
  abortControllers?: Set<AbortController>,
): Promise<void> {
  const total = chunks.length;
  let completedCount = 0;
  let cursor = 0;

  async function uploadNext(): Promise<void> {
    if (cursor >= total) return;
    const chunk = chunks[cursor++];
    const ctrl = new AbortController();
    abortControllers?.add(ctrl);

    const formData = new FormData();
    formData.append('file', chunk.blob, filename);
    formData.append('chunkIndex', String(chunk.index));
    formData.append('totalChunks', String(total));
    formData.append('fileHash', chunk.hash);

    for (const [key, val] of Object.entries(extraData)) {
      formData.append(key, val);
    }

    try {
      const response = await fetch(action, {
        body: formData,
        credentials: withCredentials ? 'include' : 'same-origin',
        headers,
        method: 'POST',
        signal: ctrl.signal,
      });

      abortControllers?.delete(ctrl);

      if (!response.ok) {
        throw new Error(`分片 ${chunk.index} 上传失败: ${response.status}`);
      }

      completedCount++;
      const percent = Math.round((completedCount / total) * 100);
      overallProgress.value = percent;
      onChunkProgress?.(percent, chunk.index);
    } catch (err) {
      abortControllers?.delete(ctrl);
      throw err;
    }

    await uploadNext();
  }

  await Promise.all(Array.from({ length: Math.min(maxConcurrency, total) }, () => uploadNext()));
}
