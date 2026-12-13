/**
 * Prefer full API base from env (`BACKEND_URL` is mirrored to `NEXT_PUBLIC_BACKEND_URL` in
 * `next.config.ts` so the browser can read it). If unset, use same-origin `/api-backend` proxy
 * (`app/api-backend/[[...path]]` → server `BACKEND_URL`).
 */
export const API_PROXY_PREFIX = "/api-backend";

function normalizeFetchBase(raw: string | undefined): string {
  if (typeof raw !== "string") return "";
  const t = raw.trim().replace(/^\uFEFF/, "").replace(/\r$/, "");
  return t.replace(/\/$/, "");
}

/** Base URL for `fetch`: full `BACKEND_URL` on the client when mirrored, else the proxy prefix. */
export function getApiFetchBase(): string {
  const fromEnv = normalizeFetchBase(process.env.NEXT_PUBLIC_BACKEND_URL);
  if (fromEnv.length > 0) return fromEnv;
  return API_PROXY_PREFIX;
}
