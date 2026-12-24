import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import { getSettings } from "@/lib/settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: "Surbhi Manocha, Psychologist in Meerut",
    applicationName: "Surbhi Manocha",
    formatDetection: { telephone: false },
    verification: { google: s.googleVerification || undefined, other: s.bingVerification ? { "msvalidate.01": s.bingVerification } : undefined },
  };
}
export const viewport: Viewport = { themeColor: "#4b2a55", width: "device-width", initialScale: 1 };

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
