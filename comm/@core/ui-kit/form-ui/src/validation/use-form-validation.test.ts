/**
 * resolveFormErrorMessage / useFormValidation messageResolver 测试（P1-7）。
 *
 * <p>说明：集成链路（校验触发后错误写入）依赖 vee-validate 表单级注册与宿主
 * 渲染时序，由真实表单页/E2E 覆盖；此处验证解析逻辑本身与 defineField 绑定契约。
 *
 * @path comm\@core\ui-kit\form-ui\src\validation\use-form-validation.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { defineComponent } from 'vue';
import { mount } from '@vue/test-utils';
import { z } from 'zod';

import { resolveFormErrorMessage, useFormValidation } from './use-form-validation';

describe('resolveFormErrorMessage', () => {
  it('空消息原样返回 undefined', () => {
    expect(resolveFormErrorMessage(undefined, { name: 'a' }, (m) => `[x] ${m}`)).toBeUndefined();
  });

  it('未配置 resolver 时透传原始消息', () => {
    expect(resolveFormErrorMessage('required', { name: 'a' })).toBe('required');
  });

  it('配置 resolver 时输出转换文案并携带字段上下文', () => {
    const result = resolveFormErrorMessage('required', { name: 'username' }, (m, ctx) => {
      return `${ctx.name}:${m}`;
    });
    expect(result).toBe('username:required');
  });
});

describe('useFormValidation defineField 绑定', () => {
  it('defineField 暴露 value/errorMessage 且初始无错误', () => {
    const Host = defineComponent({
      setup() {
        const handle = useFormValidation<{ name: string }>({
          initialValues: { name: '' },
          validationSchema: z.object({ name: z.string().min(2) }),
          messageResolver: (m, ctx) => `[i18n:${ctx.name}] ${m}`,
        });
        const field = handle.defineField('name');
        return { field };
      },
      render() {
        return null;
      },
    });
    const wrapper = mount(Host);
    const field = (wrapper.vm as unknown as { field: { value: unknown; errorMessage?: string } }).field;
    expect(field).toBeTruthy();
    expect(field.errorMessage).toBeUndefined();
  });
});
