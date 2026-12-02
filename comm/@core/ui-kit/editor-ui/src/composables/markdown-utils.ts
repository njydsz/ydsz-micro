/**
 * Markdown 命令与渲染工具（editor-ui 轻量内核，P1-8c）。
 *
 * <p>安全约定：预览渲染前必须先 `escapeHtml`，仅开放白名单标签
 * （strong/em/code/del/h1~h3/ul/ol/li/blockquote/p/br），杜绝 XSS。
 * 完整富文本（TipTap）作为可选增强路径记录在包 README。
 *
 * @path comm\@core\ui-kit\editor-ui\src\composables\markdown-utils.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** HTML 转义（预览渲染第一道工序） */
export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * 受限 Markdown 预览渲染：输入先整体转义，再按行应用白名单规则。
 *
 * @remarks 只支持标题/列表/引用/分隔线与行内 strong/em/code/del/link-text，
 * 不输出 script/事件属性；链接以纯文本形式展示 href，避免 javascript: 协议。
 */
export function renderMarkdownPreview(source: string): string {
  const escaped = escapeHtml(source);
  const lines = escaped.split('\n');
  const html: string[] = [];
  let inList: 'ul' | 'ol' | null = null;

  const closeList = () => {
    if (inList) {
      html.push(`</${inList}>`);
      inList = null;
    }
  };

  for (const line of lines) {
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      closeList();
      const level = heading[1]!.length;
      html.push(`<h${level}>${renderInline(heading[2]!)}</h${level}>`);
      continue;
    }

    const ulItem = /^[-*]\s+(.*)$/.exec(line);
    if (ulItem) {
      if (inList !== 'ul') {
        closeList();
        html.push('<ul>');
        inList = 'ul';
      }
      html.push(`<li>${renderInline(ulItem[1]!)}</li>`);
      continue;
    }

    const olItem = /^\d+\.\s+(.*)$/.exec(line);
    if (olItem) {
      if (inList !== 'ol') {
        closeList();
        html.push('<ol>');
        inList = 'ol';
      }
      html.push(`<li>${renderInline(olItem[1]!)}</li>`);
      continue;
    }

    // 注意：整段先做了 HTML 转义，'>' 已成 '&gt;'，这里必须按转义形态匹配
    if (/^&gt;\s?/.test(line)) {
      closeList();
      html.push(`<blockquote>${renderInline(line.replace(/^&gt;\s?/, ''))}</blockquote>`);
      continue;
    }

    if (/^(---+|\*\*\*+)$/.test(line.trim())) {
      closeList();
      html.push('<hr />');
      continue;
    }

    closeList();
    if (line.trim() === '') {
      html.push('<br />');
    } else {
      html.push(`<p>${renderInline(line)}</p>`);
    }
  }

  closeList();
  return html.join('\n');
}

/** 行内白名单渲染：strong / em / code / del（按序替换，均作用于已转义文本） */
export function renderInline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/~~([^~]+)~~/g, '<del>$1</del>');
}

/** 选区包裹：在 textarea 选区前后插入标记（用于工具栏命令） */
export function wrapSelection(
  value: string,
  selectionStart: number,
  selectionEnd: number,
  before: string,
  after = before,
): { value: string; start: number; end: number } {
  const selected = value.slice(selectionStart, selectionEnd) || 'text';
  const next = `${value.slice(0, selectionStart)}${before}${selected}${after}${value.slice(selectionEnd)}`;
  return {
    value: next,
    start: selectionStart + before.length,
    end: selectionStart + before.length + selected.length,
  };
}

/** 行首插入（标题/列表/引用命令） */
export function prefixLines(
  value: string,
  selectionStart: number,
  selectionEnd: number,
  prefix: string,
): { value: string; start: number; end: number } {
  const lineStart = value.lastIndexOf('\n', Math.max(0, selectionStart - 1)) + 1;
  const lineEndIdx = value.indexOf('\n', selectionEnd);
  const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
  const block = value.slice(lineStart, lineEnd);
  const nextBlock = block
    .split('\n')
    .map((l) => (l.startsWith(prefix) ? l.slice(prefix.length) : `${prefix}${l}`))
    .join('\n');
  const next = `${value.slice(0, lineStart)}${nextBlock}${value.slice(lineEnd)}`;
  return { value: next, start: lineStart, end: lineStart + nextBlock.length };
}
