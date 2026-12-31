import DOMPurify from 'dompurify';
export const MEGA_MENU_KEY = 'global_offerings_mega_menu';
export const DEFAULT_MEGA_MENU = {
  label: 'OFFERINGS',
  headingLine1: 'Lorem Ipsum Dolor',
  headingLine2: 'Sit Amet, Consectetur',
  description: "Liquid landscapes mirrored in mindful art,\na living mandala's heart.",
  tagline: 'RESET . RENEW . REBUILD',
  ripple: {
    title: 'Ripple',
    image: '',
    logo: '',
    href: ''
  },
  gulmo: {
    title: 'Gulmo',
    image: '',
    logo: '',
    href: ''
  },
  prakriti: {
  title: 'Prakriti LAB',
  image: '',
  logo: '',
  href: '',
  description: 'Elevate your indoor spaces with lush, green gardens tailored to thrive in various home environments.' },
};

export function mergeMegaMenu(content) {
  const source = content && typeof content === 'object' ? content : {};
  const merge = (defaults, values) => Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => {
    const value = values?.[key];
    return [key, typeof fallback === 'object' ? merge(fallback, value) : typeof value === 'string' && value.trim() ? value : fallback];
  }));
  return merge(DEFAULT_MEGA_MENU, source);
}
export const MEGA_MENU_DESCRIPTION_MAX_LENGTH = 12000;

export function megaMenuDescriptionHtml(value, { allowLinks = true } = {}) {
  const text = typeof value === 'string' ? value : '';
  const containsHtml = /<\/?(?:p|br|h[1-6]|strong|b|em|i|u|s|strike|del|span|mark|sub|sup|ul|ol|li|blockquote|code|pre|hr|table|thead|tbody|tfoot|tr|td|th|colgroup|col|a|div)(?=[\s/>])/i.test(text);

  const html = containsHtml
    ? text
    : '<p>' + text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\r\n?|\n/g, '<br>') + '</p>';

  const fragment = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'del',
      'span', 'mark', 'sub', 'sup', 'ul', 'ol', 'li',
      'blockquote', 'code', 'pre', 'hr', 'a', 'div',
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'colgroup', 'col'
    ],
    ALLOWED_ATTR: [
      'style', 'href', 'title', 'start', 'colspan', 'rowspan',
      'data-color', 'data-colwidth'
    ],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    FORBID_TAGS: allowLinks ? [] : ['a'],
    RETURN_DOM_FRAGMENT: true,
  });

  fragment.querySelectorAll('[style]').forEach((element) => {
    const properties = ['color', 'background-color', 'text-align'];
    const styles = properties.map((property) => [
      property, element.style.getPropertyValue(property)
    ]);
    element.removeAttribute('style');
    styles.forEach(([property, cssValue]) => {
      if (cssValue) element.style.setProperty(property, cssValue);
    });
  });

  const container = document.createElement('div');
  container.appendChild(fragment);
  return container.innerHTML || '<p></p>';
}