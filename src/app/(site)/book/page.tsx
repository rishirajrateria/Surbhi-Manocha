import { People } from "@/components/people";
import { Booking } from "./booking";
import { Banner, Crumbs, JsonLd } from "@/components/ui";
import { SERVICES } from "@/content/services";
import { clinicSchema, meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = meta({
  title: "Book a Counselling Session in Meerut or Online",
  description: "Choose a day and time for a counselling session with Surbhi Manocha, at the Meerut clinic or online anywhere in Uttar Pradesh.",
  path: "/book",
});

export default async function Book() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={[clinicSchema(s)]} />
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 112 }} data-zone="booking page">
        <Crumbs items={[["Book a session", "/book"]]} />
        <h1 style={{ marginBottom: 40 }}>Book a session</h1>
        <Booking services={SERVICES.map((x) => [x.slug, x.name])} inPerson={SERVICES.filter((x) => x.remote === "partial" && x.slug !== "career-counselling" && x.slug !== "personality-testing").map((x) => x.slug)} phone={s.phone} phoneLabel={prettyPhone(s.phone)} whatsapp={s.whatsapp} />
      </div>
      <People />
      <Banner title="Rather not pick a time?" text="Leave your number, call, or send a WhatsApp message. We will find a time together." />
    </>
  );
}
