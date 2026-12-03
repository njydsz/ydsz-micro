import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const ydszUiSrcEntry = fileURLToPath(
  new URL('../../comm/@core/ui-kit/ydsz-ui/src/index.ts', import.meta.url),
);

export default defineConfig({
  // workspace 包（@ydsz-core/*）exports 带 development 条件指向 src，
  // 这里再显式 alias 到源码入口：SSR 构建时绕开 dist 中未编译的 .vue 拷贝。
  resolve: {
    conditions: ['development'],
    alias: {
      '@ydsz-core/ydsz-ui/components': fileURLToPath(
        new URL('../../comm/@core/ui-kit/ydsz-ui/src/components/index.ts', import.meta.url),
      ),
      '@ydsz-core/ydsz-ui': ydszUiSrcEntry,
      '@ydsz-core/ydsz-vue': fileURLToPath(
        new URL('../../comm/@core/ui-kit/ydsz-vue/src/index.ts', import.meta.url),
      ),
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
