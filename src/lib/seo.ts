import { FOCUS_AREAS } from "@/content/places/parse";
import type { Metadata } from "next";
import type { Settings } from "./defaults";
import { abs, NAME, SITE_URL } from "./site";
import { SERVICES, type Service } from "@/content/services";

const clinicId = `${SITE_URL}/#clinic`;
const personId = `${SITE_URL}/#surbhi`;
const siteId = `${SITE_URL}/#website`;
const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function meta(o: { title: string; description: string; path: string; index?: boolean; image?: string; type?: "website" | "article"; published?: string; modified?: string; absolute?: boolean; languages?: Record<string, string> }): Metadata {
  const image = o.image ? abs(o.image) : abs(`/og?t=${encodeURIComponent(o.title)}`);
  // Google cuts titles at about 60 characters, so long ones go without the name.
  const full = o.absolute || o.title.length > 50 ? o.title : `${o.title} | ${NAME}`;
  return {
    title: { absolute: full },
    description: o.description,
    alternates: { canonical: abs(o.path), languages: o.languages },
    robots: o.index === false ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      title: full, description: o.description, url: abs(o.path), siteName: `${NAME}, Psychologist in Meerut`, locale: "en_IN", images: [{ url: image, width: 1200, height: 630 }],
      ...(o.type === "article" ? { type: "article", publishedTime: o.published, modifiedTime: o.modified, authors: [abs("/about")] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: full, description: o.description, images: [image] },
  };
}

const UP = { "@type": "State", name: "Uttar Pradesh", containedInPlace: { "@type": "Country", name: "India" } };

export function clinicSchema(s: Settings) {
  const [lat, lon] = s.geo.split(",").map((x) => x.trim());
  return {
    "@type": ["ProfessionalService", "MedicalBusiness"],
    "@id": clinicId,
    name: "Surbhi Manocha, Psychologist & Counsellor",
    url: SITE_URL,
    image: abs(s.clinicImage),
    telephone: s.phone,
    email: s.publicEmail || undefined,
    address: { "@type": "PostalAddress", streetAddress: s.addressLine, addressLocality: s.locality, addressRegion: "Uttar Pradesh", postalCode: s.postalCode, addressCountry: "IN" },
    ...(lat && lon ? { geo: { "@type": "GeoCoordinates", latitude: Number(lat), longitude: Number(lon) } } : {}),
    hasMap: s.mapUrl || undefined,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: s.days.map((d) => DAY[d]), opens: s.open, closes: s.close }],
    areaServed: [...FOCUS_AREAS.map((a) => ({ "@type": "City", name: a.name.replace(/ \(.*/, "") })), UP],
    founder: { "@id": personId },
    employee: { "@id": personId },
    availableLanguage: ["Hindi", "English"],
    sameAs: [s.instagram, s.facebook, s.mapUrl].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Counselling and psychological assessment",
      itemListElement: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.name, url: abs(`/services/${x.slug}`) } })),
    },
  };
}
export const personSchema = (s: Settings) => ({
  "@type": "Person",
  "@id": personId,
  name: NAME,
  jobTitle: "Psychologist",
  url: abs("/about"),
  image: abs(s.heroImage),
  worksFor: { "@id": clinicId },
  workLocation: { "@type": "City", name: "Meerut" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Delhi" },
    { "@type": "EducationalOrganization", name: "National Institute of Public Cooperation and Child Development (NIPCCD)" },
  ],
  hasCredential: s.registration ? { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: s.registration } : undefined,
  knowsAbout: SERVICES.map((x) => x.name),
  knowsLanguage: ["hi", "en"],
  sameAs: [s.instagram, s.facebook].filter(Boolean),
});
export const siteSchema = () => ({ "@type": "WebSite", "@id": siteId, url: SITE_URL, name: NAME, inLanguage: "en-IN", publisher: { "@id": clinicId } });

export const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
export const serviceSchema = (s: Service, path: string, description: string, area: object = { "@type": "City", name: "Meerut" }) => ({
  "@type": "Service",
  "@id": abs(`${path}#service`),
  name: s.name,
  serviceType: s.name,
  description,
  url: abs(path),
  provider: { "@id": clinicId },
  areaServed: area,
  availableChannel: [
    { "@type": "ServiceChannel", serviceUrl: abs(`/book?service=${s.slug}`), availableLanguage: ["Hindi", "English"] },
  ],
});
export const internSchema = (path: string, description: string) => ({
  "@type": "EducationalOccupationalProgram",
  "@id": abs(`${path}#internship`),
  name: "Psychology Internship",
  programType: "Internship",
  description,
  url: abs(path),
  provider: { "@id": clinicId },
  educationalCredentialAwarded: "Certificate of Internship",
});
/** A page about a condition: what it is about, who published it, and the service that helps. */
export const concernSchema = (o: { path: string; title: string; description: string; about: string; service: Service; lang?: string; sources?: [string, string][] }) => ({
  "@type": "MedicalWebPage",
  "@id": abs(`${o.path}#page`),
  url: abs(o.path),
  name: o.title,
  description: o.description,
  inLanguage: o.lang ?? "en-IN",
  about: { "@type": "MedicalCondition", name: o.about },
  audience: { "@type": "PeopleAudience", audienceType: "Patients and families", geographicArea: UP },
  author: { "@id": personId },
  publisher: { "@id": clinicId },
  isPartOf: { "@id": siteId },
  mentions: { "@type": "Service", name: o.service.name, url: abs(`/services/${o.service.slug}`), provider: { "@id": clinicId } },
  citation: o.sources?.map(([name, url]) => ({ "@type": "CreativeWork", name, url })),
});
export const ids = { clinicId, personId, siteId };
