import { CONCERNS, HINDI_CONCERNS } from "@/content/concerns";
import { SERVICES } from "@/content/services";
import { DISTRICTS, TOWN_LIST } from "@/content/places/parse";
import { MEERUT } from "@/content/places/towns";
import { FAQS } from "@/content/internship";
import { getPosts } from "./posts";
import { getSettings, prettyPhone } from "./settings";
import { abs } from "./site";

/** Plain-text summary of the practice for AI assistants (llmstxt.org). */
export async function llms(full: boolean) {
  const [s, posts] = await Promise.all([getSettings(), getPosts()]);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const out = [
    "# Surbhi Manocha, Psychologist in Meerut",
    "",
    "> Surbhi Manocha is a psychologist and counsellor based in Meerut, Uttar Pradesh, India. The practice offers individual, couple, family, child and adolescent counselling, health and pregnancy-related counselling, and career, IQ, personality and neurodevelopmental (autism, ADHD, learning disability) assessment. Sessions take place at the Meerut clinic, or online for people anywhere in Uttar Pradesh. IQ and neurodevelopmental testing is in person in Meerut.",
    "",
    "## Key facts",
    `- Clinic: ${s.addressLine}, ${s.locality}, Uttar Pradesh ${s.postalCode}, India`,
    `- Phone: ${prettyPhone(s.phone)}. WhatsApp: https://wa.me/${s.whatsapp}`,
    `- Hours: ${s.days.map((d) => days[d]).join(", ")}, ${s.open} to ${s.close} IST, by appointment`,
    `- Booking: ${abs("/book")}`,
    "- Languages: Hindi, English",
    "- Age groups: children from about 3 years, adolescents, adults, older adults, couples, families",
    "- Area served: Uttar Pradesh only",
    ...s.achievements.split("\n").filter(Boolean).map((a) => `- ${a.replace(/\s*\|\s*/, ": ")}`),
    ...(s.registration ? [`- Registration: ${s.registration}`] : []),
    "- Not an emergency service. In India call 112, or Tele MANAS on 14416.",
    "",
    "## Services",
    ...SERVICES.flatMap((x) => full ? [`### ${x.name}`, abs(`/services/${x.slug}`), "", x.lede, "", ...x.helps.map((h) => `- ${h.t}: ${h.d}`), "", x.meerut, "", ...x.faqs.map((f) => `**${f.q}** ${f.a}`), ""] : [`- [${x.name}](${abs(`/services/${x.slug}`)}): ${x.description}`]),
    "",
    "## Help with specific concerns",
    ...CONCERNS.flatMap((c) => full ? [`### ${c.title}`, abs(`/concerns/${c.slug}`), "", c.answer, "", `${c.signsTitle}:`, ...c.signs.map((x) => `- ${x}`), "", ...c.help, "", c.doctor, "", ...c.faqs.map((f) => `**${f.q}** ${f.a}`), ""] : [`- [${c.title}](${abs(`/concerns/${c.slug}`)}): ${c.answer.split(". ").slice(0, 1)[0].replace(/\.$/, "")}.`]),
    "",
    "## In Hindi",
    ...HINDI_CONCERNS.map((c) => `- [${c.title}](${abs(`/hi/${c.slug}`)}): ${c.description}`),
    "",
    "## Psychology internship",
    `- [Internship in Meerut](${abs("/internship")}): for students of psychology and related subjects, under Surbhi Manocha's guidance, with a certificate of internship. Interview by phone or in person. Apply: ${abs("/internship/apply")}`,
    `- [For students across Uttar Pradesh](${abs("/internship/uttar-pradesh")})`,
    ...(full ? FAQS.map((f) => `**${f.q}** ${f.a}`) : []),
    "",
    "## Main pages",
    `- [About](${abs("/about")}): training and approach`,
    `- [Contact](${abs("/contact")}): address, hours, map`,
    `- [Meerut](${abs("/uttar-pradesh/meerut")}): clinic and areas served`,
    `- [Uttar Pradesh](${abs("/uttar-pradesh")}): a page for each district`,
    `- [Hindi](${abs("/hi")}): summary in Hindi`,
    "",
    "## Articles",
    ...posts.map((p) => `- [${p.title}](${abs(`/${p.type}/${p.slug}`)}): ${p.description}`),
  ];
  if (full)
    out.push("", "## Meerut", ...MEERUT.faqs.map((f) => `**${f.q}** ${f.a}`), "", "## Places in Uttar Pradesh", ...[...DISTRICTS, ...TOWN_LIST].map((p) => `- [${p.name}](${abs(`/uttar-pradesh/${p.slug}`)}): ${p.kind === "district" ? p.intro : p.paras[0]}`));
  else out.push("", "## Optional", `- [Full text](${abs("/llms-full.txt")})`);
  return new Response(out.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
