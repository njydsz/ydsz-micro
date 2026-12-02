/**
 * 跨应用导航「段级前缀匹配」单元测试（v4.5 P1-07/08）
 *
 * @path main\src\composables\__tests__\use-cross-app-navigate.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { describe, expect, it } from 'vitest';

import { isInPrefix } from '../use-cross-app-navigate';

describe('isInPrefix', () => {
  it('精确命中应用根路径', () => {
    expect(isInPrefix('/ydsz-proj', '/ydsz-proj')).toBe(true);
  });

  it('命中子路径', () => {
    expect(isInPrefix('/ydsz-proj/execution/list', '/ydsz-proj')).toBe(true);
  });

  it('命中带 query 的根路径', () => {
    expect(isInPrefix('/ydsz-proj?tab=1', '/ydsz-proj')).toBe(true);
  });

  it('不误命中同前缀的其它路由（回归修复点）', () => {
    expect(isInPrefix('/ydsz-proj-other/list', '/ydsz-proj')).toBe(false);
  });

  it('空/异常输入安全返回 false', () => {
    expect(isInPrefix('', '/ydsz-proj')).toBe(false);
    expect(isInPrefix('/other', '/ydsz-proj')).toBe(false);
  });
});
