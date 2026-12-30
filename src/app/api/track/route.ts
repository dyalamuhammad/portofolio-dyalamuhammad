import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

const done = () => new NextResponse(null, { status: 204 });

export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const site = request.headers.get("sec-fetch-site");
  if (/bot|crawl|spider|preview|lighthouse|headless/i.test(ua)) return done();
  if (site && site !== "same-origin") return done();

  const body = await request.json().catch(() => null);
  if (!body?.type || !body?.visitorId) return done();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  // kunjungan admin tidak dihitung
  if (user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL) return done();

  const device = /ipad|tablet/i.test(ua)
    ? "tablet"
    : /mobi|android|iphone/i.test(ua)
      ? "mobile"
      : "desktop";

  const { error } = await supabase.from("porto_events").insert({
    type: body.type,
    label: body.label?.toString().slice(0, 120) ?? null,
    source: body.source?.toString().slice(0, 120) ?? null,
    visitor_id: body.visitorId,
    device,
    country: request.headers.get("x-vercel-ip-country"),
  });
  if (error) console.error("track:", error.message);

  return done();
}
