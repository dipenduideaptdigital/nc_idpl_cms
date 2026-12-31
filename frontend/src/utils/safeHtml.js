import DOMPurify from 'dompurify';

export const safeHtml = (value) => DOMPurify.sanitize(
  typeof value === 'string' ? value : '',
  {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['iframe', 'object', 'embed', 'form', 'input',
      'button', 'textarea', 'select', 'base', 'meta', 'style'],
    FORBID_ATTR: ['srcdoc'],
  }
);

const validateNavigation = (value, fallback, allowContact) => {
  if (typeof value !== 'string' || !value.trim()) return fallback;
  const raw = value.trim();
  // Reject control characters and ambiguous backslash URL syntax.
  if (/[\u0000-\u001f\u007f\\]/.test(raw)) return fallback;
  try {
    const url = new URL(raw, 'https://nc-cms.invalid/');
    if (allowContact && ['mailto:', 'tel:'].includes(url.protocol)) return raw;
    if (!['http:', 'https:'].includes(url.protocol) ||
        url.username || url.password) return fallback;
    return raw;
  } catch {
    return fallback;
  }
};

// Form redirects may only navigate by HTTP(S).
export const safeNavigationUrl = (value, fallback = null) =>
  validateNavigation(value, fallback, false);

// Preserve legitimate email/phone links in regular CMS anchors.
export const safeLinkUrl = (value, fallback = '#') =>
  validateNavigation(value, fallback, true);