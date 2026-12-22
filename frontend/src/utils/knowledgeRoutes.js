export function normalizeKnowledgePath(path) {
  return typeof path === 'string'
    ? path.replace(/^\/blog\/(?=[?#]|$)|^\/blog(?=\/|[?#]|$)/i, '/knowledge')
    : path;
}

export function normalizeKnowledgeCanonical(canonical, origin) {
  if (!canonical) return canonical;
  try {
    const url = new URL(canonical, origin);
    if (url.origin === origin) {
      const pathname = normalizeKnowledgePath(url.pathname);
      if (pathname !== url.pathname) {
        url.pathname = pathname;
        return url.href;
      }
    }
  } catch {
    return canonical;
  }
  return canonical;
}
