/**
 * use-version-update 单元测试
 *
 * 覆盖：
 * 1. 非更新结果直接忽略（不弹通知）
 * 2. 同一 appName@version 去重，只提示一次
 * 3. 「立即刷新」回调链路：清缓存 → 卸载 → 重新激活当前路由
 * 4. 关闭通知触发延迟生效标记写入与提示
 * 5. 延迟标记消费语义（读后即清）与重置
 *
 * @path main\src\hooks\__tests__\use-version-update.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';

/** 假运行时与通知 mock（vi.hoisted 保证 mock 工厂可用） */
const { fakeRuntime, showNotificationInfo, showToastInfo } = vi.hoisted(() => ({
  fakeRuntime: {
    clearManifestCache: vi.fn(),
    unmountApp: vi.fn(async () => ({ name: 'app-a', success: true })),
    navigateTo: vi.fn(),
  },
  showNotificationInfo: vi.fn(),
  showToastInfo: vi.fn(),
}));

vi.mock('#/bootstrap', () => ({
  microRuntime: fakeRuntime,
}));

vi.mock('@ydsz/notification', () => ({
  showNotification: { info: showNotificationInfo },
  showToast: { info: showToastInfo },
}));

vi.mock('#/locales', () => ({
  $t: (key: string, params?: Record<string, unknown>) =>
    params ? `${key}:${JSON.stringify(params)}` : key,
}));

import type { VersionUpdateResult } from '@ydsz/micro-kernel';
import { STORAGE_KEYS } from '@ydsz/micro-kernel';

import {
  applyImmediateVersionRefresh,
  consumeDeferredVersionRefresh,
  deferVersionRefresh,
  handleVersionUpdateResult,
  hasPendingVersionRefresh,
  resetVersionUpdateState,
} from '../use-version-update';

/** 构造版本更新结果 */
function makeResult(overrides: Partial<VersionUpdateResult> = {}): VersionUpdateResult {
  return {
    appName: 'app-a',
    currentVersion: '1.0.0',
    latestVersion: '1.1.0',
    hasUpdate: true,
    manifest: {} as VersionUpdateResult['manifest'],
    ...overrides,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  resetVersionUpdateState();
  fakeRuntime.clearManifestCache.mockClear();
  fakeRuntime.unmountApp.mockClear();
  fakeRuntime.navigateTo.mockClear();
});

describe('handleVersionUpdateResult', () => {
  it('hasUpdate=false 时不弹通知', () => {
    handleVersionUpdateResult(makeResult({ hasUpdate: false }));
    expect(showNotificationInfo).not.toHaveBeenCalled();
  });

  it('首次更新弹通知并携带 i18n 文案', () => {
    handleVersionUpdateResult(makeResult());
    expect(showNotificationInfo).toHaveBeenCalledTimes(1);

    const options = showNotificationInfo.mock.calls[0]![0] as {
      title: string;
      description: string;
      duration: number;
      action: { label: string; onClick: () => void };
      onClose: () => void;
    };
    expect(options.title).toContain('microKernel.versionUpdate.title');
    expect(options.description).toContain('1.0.0');
    expect(options.description).toContain('1.1.0');
    // 常驻直到用户处理
    expect(options.duration).toBe(0);
    expect(typeof options.action.onClick).toBe('function');
    expect(typeof options.onClose).toBe('function');
  });

  it('同一 appName@version 重复结果只提示一次', () => {
    handleVersionUpdateResult(makeResult());
    handleVersionUpdateResult(makeResult());
    expect(showNotificationInfo).toHaveBeenCalledTimes(1);
  });

  it('不同版本再次更新可再次提示', () => {
    handleVersionUpdateResult(makeResult());
    handleVersionUpdateResult(makeResult({ latestVersion: '1.2.0' }));
    expect(showNotificationInfo).toHaveBeenCalledTimes(2);
  });
});

describe('applyImmediateVersionRefresh', () => {
  it('清缓存 → 卸载 → 以当前路径重新激活', async () => {
    const ok = await applyImmediateVersionRefresh('app-a');
    expect(ok).toBe(true);
    expect(fakeRuntime.clearManifestCache).toHaveBeenCalledTimes(1);
    expect(fakeRuntime.unmountApp).toHaveBeenCalledWith('app-a');
    expect(fakeRuntime.navigateTo).toHaveBeenCalledWith(
      `${window.location.pathname}${window.location.search}`,
    );
  });

  it('通知的「立即刷新」按钮触发同一链路', async () => {
    handleVersionUpdateResult(makeResult());
    const options = showNotificationInfo.mock.calls[0]![0] as {
      action: { onClick: () => void };
    };
    options.action.onClick();
    // onClick 内部为异步触发，等待微任务收敛
    await Promise.resolve();
    await Promise.resolve();
    expect(fakeRuntime.clearManifestCache).toHaveBeenCalled();
    expect(fakeRuntime.unmountApp).toHaveBeenCalledWith('app-a');
  });
});

describe('deferVersionRefresh / consume', () => {
  it('关闭通知写入延迟标记并提示', () => {
    handleVersionUpdateResult(makeResult());
    const options = showNotificationInfo.mock.calls[0]![0] as { onClose: () => void };
    options.onClose();

    expect(hasPendingVersionRefresh()).toBe(true);
    expect(showToastInfo).toHaveBeenCalledTimes(1);
    expect(consumeDeferredVersionRefresh('app-a')).toBe('1.1.0');
    // 读后即清
    expect(consumeDeferredVersionRefresh('app-a')).toBeNull();
    expect(hasPendingVersionRefresh()).toBe(false);
  });

  it('未知应用返回 null', () => {
    expect(consumeDeferredVersionRefresh('not-exist')).toBeNull();
  });

  it('手动 defer 后持久化到内核命名空间', () => {
    deferVersionRefresh('app-b', '2.0.0');
    const raw = localStorage.getItem(STORAGE_KEYS.DEFERRED_VERSION);
    expect(raw).toContain('app-b');
    expect(raw).toContain('2.0.0');
  });
});
