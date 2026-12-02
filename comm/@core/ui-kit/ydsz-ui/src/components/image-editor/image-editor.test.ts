/**
 * YdImageEditor 组件测试 —— 渲染结构、预览开关与暴露方法契约。
 *
 * <p>说明：组件核心交互（canvas 绘制 / 拖拽裁剪 / resize）依赖真实浏览器
 * 布局与 Canvas API，happy-dom 无法覆盖；该部分由 E2E/视觉回归承担，
 * 此处验证可确定性的结构与对外契约。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\image-editor\image-editor.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import type { ImageEditorExpose } from './image-editor-types';

import YdImageEditor from './image-editor.vue';

describe('YdImageEditor', () => {
  it('渲染画布与预览侧栏（默认 showPreview=true）', () => {
    const wrapper = mount(YdImageEditor);
    expect(wrapper.find('canvas').exists()).toBe(true);
    expect(wrapper.find('.yd-preview-sidebar').exists()).toBe(true);
  });

  it('showPreview=false 时不渲染预览侧栏', () => {
    const wrapper = mount(YdImageEditor, { props: { showPreview: false } });
    expect(wrapper.find('.yd-preview-sidebar').exists()).toBe(false);
  });

  it('暴露 getCropRect / applyCrop / reset 方法', () => {
    const wrapper = mount(YdImageEditor);
    const vm = wrapper.vm as unknown as ImageEditorExpose;
    expect(typeof vm.getCropRect).toBe('function');
    expect(typeof vm.applyCrop).toBe('function');
    expect(typeof vm.reset).toBe('function');
    expect(vm.getCropRect()).toBeNull();
  });

  it('defaultCrop 未生效于未加载图片时保持 cropRect=null（懒初始化）', () => {
    const wrapper = mount(YdImageEditor, {
      props: { defaultCrop: { x: 10, y: 10, width: 100, height: 100 } },
    });
    const vm = wrapper.vm as unknown as ImageEditorExpose;
    expect(vm.getCropRect()).toBeNull();
  });
});
