export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://surbhimanocha.com"
).replace(/\/$/, "");
export const NAME = "Surbhi Manocha";
export const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);
