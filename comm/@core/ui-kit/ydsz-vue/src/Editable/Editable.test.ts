/**
 * Editable 原语族测试（P1-6 平移自 radix-vue@1.9.17）。
 *
 * @path comm\@core\ui-kit\ydsz-vue\src\Editable\Editable.test.ts
 * @author ydsz-team
 * @license MIT (derived from radix-vue@1.9.17)
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';

import {
  EditablePreview,
  EditableRoot,
} from './index';

function createHost(props: Record<string, unknown> = {}, slots?: (ctx: { isEditing: boolean }) => ReturnType<typeof h>) {
  return defineComponent({
    setup() {
      return () =>
        h(EditableRoot as never, props, {
          default: slots ?? ((ctx: { isEditing: boolean }) => h('span', `editing=${ctx.isEditing}`)),
        });
    },
  });
}

describe('Editable', () => {
  it('默认非编辑态，向 slot 暴露 isEditing=false', () => {
    const wrapper = mount(createHost());
    expect(wrapper.text()).toContain('editing=false');
  });

  it('startWithEditMode=true 时暴露 isEditing=true', () => {
    const wrapper = mount(createHost({ startWithEditMode: true }));
    expect(wrapper.text()).toContain('editing=true');
  });

  it('preview 在 Root 内渲染 modelValue 文本', () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(EditableRoot as never, { modelValue: 'hello' }, {
            default: () => h(EditablePreview),
          });
      },
    });
    const wrapper = mount(Host);
    expect(wrapper.text()).toContain('hello');
  });
});
