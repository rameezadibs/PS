/**
 * Sanitizes text input to neutralize angle brackets and control characters
 * before rendering or storing form submissions.
 * @param {string} value
 * @returns {string}
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>`]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();
}

/**
 * Validates an email address with a strict non-backtracking pattern.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

/**
 * Builds canonical URLs consistently without double slashes.
 * @param {string} baseUrl
 * @param {string} path
 * @returns {string}
 */
export function buildCanonicalUrl(baseUrl, path = '/') {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath === '/' ? '/' : normalizedPath}`;
}
