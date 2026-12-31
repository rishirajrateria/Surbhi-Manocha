import { requireAdmin } from "@/lib/auth";
import type { Settings as S } from "@/lib/defaults";
import { getFreshSettings, prettyPhone } from "@/lib/settings";
import { statuses } from "@/lib/stats";
import { deleteStatus, saveSettings, saveStatus, testEmail } from "../../actions";
import { ActionForm } from "../../ui";

export const metadata = { title: "Settings" };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function Settings() {
  await requireAdmin();
  const [s, st] = await Promise.all([getFreshSettings(), statuses()]);
  const t = (k: keyof S, label: string, o: { type?: string; hint?: string; v?: string } = {}) => (
    <div className="f"><label htmlFor={k}>{label}</label><input id={k} name={k} type={o.type ?? "text"} defaultValue={o.v ?? String(s[k] ?? "")} />{o.hint && <small>{o.hint}</small>}</div>
  );
  return (
    <>
      <h1>Settings</h1>
      <section className="card">
        <ActionForm action={saveSettings} submit="Save settings" bar>
          <h2>Contact</h2>
          <div className="grid">
            {t("phone", "Main phone", { v: prettyPhone(s.phone) })}
            {t("phone2", "Second phone", { v: prettyPhone(s.phone2) })}
            {t("whatsapp", "WhatsApp number", { v: prettyPhone(s.whatsapp) })}
            {t("publicEmail", "Email shown on the site", { type: "email" })}
            {t("leadEmail", "Send new leads to", { hint: "Separate several addresses with commas." })}
          </div>
          <div className="grid">{t("addressLine", "Clinic address")}{t("locality", "City")}{t("postalCode", "PIN code")}{t("geo", "Map position", { hint: "Latitude,longitude. In Google Maps, right-click the clinic to copy it." })}</div>
          <div className="grid">{t("mapUrl", "Google Maps link")}{t("instagram", "Instagram link")}{t("facebook", "Facebook link")}</div>
          <h2 id="hours">Booking hours</h2>
          <div className="row">{[1, 2, 3, 4, 5, 6, 0].map((d) => <label key={d} className="check"><input type="checkbox" name="days" value={d} defaultChecked={s.days.includes(d)} />{DAYS[d]}</label>)}</div>
          <div className="grid">{t("open", "Opens", { type: "time" })}{t("close", "Closes", { type: "time" })}{t("breakStart", "Break starts", { type: "time" })}{t("breakEnd", "Break ends", { type: "time" })}</div>
          <div className="grid">{t("slotMinutes", "Session length (minutes)", { type: "number" })}{t("gapMinutes", "Gap between sessions (minutes)", { type: "number" })}{t("noticeHours", "Shortest notice (hours)", { type: "number" })}{t("daysAhead", "Bookable days ahead", { type: "number" })}</div>
          <h2 id="interviews">Internship interviews</h2>
          <div className="row">{[1, 2, 3, 4, 5, 6, 0].map((d) => <label key={d} className="check"><input type="checkbox" name="internDays" value={d} defaultChecked={s.internDays.includes(d)} />{DAYS[d]}</label>)}</div>
          <div className="grid">{t("internOpen", "From", { type: "time" })}{t("internClose", "Until", { type: "time" })}{t("internMinutes", "Interview length (minutes)", { type: "number" })}</div>
          <p className="hint">Sessions and interviews can never overlap: an interview booked in clinic hours takes that session time off the booking page. Untick every day to stop offering times. Applications still arrive, and you call them back.</p>
          <h2>Credentials</h2>
          {t("registration", "Registration", { hint: "For example an RCI number. It shows on the About page and in search data." })}
          <div className="f"><label htmlFor="achievements">Achievements</label><textarea id="achievements" name="achievements" rows={7} defaultValue={s.achievements} /><small>One per line: title, then a | sign, then a detail. The first four show in the slim bar on every page except home, and all of them on the About page.</small></div>
          <h2>Search engines</h2>
          <div className="f">
            <span className="label">Service and internship pages for far districts</span>
            <label className="check"><input type="radio" name="indexScope" value="region" defaultChecked={s.indexScope === "region"} />Show Google the Meerut region first (recommended for a new site)</label>
            <label className="check"><input type="radio" name="indexScope" value="all" defaultChecked={s.indexScope === "all"} />Show Google every district</label>
            <small>All pages work for visitors either way. Switch to every district once Search Console shows the Meerut region pages are indexed. Asking for hundreds of pages on day one can make Google treat a new site as low quality.</small>
          </div>
          <div className="grid">{t("googleVerification", "Google Search Console code")}{t("bingVerification", "Bing Webmaster code")}</div>
        </ActionForm>
      </section>
      <section className="card"><h2>Lead emails</h2><p className="hint" style={{ marginBottom: 12 }}>Save the address above first.</p><ActionForm action={testEmail} submit="Send a test email" kind="ghost" /></section>
      <section className="card">
        <h2>Lead statuses</h2>
        {st.map((x) => (
          <div key={x.id} className="row" style={{ borderBottom: "1px solid #ece6ee", paddingBlock: 12, alignItems: "end" }}>
            <ActionForm action={saveStatus} className="row" kind="ghost">
              <input type="hidden" name="id" value={x.id} />
              <input type="color" name="color" defaultValue={x.color} aria-label={`Colour for ${x.name}`} />
              <input name="name" defaultValue={x.name} aria-label="Name" style={{ width: 170 }} />
              <input name="sort" type="number" min={0} defaultValue={x.sort} aria-label="Order" title="Order" style={{ width: 74 }} />
              <label className="check"><input type="checkbox" name="is_default" defaultChecked={x.is_default} />For new leads</label>
              <label className="check"><input type="checkbox" name="frees_slot" defaultChecked={x.frees_slot} />Frees the time slot</label>
            </ActionForm>
            <ActionForm action={deleteStatus} submit="Delete" kind="plain" className="" ask={`Delete the status "${x.name}"?`}><input type="hidden" name="id" value={x.id} /></ActionForm>
          </div>
        ))}
        <h2 style={{ margin: "24px 0 12px" }}>Add a status</h2>
        <ActionForm action={saveStatus} submit="Add" className="row" clear>
          <input type="color" name="color" defaultValue="#2f5fa8" aria-label="Colour" />
          <input name="name" placeholder="Follow up next week" aria-label="Name" style={{ width: 230 }} />
          <label className="check"><input type="checkbox" name="frees_slot" />Frees the time slot</label>
        </ActionForm>
      </section>
    </>
  );
}
