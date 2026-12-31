import { COURSES, LENGTHS, YEARS } from "@/content/internship";
import { INTERNSHIP } from "@/content/services";
import { hasDb } from "@/lib/db";
import { body, fail, saveLead } from "@/lib/leads";
import { clip } from "@/lib/request";
import { availability } from "@/lib/slots";

const among = (v: unknown, list: string[]) => (list.includes(v as string) ? (v as string) : "");

export async function POST(req: Request) {
  if (!hasDb) return fail("Online applications are not connected yet. Please call or WhatsApp us.", 503);
  const b = await body(req);
  if (!b) return fail("That did not come through correctly. Please try again.");
  if (!clip(b.name, 80)) return fail("Please add your name.");
  if (!clip(b.email, 120)) return fail("Please add your email address.");
  const details = { college: clip(b.college, 120), course: among(b.course, COURSES), year: among(b.year, YEARS), start: /^[A-Z][a-z]+ \d{4}$/.test(clip(b.start, 20)) ? clip(b.start, 20) : "", length: among(b.length, LENGTHS) };
  if (!details.college || !details.course) return fail("Please add your college and your course.");
  const lead = { ...b, service: INTERNSHIP };
  const { days, slotMinutes } = await availability("interview");
  // With no interview times on offer, the application still goes through and the clinic calls back.
  if (!b.slot && !days.some((d) => d.slots.length)) return saveLead(req, lead, "enquiry", undefined, details);
  const start = new Date(typeof b.slot === "string" ? b.slot : "");
  if (isNaN(+start)) return fail("Please choose an interview time.");
  if (!days.some((d) => d.slots.includes(start.toISOString()))) return fail("That time is no longer free. Please choose another.", 409);
  return saveLead(req, lead, "booking", { start, end: new Date(+start + slotMinutes * 60_000) }, details);
}
