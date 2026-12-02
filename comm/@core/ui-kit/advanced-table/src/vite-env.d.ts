/// <reference types="vite/client" />

/**
 * Vue SFC 模块声明：包内 `.vue` 相互引用时提供类型入口。
 *
 * @path comm\@core\ui-kit\advanced-table\src\vite-env.d.ts
 * @author ydsz-team
 * @since 0.1.0
 */
declare module '*.vue' {
  import type { DefineComponent } from 'vue';

  const component: DefineComponent<object, object, unknown>;
  export default component;
}
