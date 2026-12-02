/**
 * Shadow 档端到端挂载链路测试（v4.5 P1-04 / ADR-010 验收）
 *
 * 用假子应用导出驱动真实 lifecycle.activateApp，验证：
 * - 内核为 shadow 档创建宿主并把子应用挂到 ShadowRoot
 * - mountProps.container / shadowRoot 注入正确（弹层定向约定）
 * - 卸载后宿主与 shadow 树被清理
 *
 * @path comm\effects\micro-kernel\src\shadow-lifecycle.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { MicroAppConfig } from '@ydsz/micro-runtime';

import { activateApp, deactivateApp } from './lifecycle';
import { createAppInstance } from './scheduler';
import { SHADOW_HOST_ATTR } from './shadow-container';

/** 最小子应用配置 */
function makeShadowConfig(): MicroAppConfig {
  return {
    name: 'shadow-demo',
    entry: 'http://localhost:5999/shadow-demo/',
    container: '#shadow-demo-container',
    activeRule: '/shadow-demo',
    sandbox: 'shadow',
  } as MicroAppConfig;
}

let container: HTMLElement;

beforeEach(() => {
  container = document.createElement('div');
  container.id = 'shadow-demo-container';
  document.body.appendChild(container);
});

afterEach(() => {
  container.remove();
});

describe('shadow 档生命周期', () => {
  it('activateApp 将子应用挂载到 ShadowRoot 并注入 shadowRoot', async () => {
    const config = makeShadowConfig();
    const instance = createAppInstance(config);

    let receivedContainer: unknown;
    let receivedShadowRoot: unknown;
    instance.exports = {
      mount: vi.fn((props: { container?: unknown; shadowRoot?: unknown }) => {
        receivedContainer = props.container;
        receivedShadowRoot = props.shadowRoot;
        const node = document.createElement('div');
        node.id = 'shadow-demo-root';
        (props.container as HTMLElement).appendChild(node);
      }),
      unmount: vi.fn(),
    };

    await activateApp(instance, container);

    // 宿主与 shadow 树就位
    const host = container.querySelector(`[${SHADOW_HOST_ATTR}="shadow-demo"]`);
    expect(host).not.toBeNull();
    const shadow = host?.shadowRoot;
    expect(shadow).toBeTruthy();
    // 子应用渲染到了 shadow 树内
    expect(shadow?.querySelector('#shadow-demo-root')).not.toBeNull();
    // 注入约定：container 与 shadowRoot 均为该 ShadowRoot
    expect(receivedContainer).toBe(shadow);
    expect(receivedShadowRoot).toBe(shadow);
    // 沙箱策略类型正确
    expect(instance.strategy?.type).toBe('shadow');
  });

  it('对照组：snapshot 档挂载到普通容器且不创建 shadow 宿主', async () => {
    const config = { ...makeShadowConfig(), name: 'plain-demo', sandbox: 'snapshot' } as MicroAppConfig;
    const instance = createAppInstance(config);

    let receivedContainer: unknown;
    instance.exports = {
      mount: vi.fn((props: { container?: unknown }) => {
        receivedContainer = props.container;
      }),
      unmount: vi.fn(),
    };

    await activateApp(instance, container);

    expect(receivedContainer).toBe(container);
    expect(container.querySelector(`[${SHADOW_HOST_ATTR}]`)).toBeNull();
    expect(instance.strategy?.type).toBe('snapshot');
  });

  it('deactivateApp（非保活）移除宿主且不残留', async () => {
    const config = makeShadowConfig();
    const instance = createAppInstance(config);
    instance.exports = { mount: vi.fn(), unmount: vi.fn() };

    await activateApp(instance, container);
    await deactivateApp(instance, false);

    expect(container.querySelector(`[${SHADOW_HOST_ATTR}]`)).toBeNull();
    expect(container.dataset.microApp).toBeUndefined();
  });
});
