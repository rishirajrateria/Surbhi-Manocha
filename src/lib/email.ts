import { getFreshSettings, prettyPhone } from "./settings";
import { INTERNSHIP, serviceName } from "@/content/services";
import { fmtFull } from "./time";
import { SITE_URL } from "./site";
import { db } from "./db";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export const emailReady = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);

async function send(to: string, subject: string, rows: [string, string][], intro: string, link?: { href: string; label: string }, replyTo?: string) {
  if (!emailReady() || !to) return false;
  const table = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#6a5c70;vertical-align:top">${esc(k)}</td><td style="padding:8px 0"><strong>${esc(v)}</strong></td></tr>`)
    .join("");
  const html = `<div style="font:16px/1.5 system-ui,sans-serif;color:#2a1c2e;max-width:560px"><p>${esc(intro)}</p><table style="border-collapse:collapse">${table}</table>${
    link ? `<p style="margin-top:24px"><a href="${link.href}" style="background:#41625a;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none">${esc(link.label)}</a></p>` : ""
  }</div>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to: to.split(",").map((x) => x.trim()).filter(Boolean), subject, html, reply_to: replyTo || undefined }),
  });
  if (!res.ok) throw new Error(`Email failed: ${res.status} ${await res.text()}`);
  return true;
}

export type LeadMail = { id: number; kind: string; name: string; phone: string; email: string; service: string; mode: string; city: string; message: string; slot: string | null; channel: string; page: string; details?: Record<string, string> };

/** Never throws. A lead is already saved by the time this runs. */
export async function notifyLead(l: LeadMail) {
  try {
    const s = await getFreshSettings();
    const booking = l.kind === "booking";
    const intern = l.service === INTERNSHIP;
    const d = l.details ?? {};
    const when = l.slot ? fmtFull(l.slot) : "";
    // Health details stay out of the subject line, which shows on a locked phone.
    const sent = await send(
      s.leadEmail || process.env.LEAD_EMAIL || "",
      intern ? `New internship ${booking ? `application, interview ${when}` : "enquiry"}` : booking ? `New booking: ${when}` : `New enquiry: ${prettyPhone(l.phone)}`,
      [["Name", l.name], ["Phone", prettyPhone(l.phone)], ["Email", l.email], ["Service", serviceName(l.service)], ["When", when], ["Mode", l.mode], ["City", l.city], ["College", d.college ?? ""], ["Course", d.course ?? ""], ["Year", d.year ?? ""], ["Can start", d.start ?? ""], ["Length", d.length ?? ""], ["Message", l.message], ["Source", l.channel], ["Page", l.page]],
      intern ? "Someone is interested in the internship." : booking ? "Someone has booked a session on the website." : "Someone has asked for a call back on the website.",
      { href: `${SITE_URL}/admin/leads/${l.id}`, label: "Open in admin" },
      l.email,
    );
    if (sent) {
      const sql = await db();
      await sql`update leads set email_sent = true where id = ${l.id}`;
    }
    if (booking && l.email)
      await send(
        l.email,
        intern ? "Your internship application to Surbhi Manocha" : "Your session request with Surbhi Manocha",
        [["When", `${when} (India time)`], ["Mode", l.mode], ["Clinic", l.mode === "Clinic" ? `${s.addressLine}, ${s.locality} ${s.postalCode}` : ""], ["Phone", prettyPhone(s.phone)]],
        intern ? "Thank you for applying for the internship. This is the interview time you chose. To change it, please call the number below." : "Thank you for booking. We will call or message you to confirm. To change or cancel, please call the number below.",
      );
  } catch (e) {
    console.error("notifyLead", e);
  }
}

export async function sendTest() {
  const s = await getFreshSettings();
  return send(s.leadEmail || process.env.LEAD_EMAIL || "", "Test from your website", [["Status", "Email is working"]], "New bookings and enquiries will arrive at this address.", { href: `${SITE_URL}/admin`, label: "Open admin" });
}
