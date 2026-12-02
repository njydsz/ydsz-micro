/**
 * @ydsz-core/advanced-table 包出口。
 *
 * <p>重依赖/复杂交互组件独立包：与 ydsz-ui 的分工是「ydsz-ui 提供原子组件，
 * advanced-table 提供表格领域组合」（列配置、持久化、编辑态、虚拟滚动增强），
 * 避免继续膨胀 ydsz-ui 的 data-table 目录。
 *
 * @path comm\@core\ui-kit\advanced-table\src\index.ts
 * @author ydsz-team
 * @since 0.1.0
 */
export * from './components';
export * from './composables';
