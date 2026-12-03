/**
 * @ydsz-core/ydsz-ui 包的 unbuild 构建配置
 *
 * @path comm\@core\ui-kit\ydsz-ui\build.config.ts
 */
import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  clean: true,
  declaration: true,
  // 泛型组件单独构建（不走 declaration 检查，vue-tsc 无法推断其 Props 类型）
  failOnWarn: false,
  entries: [
    {
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*.vue'],
      loaders: ['vue'],
    },
    {
      builder: 'mkdist',
      format: 'esm',
      input: './src',
      loaders: ['js'],
      pattern: ['**/*.ts'],
    },
    {
      // 仅显式拷贝样式资源：旧的全量 `**/*` 会把未编译的 .vue 源码与测试产物
      // （junit.xml 等）一并复制进 dist，导致 Node/SSR 消费时直接解析失败。
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*.css'],
    },
  ],
});
