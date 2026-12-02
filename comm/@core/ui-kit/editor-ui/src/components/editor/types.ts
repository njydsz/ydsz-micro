/**
 * YdEditor Props 与类型。
 *
 * @path comm\@core\ui-kit\editor-ui\src\components\editor\types.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** 编辑器模式 */
export type EditorMode = 'richtext' | 'markdown';

/** YdEditor Props */
export interface EditorProps {
  /** 双向绑定值（富文本 HTML 或 Markdown 纯文本，取决于 mode） */
  modelValue?: string;
  /** 占位文案（i18n key 或原始文案） */
  placeholder?: string;
  /** 编辑模式：富文本 / Markdown（P1-8c 实现） */
  mode?: EditorMode;
  /** 是否只读 */
  readonly?: boolean;
}
