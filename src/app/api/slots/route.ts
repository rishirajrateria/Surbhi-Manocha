import { hasDb } from "@/lib/db";
import { availability } from "@/lib/slots";

export const dynamic = "force-dynamic";
export async function GET() {
  if (!hasDb) return Response.json({ error: "not connected" }, { status: 503 });
  return Response.json(await availability(), { headers: { "Cache-Control": "no-store" } });
}
