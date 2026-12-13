import type { NextConfig } from "next";

/** Strip for env values embedded into the client bundle via `env`. */
function stripBackendBase(raw: string | undefined): string {
  if (typeof raw !== "string") return "";
  const t = raw.trim().replace(/^\uFEFF/, "").replace(/\r$/, "");
  return t.replace(/\/$/, "");
}

/**
 * Browser code cannot read `BACKEND_URL`. Mirror it into `NEXT_PUBLIC_BACKEND_URL` here so
 * `getApiFetchBase()` can match your env. Override with `NEXT_PUBLIC_BACKEND_URL` in `.env*` if needed.
 */
const clientBackendBase =
  stripBackendBase(process.env.NEXT_PUBLIC_BACKEND_URL) ||
  stripBackendBase(process.env.BACKEND_URL);

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BACKEND_URL: clientBackendBase,
  },
};

export default nextConfig;
