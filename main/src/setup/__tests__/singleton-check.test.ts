/**
 * singleton-check 单元测试
 *
 * 覆盖：
 * 1. 无指纹时报告 MISSING_IMPORTMAP 级问题且 ok=false
 * 2. 核心依赖齐全且为同源 URL 时通过
 * 3. 缺少任一核心依赖时给出该依赖的修复指引
 * 4. 指向公网 CDN 时给出自托管失效提示
 *
 * @path main\src\setup\__tests__\singleton-check.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  checkSharedDependencySingletons,
  getSharedDependencyFingerprint,
  REQUIRED_SINGLETON_DEPS,
} from '../singleton-check';

/** 挂载指纹到 window（与 importmap 插件注入同键） */
function setFingerprint(value: Record<string, string>): void {
  (window as unknown as Record<string, unknown>).__YDSZ_SHARED_DEPS__ = value;
}

beforeEach(() => {
  delete (window as unknown as Record<string, unknown>).__YDSZ_SHARED_DEPS__;
});

afterEach(() => {
  delete (window as unknown as Record<string, unknown>).__YDSZ_SHARED_DEPS__;
});

describe('checkSharedDependencySingletons', () => {
  it('未注入指纹时 ok=false 并给出修复指引', () => {
    const result = checkSharedDependencySingletons();
    expect(result.ok).toBe(false);
    expect(result.fingerprint).toEqual({});
    expect(result.issues.join('\n')).toContain('sync:shared-deps');
  });

  it('核心依赖齐全且同源时通过', () => {
    setFingerprint({
      vue: '/vendor/esm.sh/_starvue@3.5.42/index.js',
      pinia: '/vendor/esm.sh/_starpinia@3.0.3/index.js',
      'vue-router': '/vendor/esm.sh/_starvue-router@4.5.1/index.js',
    });
    const result = checkSharedDependencySingletons();
    expect(result.ok).toBe(true);
    expect(result.issues).toHaveLength(0);
    expect(Object.keys(result.fingerprint).sort()).toEqual([...REQUIRED_SINGLETON_DEPS].sort());
  });

  it('缺少 vue-router 时点名该依赖', () => {
    setFingerprint({ vue: '/vendor/vue.js', pinia: '/vendor/pinia.js' });
    const result = checkSharedDependencySingletons();
    expect(result.ok).toBe(false);
    expect(result.issues.join('\n')).toContain('vue-router');
  });

  it('核心依赖指向公网 CDN 时提示自托管失效', () => {
    setFingerprint({
      vue: 'https://esm.sh/vue@3.5.42',
      pinia: '/vendor/pinia.js',
      'vue-router': '/vendor/router.js',
    });
    const result = checkSharedDependencySingletons();
    expect(result.ok).toBe(false);
    expect(result.issues.join('\n')).toContain('CDN');
  });

  it('getSharedDependencyFingerprint 返回副本，外部改写不影响内部读取', () => {
    setFingerprint({ vue: '/vendor/vue.js' });
    const snapshot = getSharedDependencyFingerprint();
    snapshot.vue = 'mutated';
    expect(getSharedDependencyFingerprint().vue).toBe('/vendor/vue.js');
  });
});
