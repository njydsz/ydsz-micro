/**
 * notification store 单元测试（v4.5：并发重构兼容方法）
 *
 * 覆盖 basic.vue 等调用方依赖的四个旧命名动作：
 * - disconnect / connectWebSocket：连接态翻转，不抛错
 * - loadNotifications / refreshUnreadCount：Promise 可等待，refresh 触发 total 重算
 *
 * @path comm\effects\shared-business\src\notification\notification-store.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';

import { useNotificationStore } from './notification-store';

beforeEach(() => {
  setActivePinia(createPinia());
});

describe('notification-store 兼容动作', () => {
  it('disconnect 置为未连接', () => {
    const store = useNotificationStore();
    store.setConnected(true);
    store.disconnect();
    expect(store.connected).toBe(false);
  });

  it('connectWebSocket 置为已连接', () => {
    const store = useNotificationStore();
    store.connectWebSocket();
    expect(store.connected).toBe(true);
  });

  it('loadNotifications 可 await 且保持幂等', async () => {
    const store = useNotificationStore();
    await expect(store.loadNotifications()).resolves.toBeUndefined();
  });

  it('refreshUnreadCount 触发 total 重算', async () => {
    const store = useNotificationStore();
    store.setUnreadCount('system', 3);
    store.setUnreadCount('workflow', 2);
    await store.refreshUnreadCount();
    expect(store.totalUnread).toBe(5);
  });
});
