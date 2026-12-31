import { isAdmin } from "@/lib/auth";
import { findLeads } from "@/lib/stats";
import { serviceName } from "@/content/services";
import { fmt, istDate } from "@/lib/time";

// A leading =, +, - or @ would run as a formula when the file opens in Excel.
const cell = (v: unknown) => `"${String(v ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
const when = (d: Date | null) => (d ? fmt(d, { dateStyle: "medium", timeStyle: "short" }) : "");

export async function GET(req: Request) {
  if (!(await isAdmin())) return new Response("Please log in", { status: 401 });
  const { rows } = await findLeads(Object.fromEntries(new URL(req.url).searchParams), 20_000);
  const lines = [
    ["Received", "Type", "Name", "Phone", "Email", "Service", "Session", "Mode", "City", "Status", "Payment", "Amount", "Payment ref", "Source", "Page", "Message", "Notes", "College", "Course", "Year", "Can start", "Length"],
    ...rows.map((l) => [when(l.created_at), l.kind, l.name, l.phone.slice(3), l.email, serviceName(l.service), when(l.slot_start), l.mode, l.city, l.status, l.payment, l.amount, l.payment_ref, l.channel, l.page, l.message, l.notes, l.details.college, l.details.course, l.details.year, l.details.start, l.details.length]),
  ];
  return new Response("\ufeff" + lines.map((r) => r.map(cell).join(",")).join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${new URL(req.url).searchParams.get("service") === "internship" ? "internships" : "leads"}-${istDate(new Date())}.csv"`, "Cache-Control": "no-store" },
  });
}
