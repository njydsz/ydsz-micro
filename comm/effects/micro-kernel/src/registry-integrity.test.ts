/**
 * registry-integrity 单元测试（v4.5 P2-01）
 *
 * @path comm\effects\micro-kernel\src\registry-integrity.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { describe, expect, it } from 'vitest';

import { computeRegistryDigest, verifyRegistryIntegrity } from './registry-integrity';

/** 构造注册表 */
async function makeRegistry() {
  const base = {
    version: '2026-12-01T00:00:00.000Z',
    generatedBy: 'gen-registry.mjs',
    apps: [{ name: 'userinfo-web', activeRule: '/ydsz-user/' }],
  };
  return { ...base, integrity: await computeRegistryDigest(base) };
}

describe('registry-integrity', () => {
  it('相同内容摘要一致，且忽略 integrity 字段本身', async () => {
    const a = await makeRegistry();
    const b = await makeRegistry();
    expect(a.integrity).toBe(b.integrity);

    // 手动补写 integrity 不应影响复算结果
    expect(await computeRegistryDigest(a)).toBe(await computeRegistryDigest({ ...a }));
  });

  it('完整性匹配时通过', async () => {
    const registry = await makeRegistry();
    expect(await verifyRegistryIntegrity(registry)).toEqual({ ok: true });
  });

  it('缺失 integrity 返回 missing', async () => {
    const result = await verifyRegistryIntegrity({ version: 'x', apps: [] });
    expect(result).toEqual({ ok: false, reason: 'missing' });
  });

  it('内容被篡改返回 mismatch', async () => {
    const registry = await makeRegistry();
    (registry.apps[0] as { activeRule: string }).activeRule = '/hacked/';
    expect(await verifyRegistryIntegrity(registry)).toEqual({
      ok: false,
      reason: 'mismatch',
    });
  });
});
