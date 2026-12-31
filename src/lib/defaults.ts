export const DEFAULT_STATUSES = [
  { name: "New", color: "#8a5a00", is_default: true, frees_slot: false },
  { name: "Contacted", color: "#2f5fa8", is_default: false, frees_slot: false },
  { name: "Confirmed", color: "#5a2d6e", is_default: false, frees_slot: false },
  { name: "Completed", color: "#1f7a4d", is_default: false, frees_slot: false },
  { name: "Cancelled", color: "#a5342b", is_default: false, frees_slot: true },
  { name: "No answer", color: "#6b6570", is_default: false, frees_slot: false },
];

export type Settings = {
  phone: string;
  phone2: string;
  whatsapp: string;
  publicEmail: string;
  leadEmail: string;
  addressLine: string;
  locality: string;
  postalCode: string;
  mapUrl: string;
  geo: string;
  instagram: string;
  facebook: string;
  registration: string;
  heroImage: string;
  clinicImage: string;
  aboutImage: string;
  /** service slug -> uploaded image that replaces the stock one */
  serviceImages: Record<string, string>;
  /** One per line: "Title | detail" */
  achievements: string;
  /** Working days, 0 = Sunday */
  days: number[];
  open: string;
  close: string;
  breakStart: string;
  breakEnd: string;
  slotMinutes: number;
  gapMinutes: number;
  noticeHours: number;
  daysAhead: number;
  /** Internship interviews keep their own hours */
  internDays: number[];
  internOpen: string;
  internClose: string;
  internMinutes: number;
  /** "region" = index Meerut-region service pages only; "all" = every UP page */
  indexScope: "region" | "all";
  googleVerification: string;
  bingVerification: string;
};

/** The practice's own photographs, shown until another is chosen at /admin/media. */
export const PHOTOS = { heroImage: "/images/practice/surbhi.webp", aboutImage: "/images/practice/surbhi-desk.webp", clinicImage: "/images/practice/clinic-room.webp" };

/**
 * Launch values, collected from Surbhi's public listings. Everything here can be
 * changed at /admin/settings without touching code.
 */
export const DEFAULTS: Settings = {
  phone: "+918923270266",
  phone2: "+918266895667",
  whatsapp: "918923270266",
  publicEmail: "surbhimanocha.svadhyaya@gmail.com",
  leadEmail: "",
  addressLine: "First Floor, 310, Western Kutchery Road, next to Bombay Paint House, Chobey Compound, Begambagh",
  locality: "Meerut",
  postalCode: "250001",
  mapUrl: "https://share.google/YkrJpParOEA2NJGls",
  geo: "",
  instagram: "https://www.instagram.com/surbhimanocha_counsellor/",
  facebook: "https://www.facebook.com/manochasurbhi1/",
  registration: "",
  heroImage: "",
  clinicImage: "",
  aboutImage: "",
  serviceImages: {},
  achievements: [
    "M.A. Applied Psychology (Clinical) | University of Delhi",
    "Advanced Diploma, Child Guidance & Counselling | NIPCCD, Ministry of Women & Child Development",
    "Certificate of Appreciation, 2020 | Delhi Police, for counselling officers through COVID-19",
    "6+ years in practice | Children, teenagers, adults, couples and families",
    "Workshops | For schools and educational institutions",
    "Clinical internships | Training psychology students in Meerut",
  ].join("\n"),
  days: [1, 2, 3, 4, 5, 6],
  open: "11:00",
  close: "18:00",
  breakStart: "",
  breakEnd: "",
  slotMinutes: 60,
  gapMinutes: 0,
  noticeHours: 4,
  daysAhead: 30,
  internDays: [1, 2, 3, 4, 5, 6],
  internOpen: "17:00",
  internClose: "18:00",
  internMinutes: 20,
  indexScope: "region",
  googleVerification: "",
  bingVerification: "",
};
