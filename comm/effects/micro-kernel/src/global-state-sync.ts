/**
 * globalState 跨标签页同步（v4.5 P1-02）
 *
 * <p>内核的 globalState 默认是纯内存 pub-sub，多标签页各自维护副本：
 * 主题 / 语言 / 登录态等「宿主级」状态一切换标签页就漂移。
 * 本模块在 globalState 之上叠加一层跨 tab 同步：
 * <ul>
 *   <li>优先 BroadcastChannel（瞬时、无序列化膨胀）</li>
 *   <li>不支持时回退 storage 事件（localStorage + 'storage' 监听）</li>
 *   <li>防回环：远端应用期间不再向外广播</li>
 *   <li>keys 白名单：只同步声明过的切片，避免把子应用私有态广播出去</li>
 * </ul>
 *
 * @path comm\effects\micro-kernel\src\global-state-sync.ts
 * @author ydsz-team
 * @since 4.5.0
 */

/** 同步消息协议 */
interface SyncEnvelope {
  type: 'global-state-patch';
  patch: Record<string, unknown>;
}

/** 选项 */
export interface GlobalStateSyncOptions {
  /** BroadcastChannel 名称，默认 'micro-kernel:global-state' */
  channelName?: string;
  /** storage 回退键名，默认 'micro-kernel:global-state-sync' */
  storageKey?: string;
  /** 同步白名单；为空表示全量同步 */
  keys?: string[];
}

const DEFAULT_CHANNEL = 'micro-kernel:global-state';
const DEFAULT_STORAGE_KEY = 'micro-kernel:global-state-sync';

/** 当前生效的同步停止函数（单内核单实例；测试可通过 manager 释放） */
let activeStop: null | (() => void) = null;

/**
 * 创建 global-state-sync 生命周期管理器（纳入 ManagerRegistry 统一释放）。
 *
 * @since 4.5.0
 */
export function createGlobalStateSyncManager(): {
  name: string;
  dispose(): void;
} {
  return {
    name: 'global-state-sync',
    dispose(): void {
      activeStop?.();
      activeStop = null;
    },
  };
}

/**
 * 窄化 globalState API 依赖，避免对具体实现的耦合。
 *
 * 自持最小结构（而非 Pick<RawGlobalStateAPI>）：后者的方法带泛型签名，
 * 与测试替身/调用方的具体函数类型不兼容。
 */
type GlobalStateLike = {
  onGlobalStateChange(listener: (patch: Record<string, unknown>) => void): () => void;
  setGlobalState(patch: Record<string, unknown>): void;
};

/**
 * 判断值是否可安全广播（JSON 可序列化）。
 */
function isSerializable(value: unknown): boolean {
  try {
    JSON.stringify(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * 启用 globalState 跨标签页同步。
 *
 * @param api - 内核 globalState API
 * @param options - 同步选项
 * @returns 停止同步函数（BroadcastChannel 关闭 + 取消订阅）
 */
export function enableGlobalStateCrossTabSync(
  api: GlobalStateLike,
  options: GlobalStateSyncOptions = {},
): () => void {
  const channelName = options.channelName ?? DEFAULT_CHANNEL;
  const storageKey = options.storageKey ?? DEFAULT_STORAGE_KEY;
  const whitelist = options.keys && options.keys.length > 0 ? new Set(options.keys) : null;

  let applyingRemote = false;
  const cleanups: Array<() => void> = [];

  /** 过滤白名单 */
  const pickKeys = (patch: Record<string, unknown>): Record<string, unknown> => {
    if (!whitelist) return patch;
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(patch)) {
      if (whitelist.has(key)) result[key] = patch[key];
    }
    return result;
  };

  const broadcast = (patch: Record<string, unknown>): void => {
    if (applyingRemote) return;
    const envelope: SyncEnvelope = { type: 'global-state-patch', patch };
    if (channel) {
      try {
        channel.postMessage(envelope);
        return;
      } catch {
        // 通道异常时走 storage 兜底
      }
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(envelope));
    } catch {
      /* 隐私模式等场景静默 */
    }
  };

  // 本地变更 → 广播（仅变化切片，onGlobalStateChange 已做 diff）
  const unsubscribe = api.onGlobalStateChange((patch) => {
    const filtered = pickKeys(patch as Record<string, unknown>);
    if (Object.keys(filtered).length === 0) return;
    broadcast(filtered);
  });
  cleanups.push(unsubscribe);

  const applyRemote = (envelope: SyncEnvelope): void => {
    applyingRemote = true;
    try {
      const filtered = pickKeys(envelope.patch ?? {});
      if (Object.keys(filtered).length > 0) {
        for (const value of Object.values(filtered)) {
          if (!isSerializable(value)) return;
        }
        api.setGlobalState(filtered);
      }
    } finally {
      // 延迟复位，覆盖 setGlobalState 的同步通知周期
      setTimeout(() => {
        applyingRemote = false;
      }, 0);
    }
  };

  // 通道 1：BroadcastChannel
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(channelName);
      channel.onmessage = (event: MessageEvent<SyncEnvelope>) => {
        if (event.data?.type === 'global-state-patch') applyRemote(event.data);
      };
      cleanups.push(() => channel?.close());
    } catch {
      channel = null;
    }
  }

  // 通道 2：storage 回退（BroadcastChannel 不可用时）
  // 注意：不以 `'onstorage' in window` 作为前提 —— happy-dom 等环境可能未暴露该
  // 属性但支持 addEventListener('storage')，用特性检测会漏注册导致回退失效。
  if (!channel && typeof window !== 'undefined') {
    const onStorage = (event: StorageEvent): void => {
      if (event.key !== storageKey || event.newValue === null) return;
      try {
        const envelope = JSON.parse(event.newValue) as SyncEnvelope;
        if (envelope.type === 'global-state-patch') applyRemote(envelope);
      } catch {
        /* 非本协议消息忽略 */
      }
    };
    window.addEventListener('storage', onStorage);
    cleanups.push(() => window.removeEventListener('storage', onStorage));
  }

  const stop = (): void => {
    for (const fn of cleanups.splice(0)) {
      try {
        fn();
      } catch {
        /* 清理失败不抛错 */
      }
    }
    if (activeStop === stop) activeStop = null;
  };
  activeStop = stop;
  return stop;
}
