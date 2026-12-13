/**
 * Single backend base URL for the whole site, e.g. https://aj-api.ajtechhub.com/api-backend
 * Set NEXT_PUBLIC_API_URL in .env. It is NEXT_PUBLIC_ because the lead collector posts from the browser.
 */
export function getApiBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : null;
}

/** Builds a full backend URL from a path such as `/api/aj-web/contacts`, or null when the base is not set. */
export function apiUrl(path: string): string | null {
  const base = getApiBaseUrl();
  if (!base) return null;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
