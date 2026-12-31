import { hasDb } from "@/lib/db";
import { availability } from "@/lib/slots";

export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  if (!hasDb) return Response.json({ error: "not connected" }, { status: 503 });
  return Response.json(await availability(new URL(req.url).searchParams.get("for") === "internship" ? "interview" : "session"), { headers: { "Cache-Control": "no-store" } });
}
