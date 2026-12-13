import { NextRequest, NextResponse } from "next/server";
import { resolveBackendBase } from "@/lib/backend-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "host",
]);

function forwardableHeaders(incoming: Headers): Headers {
  const out = new Headers();
  incoming.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) out.set(key, value);
  });
  return out;
}

/**
 * `[[...path]]` params are URL-decoded per segment. Re-encode each segment so spaces, `&`,
 * `%`, etc. become valid path characters for `fetch()` (RFC 3986).
 */
function encodePathSegmentsForUpstream(segments: string[]): string {
  return segments.map((seg) => encodeURIComponent(seg)).join("/");
}

function buildUpstreamUrl(
  base: string,
  segments: string[],
  search: string
): string {
  const root = base.replace(/\/$/, "");
  const encoded = encodePathSegmentsForUpstream(segments);
  return encoded ? `${root}/${encoded}${search}` : `${root}${search}`;
}

async function proxy(
  req: NextRequest,
  context: { params: Promise<{ path?: string[] }> }
) {
  const { path: segments } = await context.params;
  const parts = segments ?? [];
  const base = resolveBackendBase();
  const targetUrl = buildUpstreamUrl(base, parts, req.nextUrl.search);

  let body: ArrayBuffer | undefined;
  if (req.method !== "GET" && req.method !== "HEAD") {
    try {
      const buf = await req.arrayBuffer();
      body = buf.byteLength > 0 ? buf : undefined;
    } catch {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }
  }

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl, {
      method: req.method,
      headers: forwardableHeaders(req.headers),
      body,
      redirect: "manual",
    });
  } catch (err) {
    console.error("[api-backend proxy] fetch failed:", targetUrl, err);
    return NextResponse.json(
      { error: "Could not reach backend" },
      { status: 502 }
    );
  }

  const outHeaders = new Headers();
  upstream.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) outHeaders.set(key, value);
  });
  if (process.env.NODE_ENV === "development") {
    outHeaders.set("x-aj-proxy-target", targetUrl);
  }

  return new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: outHeaders,
  });
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
export const HEAD = proxy;
export const OPTIONS = proxy;
