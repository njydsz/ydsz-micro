import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

/** 将 workspace 包指向源码入口：SSR/浏览器构建绕开 dist 中的 jiti 包装与未编译 .vue 拷贝 */
const srcEntry = (relative: string): string => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  resolve: {
    conditions: ['development'],
    alias: {
      // shared：dist 多入口被 unbuild jiti 动态包装（浏览器不可用），全部走源码
      '@ydsz-core/shared/utils': srcEntry('../../comm/@core/base/shared/src/utils/index.ts'),
      '@ydsz-core/shared/constants': srcEntry('../../comm/@core/base/shared/src/constants/index.ts'),
      '@ydsz-core/shared/color': srcEntry('../../comm/@core/base/shared/src/color/index.ts'),
      '@ydsz-core/shared/cache': srcEntry('../../comm/@core/base/shared/src/cache/index.ts'),
      '@ydsz-core/shared/store': srcEntry('../../comm/@core/base/shared/src/store/index.ts'),
      '@ydsz-core/shared/global-state': srcEntry('../../comm/@core/base/shared/src/global-state.ts'),
      '@ydsz-core/shared/semver': srcEntry('../../comm/@core/base/shared/src/semver.ts'),
      // 其余被组件引用的 @ydsz-core 包同样直连源码，避免同类 dist 缺陷
      '@ydsz-core/composables': srcEntry('../../comm/@core/composables/src/index.ts'),
      '@ydsz-core/icons': srcEntry('../../comm/@core/base/icons/src/index.ts'),
      '@ydsz-core/typings': srcEntry('../../comm/@core/base/typings/src/index.ts'),
      '@ydsz-core/design-tokens/composables': srcEntry(
        '../../comm/@core/ui-kit/design-tokens/src/composables/index.ts',
      ),
      '@ydsz-core/design-tokens': srcEntry('../../comm/@core/ui-kit/design-tokens/src/index.ts'),
      '@ydsz-core/ydsz-ui/components': srcEntry(
        '../../comm/@core/ui-kit/ydsz-ui/src/components/index.ts',
      ),
      '@ydsz-core/ydsz-ui': srcEntry('../../comm/@core/ui-kit/ydsz-ui/src/index.ts'),
      '@ydsz-core/ydsz-vue': srcEntry('../../comm/@core/ui-kit/ydsz-vue/src/index.ts'),
    },
  },
  optimizeDeps: {
    include: ['vue', '@antv/g6', 'mermaid'],
  },
  ssr: {
    noExternal: ['vitepress'],
    resolve: {
      conditions: ['development'],
    },
  },
});
