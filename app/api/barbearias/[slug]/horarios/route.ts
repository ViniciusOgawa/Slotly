import type { NextRequest } from "next/server";
import { getAvailableTimes } from "@/lib/availability";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/barbearias/[slug]/horarios">,
) {
  const { slug } = await params;
  const date = request.nextUrl.searchParams.get("data") ?? "";
  const times = await getAvailableTimes(slug, date);
  if (!times) {
    return Response.json({ error: "Data indisponível." }, { status: 400 });
  }
  return Response.json({ times }, { headers: { "Cache-Control": "no-store" } });
}
