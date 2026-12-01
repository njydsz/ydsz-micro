/**
 * global-state-sync 单元测试
 *
 * 覆盖（storage 回退通道，BroadcastChannel 被 stub 移除）：
 * 1. 本地变更写入同步键
 * 2. 远端 storage 事件应用到本地状态且防回环不再外发
 * 3. keys 白名单过滤
 * 4. stop() 后清理监听与订阅
 *
 * @path comm\effects\micro-kernel\src\global-state-sync.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { enableGlobalStateCrossTabSync } from './global-state-sync';

type Listener = (patch: Record<string, unknown>) => void;

/** 假 globalState API：捕获回调与写入 */
function createFakeApi() {
  let listener: Listener | null = null;
  const applied: Array<Record<string, unknown>> = [];
  return {
    applied,
    getListener: (): Listener | null => listener,
    onGlobalStateChange: (fn: Listener) => {
      listener = fn;
      return () => {
        listener = null;
      };
    },
    setGlobalState: (patch: Record<string, unknown>) => {
      applied.push(patch);
    },
  };
}

const STORAGE_KEY = 'micro-kernel:global-state-sync-test';

beforeEach(() => {
  // 强制走 storage 回退路径（happy-dom 可能实现 BroadcastChannel）
  vi.stubGlobal('BroadcastChannel', undefined);
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('global-state-sync', () => {
  it('本地变更写入同步键', () => {
    const api = createFakeApi();
    enableGlobalStateCrossTabSync(api, { channelName: 'x', storageKey: STORAGE_KEY });

    const listener = api.getListener();
    if (listener) listener({ theme: 'dark' });

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw as string)).toEqual({
      type: 'global-state-patch',
      patch: { theme: 'dark' },
    });
  });

  it('远端 storage 事件应用补丁且不回环外发', () => {
    const api = createFakeApi();
    enableGlobalStateCrossTabSync(api, { channelName: 'x', storageKey: STORAGE_KEY });

    const remote = JSON.stringify({
      type: 'global-state-patch',
      patch: { theme: 'light' },
    });
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: remote }));

    expect(api.applied).toEqual([{ theme: 'light' }]);
    // 防回环：应用远端补丁不得再次写入 storage
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('keys 白名单只同步声明过的切片', () => {
    const api = createFakeApi();
    enableGlobalStateCrossTabSync(api, {
      channelName: 'x',
      storageKey: STORAGE_KEY,
      keys: ['theme'],
    });

    const listener = api.getListener();
    if (listener) listener({ theme: 'dark', token: 'secret' });
    const raw = localStorage.getItem(STORAGE_KEY);
    const envelope = JSON.parse(raw as string) as { patch: Record<string, unknown> };
    expect(envelope.patch).toEqual({ theme: 'dark' });
  });

  it('stop() 后本地变更不再广播且订阅取消', () => {
    const api = createFakeApi();
    const stop = enableGlobalStateCrossTabSync(api, { channelName: 'x', storageKey: STORAGE_KEY });

    stop();
    expect(api.getListener()).toBeNull();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
