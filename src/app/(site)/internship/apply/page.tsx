import { People } from "@/components/people";
import { Banner, Crumbs, JsonLd } from "@/components/ui";
import { COURSES, LENGTHS, YEARS } from "@/content/internship";
import { clinicSchema, meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";
import { Apply } from "./apply";

export const revalidate = 3600;
export const metadata = meta({ title: "Apply for a Psychology Internship", description: "Apply online for a psychology internship at Surbhi Manocha's clinic in Meerut. Share your course and dates, and pick a time for a short interview.", path: "/internship/apply" });

export default async function ApplyPage() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={[clinicSchema(s)]} />
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 72 }} data-zone="internship application">
        <Crumbs items={[["Internship", "/internship"], ["Apply", "/internship/apply"]]} />
        <h1 style={{ marginBottom: 14 }}>Apply for the internship</h1>
        <p className="lede" style={{ marginBottom: 40 }}>Two minutes about you, then a time for a short interview.</p>
        <Apply courses={COURSES} years={YEARS} lengths={LENGTHS} minutes={s.internMinutes} phone={s.phone} phoneLabel={prettyPhone(s.phone)} whatsapp={s.whatsapp} />
      </div>
      <People interns />
      <Banner intern title="Have a question first?" text="Call, send a WhatsApp message, or leave your number, and we will get back to you." />
    </>
  );
}
