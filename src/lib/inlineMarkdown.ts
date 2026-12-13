/**
 * Minimal inline Markdown for short profile strings: [text](url) links and
 * **bold**. Everything else is HTML-escaped, so the output is safe for set:html.
 */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function inlineMarkdown(source: string): string {
  return escapeHtml(source)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_match, text: string, href: string) => {
      const external = href.startsWith('http');
      const attrs = external ? ' target="_blank" rel="noreferrer"' : '';
      return `<a href="${href}"${attrs}>${text}</a>`;
    });
}

/** Plain-text version for meta descriptions and other non-HTML contexts. */
export function stripInlineMarkdown(source: string): string {
  return source
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}
