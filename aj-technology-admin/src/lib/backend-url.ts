import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Real backend API base for `src/app/api-backend/[[...path]]/route.ts` only.
 * Do not import this module from client code — use `getApiFetchBase()` in `config.ts` instead.
 *
 * Set `BACKEND_URL` in env (no trailing slash), e.g. http://localhost:3001/api-backend
 */
export const DEFAULT_BACKEND_URL = "http://localhost:3001/api-backend";

function normalizeUrl(raw: string): string | undefined {
  const t = raw.trim().replace(/^\uFEFF/, "").replace(/\r$/, "");
  return t.length > 0 ? t : undefined;
}

/** Prefer real `process.env` (set by Next from `.env*` or the host). */
function readBackendUrlFromProcessEnv(): string | undefined {
  const v = process.env.BACKEND_URL;
  if (typeof v !== "string") return undefined;
  return normalizeUrl(v);
}

/**
 * Dev fallback when `BACKEND_URL` is missing from the process snapshot Turbopack gives this chunk
 * (e.g. env only in `.env.development`). Not used in production builds.
 */
function readBackendUrlFromLocalEnvFiles(): string | undefined {
  if (process.env.NODE_ENV === "production") return undefined;
  try {
    const root = process.cwd();
    const files = [
      ".env.development.local",
      ".env.local",
      ".env.development",
      ".env",
    ];
    for (const name of files) {
      const fp = path.join(root, name);
      if (!fs.existsSync(fp)) continue;
      const text = fs.readFileSync(fp, "utf8");
      for (const line of text.split("\n")) {
        let s = line.replace(/\r$/, "").trim();
        if (!s || s.startsWith("#")) continue;
        if (s.startsWith("export ")) s = s.slice(7).trim();
        const eq = s.indexOf("=");
        if (eq === -1) continue;
        const key = s.slice(0, eq).trim();
        if (key !== "BACKEND_URL") continue;
        let val = s.slice(eq + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        const out = normalizeUrl(val);
        if (out) return out;
      }
    }
  } catch {
    /* ignore */
  }
  return undefined;
}

export function resolveBackendBase(): string {
  const raw =
    readBackendUrlFromProcessEnv() ?? readBackendUrlFromLocalEnvFiles() ?? "";
  const base = raw.length > 0 ? raw : DEFAULT_BACKEND_URL;
  return base.replace(/\/$/, "");
}
