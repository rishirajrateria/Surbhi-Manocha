import { hasDb } from "@/lib/db";
import { body, fail, saveLead } from "@/lib/leads";
import { availability } from "@/lib/slots";

export async function POST(req: Request) {
  if (!hasDb) return fail("Online booking is not connected yet. Please call or WhatsApp us.", 503);
  const b = await body(req);
  const start = new Date(typeof b?.slot === "string" ? b.slot : "");
  if (!b || isNaN(+start)) return fail("Please choose a time first.");
  // Only times the calendar really offers can be booked.
  const { days, slotMinutes } = await availability();
  if (!days.some((d) => d.slots.includes(start.toISOString()))) return fail("That time is no longer free. Please choose another.", 409);
  return saveLead(req, b, "booking", { start, end: new Date(+start + slotMinutes * 60_000) });
}
