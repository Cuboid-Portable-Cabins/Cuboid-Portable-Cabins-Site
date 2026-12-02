/**
 * Prefix an internal route or public asset path with Astro's configured BASE_URL.
 * Idempotent: safe to call multiple times without double-prefixing.
 */
export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:|#|\/\/)/i.test(path)) return path;

  const rawBase = import.meta.env.BASE_URL || '/';
  const cleanBase = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

  if (cleanBase && (path === cleanBase || path.startsWith(`${cleanBase}/`) || path.startsWith(`${cleanBase}?`) || path.startsWith(`${cleanBase}#`))) {
    return path;
  }

  if (path === '/' || path === '') {
    return cleanBase ? `${cleanBase}/` : '/';
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}
