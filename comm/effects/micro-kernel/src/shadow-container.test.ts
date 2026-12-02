/**
 * shadow-container 单元测试（v4.5 P1-04）
 *
 * @path comm\effects\micro-kernel\src\shadow-container.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  adoptSubAppStyles,
  ensureShadowHost,
  mountSubAppToContainer,
  removeShadowHost,
  SHADOW_HOST_ATTR,
} from './shadow-container';

let container: HTMLElement;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  container.remove();
  document.head.querySelectorAll('link[data-test-style], style[data-vite-dev-id]').forEach((n) =>
    n.remove(),
  );
});

describe('ensureShadowHost', () => {
  it('在容器内创建宿主并挂载 open ShadowRoot', () => {
    const { host, target } = ensureShadowHost(container, 'agent-web');

    expect(host.getAttribute(SHADOW_HOST_ATTR)).toBe('agent-web');
    expect(container.contains(host)).toBe(true);
    expect(target).toBeInstanceOf(ShadowRoot);
    expect(target.mode).toBe('open');
  });

  it('同一容器重复调用复用宿主', () => {
    const first = ensureShadowHost(container, 'agent-web');
    const second = ensureShadowHost(container, 'agent-web');

    expect(second.host).toBe(first.host);
    expect(container.querySelectorAll(`[${SHADOW_HOST_ATTR}]`)).toHaveLength(1);
  });
});

describe('adoptSubAppStyles', () => {
  it('按 manifest CSS URL 精确迁入 link 样式', () => {
    const { target } = ensureShadowHost(container, 'agent-web');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/assets/agent-web.css';
    link.setAttribute('data-test-style', '1');
    document.head.appendChild(link);

    adoptSubAppStyles(target, ['/assets/agent-web.css']);

    const adopted = target.querySelector('link[data-micro-adopted-style="link"]');
    expect(adopted?.getAttribute('href')).toBe('/assets/agent-web.css');
  });

  it('无 manifest 信息时不误迁其它子应用样式', () => {
    const { target } = ensureShadowHost(container, 'agent-web');
    const other = document.createElement('link');
    other.rel = 'stylesheet';
    other.href = '/assets/other-app.css';
    document.head.appendChild(other);

    adoptSubAppStyles(target, []);

    expect(target.querySelector('link')).toBeNull();
  });
});

describe('mountSubAppToContainer', () => {
  it('非 shadow 档原样返回宿容器', () => {
    for (const type of ['snapshot', 'proxy', 'iframe'] as const) {
      expect(mountSubAppToContainer(type, container, 'app-a')).toBe(container);
    }
  });

  it('shadow 档返回 ShadowRoot 并迁入 manifest CSS', () => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/assets/shadow-app.css';
    document.head.appendChild(link);

    const target = mountSubAppToContainer('shadow', container, 'agent-web', [
      '/assets/shadow-app.css',
    ]);

    expect(target).toBeInstanceOf(ShadowRoot);
    expect(
      (target as ShadowRoot).querySelector('link[data-micro-adopted-style="link"]'),
    ).not.toBeNull();
    expect(container.querySelector(`[${SHADOW_HOST_ATTR}]`)).not.toBeNull();
  });
});

describe('removeShadowHost', () => {
  it('移除宿主且不残留 shadow 树', () => {
    ensureShadowHost(container, 'agent-web');
    removeShadowHost(container);

    expect(container.querySelector(`[${SHADOW_HOST_ATTR}]`)).toBeNull();
  });

  it('重复移除不抛错', () => {
    ensureShadowHost(container, 'agent-web');
    removeShadowHost(container);
    expect(() => removeShadowHost(container)).not.toThrow();
  });
});
