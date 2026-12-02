/**
 * @ydsz-core/chart-ui 包的 unbuild 构建配置：mkdist 全量转译。
 *
 * <p>产物形态：src 下的 `.vue` 与 `.ts` 按原目录结构逐个转译，不做 bundle；
 * echarts 等重依赖由消费端提供（P1-8b 落地时按 catalog 声明），保持包体
 * tree-shaking 友好。
 *
 * @path comm\@core\ui-kit\chart-ui\build.config.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  clean: true,
  declaration: true,
  entries: [
    {
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*'],
    },
    {
      builder: 'mkdist',
      input: './src',
      loaders: ['vue'],
      pattern: ['**/*.vue'],
    },
    {
      builder: 'mkdist',
      format: 'esm',
      input: './src',
      loaders: ['js'],
      pattern: ['**/*.ts'],
    },
  ],
});
