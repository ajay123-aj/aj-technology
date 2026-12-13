import { getApiFetchBase } from "@/lib/config";

const TOKEN_KEY = "aj_admin_token";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & {
    token?: string | null;
    jsonBody?: unknown;
    /** Same-origin app route (e.g. /api/admins/login) — skips /api-backend proxy */
    sameOrigin?: boolean;
  } = {}
): Promise<T> {
  const {
    token,
    jsonBody,
    sameOrigin,
    headers: initHeaders,
    body: rawBody,
    ...init
  } = options;
  const headers = new Headers(initHeaders);
  if (jsonBody !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  const auth = token === undefined ? getStoredToken() : token;
  if (auth) headers.set("Authorization", `Bearer ${auth}`);

  const body =
    jsonBody !== undefined ? JSON.stringify(jsonBody) : rawBody;

  const url = sameOrigin ? path : `${getApiFetchBase()}${path}`;
  const res = await fetch(url, {
    ...init,
    headers,
    body,
  });

  let data: Record<string, unknown> = {};
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = {};
    }
  }

  if (!res.ok) {
    let message = "Request failed";
    if (typeof data.error === "string") message = data.error;
    if (message === "Validation failed" && Array.isArray(data.details)) {
      const parts = data.details.map((d) => {
        if (d && typeof d === "object" && "message" in d)
          return String((d as { message: string }).message);
        return JSON.stringify(d);
      });
      if (parts.length) message = `${message}: ${parts.join("; ")}`;
    }
    throw new ApiError(message, res.status, data.details);
  }

  return data as T;
}
