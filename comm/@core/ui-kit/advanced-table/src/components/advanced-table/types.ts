/**
 * YdAdvancedTable 列定义与公共类型。
 *
 * @path comm\@core\ui-kit\advanced-table\src\components\advanced-table\types.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** 高级表格列定义（P1-8a 将扩展嵌套表头 / 列固定 / 宽度拖拽） */
export interface AdvancedTableColumn {
  /** 列键名，同时作为数据字段名 */
  key: string;
  /** 表头文案（i18n key 或原始文案） */
  title: string;
  /** 是否允许排序 */
  sortable?: boolean;
}

/** 行数据类型：至少包含 rowKey 指定的字段 */
export type AdvancedTableRow = Record<string, unknown>;

/** YdAdvancedTable Props */
export interface AdvancedTableProps {
  /** 列定义 */
  columns?: AdvancedTableColumn[];
  /** 数据源 */
  data?: AdvancedTableRow[];
  /** 是否启用虚拟滚动（大数据集建议开启） */
  virtual?: boolean;
  /** 行唯一键字段名 */
  rowKey?: string;
}
