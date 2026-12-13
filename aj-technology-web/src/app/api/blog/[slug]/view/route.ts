import { NextResponse } from "next/server";
import { getBlogApiBase } from "@/lib/blog";

export const dynamic = "force-dynamic";

/** Bumps a post's view counter on the backend (GET without view=0 increments it). */
export async function POST(_req: Request, { params }: { params: { slug: string } }) {
  const base = getBlogApiBase();
  if (!base || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(params.slug)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    const res = await fetch(`${base}/published/${params.slug}`, { cache: "no-store" });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : res.status });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
