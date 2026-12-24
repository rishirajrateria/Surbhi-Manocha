import { SERVICES } from "@/content/services";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { mediaUrl } from "@/lib/media";
import { getFreshSettings } from "@/lib/settings";
import { deleteMedia, mediaFirst, resetImage, saveMedia } from "../../actions";
import { ActionForm } from "../../ui";
import { Upload } from "./upload";

export const metadata = { title: "Photos" };
export default async function Media() {
  await requireAdmin();
  const sql = await db();
  const [rows, s] = await Promise.all([sql`select id, alt, gallery, width, height from media order by sort, created_at desc`, getFreshSettings()]);
  const spots: [string, string, string][] = [["heroImage", "Home page: Surbhi", s.heroImage], ["aboutImage", "About page", s.aboutImage], ["clinicImage", "Clinic banner", s.clinicImage], ...SERVICES.map((x) => [x.slug, `Service: ${x.tile}`, s.serviceImages[x.slug] ?? ""] as [string, string, string])];
  return (
    <>
      <h1>Photos</h1>
      <section className="card">
        <h2>Upload</h2>
        <Upload />
        <p className="hint" style={{ marginTop: 14 }}>Only add a photo of a client if they agreed in writing to be shown on a psychologist&apos;s website. For a child, a parent must agree. Remove a photo as soon as someone asks.</p>
      </section>
      <section className="card">
        <h2>Where photos are used</h2>
        <div className="scroll"><table><thead><tr><th>Place</th><th>Now showing</th><th /></tr></thead><tbody>
          {spots.map(([k, n, v]) => <tr key={k}><td>{n}</td><td>{v ? "Your photo" : k === "heroImage" || k === "aboutImage" ? "No photo of Surbhi yet" : "Stock photo"}</td><td>{v && <ActionForm action={resetImage} submit="Remove" kind="plain" className=""><input type="hidden" name="use" value={k} /></ActionForm>}</td></tr>)}
        </tbody></table></div>
      </section>
      <div className="photos">
        {rows.map((m) => {
          const used = spots.filter(([, , v]) => v === mediaUrl(m.id)).map(([, n]) => n);
          return (
            <section key={m.id} className="card photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaUrl(m.id)} alt={m.alt} loading="lazy" />
              <ActionForm action={saveMedia}>
                <input type="hidden" name="id" value={m.id} />
                <div className="f"><label htmlFor={`a-${m.id}`}>Describe the photo</label><input id={`a-${m.id}`} name="alt" defaultValue={m.alt} placeholder="Surbhi Manocha at her Meerut clinic" /></div>
                <div className="f"><label htmlFor={`u-${m.id}`}>Use it as</label><select id={`u-${m.id}`} name="use" defaultValue=""><option value="">No change</option>{spots.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>{used.length > 0 && <small>In use: {used.join(", ")}</small>}</div>
                <label className="check"><input type="checkbox" name="gallery" defaultChecked={m.gallery} />Show in the home page gallery</label>
              </ActionForm>
              <div className="row" style={{ marginTop: 10 }}>
                <ActionForm action={mediaFirst} submit="Move to front" kind="plain" className=""><input type="hidden" name="id" value={m.id} /></ActionForm>
                <ActionForm action={deleteMedia} submit="Delete" kind="plain" className="" ask="Delete this photo for good?"><input type="hidden" name="id" value={m.id} /></ActionForm>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
