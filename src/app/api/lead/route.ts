import { hasDb } from "@/lib/db";
import { body, fail, saveLead } from "@/lib/leads";

export async function POST(req: Request) {
  if (!hasDb) return fail("The form is not connected yet. Please call or WhatsApp us.", 503);
  const b = await body(req);
  if (!b) return fail("That did not come through correctly. Please try again.");
  return saveLead(req, b, "enquiry");
}
