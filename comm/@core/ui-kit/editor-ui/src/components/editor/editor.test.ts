/**
 * YdEditor 组件测试 —— v-model、预览与 Markdown 命令契约。
 *
 * @path comm\@core\ui-kit\editor-ui\src\components\editor\editor.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdEditor from './YdEditor.vue';

describe('YdEditor', () => {
  it('默认 markdown 模式渲染输入区并回显 modelValue', () => {
    const wrapper = mount(YdEditor, { props: { modelValue: '# Hello' } });
    const textarea = wrapper.find('[data-role="editor-input"]');
    expect(textarea.exists()).toBe(true);
    expect((textarea.element as HTMLTextAreaElement).value).toBe('# Hello');
  });

  it('输入触发 update:modelValue', async () => {
    const wrapper = mount(YdEditor, { props: { modelValue: '' } });
    await wrapper.find('textarea').setValue('next');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['next']);
  });

  it('preview=true 时渲染白名单预览 HTML', () => {
    const wrapper = mount(YdEditor, { props: { modelValue: '# Hi\n\n**bold**', preview: true } });
    const preview = wrapper.find('[data-role="editor-preview"]');
    expect(preview.exists()).toBe(true);
    expect(preview.html()).toContain('<h1>Hi</h1>');
    expect(preview.html()).toContain('<strong>bold</strong>');
  });

  it('预览对原始 HTML 做转义（防注入）', () => {
    const wrapper = mount(YdEditor, {
      props: { modelValue: '<script>alert(1)</script>', preview: true },
    });
    const preview = wrapper.find('[data-role="editor-preview"]');
    expect(preview.html()).not.toContain('<script>');
    expect(preview.html()).toContain('&lt;script&gt;');
  });

  it('工具栏命令按钮触发 update:modelValue（选区包裹）', async () => {
    const wrapper = mount(YdEditor, { props: { modelValue: 'abc' } });
    const boldButton = wrapper.findAll('button').find((b) => b.text() === 'B');
    expect(boldButton).toBeTruthy();
    // 无选区（selectionStart=End=0）时按占位逻辑包裹
    await boldButton!.trigger('click');
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0];
    expect(emitted).toContain('**');
  });

  it('readonly 映射为 disabled', () => {
    const wrapper = mount(YdEditor, { props: { readonly: true } });
    expect((wrapper.find('textarea').element as HTMLTextAreaElement).disabled).toBe(true);
  });
});
