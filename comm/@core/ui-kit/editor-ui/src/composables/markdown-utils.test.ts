/**
 * markdown-utils 测试 —— 转义/行内渲染/选区命令。
 *
 * @path comm\@core\ui-kit\editor-ui\src\composables\markdown-utils.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { describe, expect, it } from 'vitest';

import {
  escapeHtml,
  prefixLines,
  renderInline,
  renderMarkdownPreview,
  wrapSelection,
} from './markdown-utils';

describe('escapeHtml', () => {
  it('转义五类危险字符', () => {
    expect(escapeHtml(`<img src=x onerror="alert('xss')">`)).toBe(
      '&lt;img src=x onerror=&quot;alert(&#39;xss&#39;)&quot;&gt;',
    );
  });
});

describe('renderMarkdownPreview', () => {
  it('标题/列表/引用/分隔线渲染为白名单标签', () => {
    const html = renderMarkdownPreview(['# Title', '', '- a', '- b', '', '> quote', '', '---'].join('\n'));
    expect(html).toContain('<h1>Title</h1>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<li>a</li>');
    expect(html).toContain('<blockquote>quote</blockquote>');
    expect(html).toContain('<hr />');
  });

  it('注入脚本被转义，不产生可执行标签', () => {
    const html = renderMarkdownPreview('<script>alert(1)</script>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('有序列表独立成组', () => {
    const html = renderMarkdownPreview('1. one\n2. two');
    expect(html).toContain('<ol>');
    expect(html).toContain('<li>one</li>');
  });
});

describe('renderInline', () => {
  it('strong/em/code/del', () => {
    expect(renderInline('**a** *b* `c` ~~d~~')).toBe(
      '<strong>a</strong> <em>b</em> <code>c</code> <del>d</del>',
    );
  });
});

describe('wrapSelection', () => {
  it('包裹选区并回传新光标区间', () => {
    const result = wrapSelection('hello world', 0, 5, '**', '**');
    expect(result.value).toBe('**hello** world');
    expect(result.start).toBe(2);
    expect(result.end).toBe(7);
  });

  it('空选区插入占位文本', () => {
    const result = wrapSelection('abc', 1, 1, '`', '`');
    expect(result.value).toBe('a`text`bc');
  });
});

describe('prefixLines', () => {
  it('对选区覆盖的行加前缀；已有前缀则移除（切换）', () => {
    const added = prefixLines('a\nb', 0, 2, '- ');
    expect(added.value).toBe('- a\n- b');

    const removed = prefixLines('- a\n- b', 0, 4, '- ');
    expect(removed.value).toBe('a\nb');
  });
});
