import { People } from "@/components/people";
import { Banner, Crumbs } from "@/components/ui";
import { meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";

export const revalidate = 86400;
export const metadata = meta({ title: "Privacy", description: "What this website collects, why, who can see it, and how to have it deleted.", path: "/privacy" });

export default async function Privacy() {
  const s = await getSettings();
  return (
    <>
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 112 }}>
      <Crumbs items={[["Privacy", "/privacy"]]} />
      <article className="article" style={{ marginInline: 0 }}>
        <h1>Privacy</h1>
        <h2>What you give us</h2>
        <p>When you book or ask for a call back, we store your phone number, the service you chose, and your name, email, city or message if you add them. We use these only to contact you and arrange your session. If you apply for an internship, we also store your college, course and the dates you give. Please do not write sensitive details in the form. Keep them for the session.</p>
        <h2>What the site counts</h2>
        <p>We count page visits, which button was pressed, whether the phone number was copied, the type of device, the approximate city and the website you came from. This uses a random number stored in your browser. There are no advertising trackers, and we do not sell or share this information.</p>
        <h2>Who can see it</h2>
        <p>Surbhi Manocha and people she authorises to manage bookings. Our hosting, database and email providers process the data on our behalf. The map on the contact page is loaded from Google, which has its own privacy policy.</p>
        <h2>What is said in sessions</h2>
        <p>Sessions are confidential and are never recorded on this website. Confidentiality has limits when someone&apos;s safety is at serious risk or the law requires disclosure.</p>
        <h2>Children</h2>
        <p>If the client is under 18, a parent or guardian should make the booking.</p>
        <h2>See it, correct it, delete it</h2>
        <p>Call or message {prettyPhone(s.phone)}{s.publicEmail && <> or write to <a href={`mailto:${s.publicEmail}`}>{s.publicEmail}</a></>}, and we will act on your request.</p>
      </article>
    </div>
    <People />
    <Banner />
    </>
  );
}
