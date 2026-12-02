/**
 * @ydsz-core/advanced-table 包的 unbuild 构建配置：mkdist 全量转译。
 *
 * <p>产物形态：src 下的 `.vue` 与 `.ts` 按原目录结构逐个转译，不做 bundle；
 * 依赖全部 external 保留 import 原样，消费端可按需引入单个组件并复用宿主
 * 的 workspace 依赖单例。
 *
 * @path comm\@core\ui-kit\advanced-table\build.config.ts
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
