const RICH_TEXT_START =
  /^\s*<(?:p|h[1-6]|ul|ol|blockquote|pre|table|div|hr)(?=[\s/>])/i;

const escapeHtml = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

export const toFooterDescriptionHtml = (value) => {
  if (typeof value !== 'string' || !value.trim()) {
    return '<p></p>';
  }

  if (RICH_TEXT_START.test(value)) {
    return value;
  }

  return escapeHtml(value.replace(/\r\n?/g, '\n'))
    .split(/\n[ \t]*\n+/)
    .map(paragraph =>
      `<p>${paragraph.replace(/\n/g, '<br>')}</p>`
    )
    .join('');
};