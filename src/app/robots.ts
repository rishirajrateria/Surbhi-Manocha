import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Amazonbot", "Meta-ExternalAgent", "CCBot"];
export default function robots(): MetadataRoute.Robots {
  // Previews and the temporary vercel.app address must never compete with the real domain.
  if ((process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") || SITE_URL.endsWith(".vercel.app")) return { rules: { userAgent: "*", disallow: "/" } };
  const disallow = ["/admin", "/api/"];
  return { rules: [{ userAgent: "*", allow: "/", disallow }, { userAgent: AI, allow: "/", disallow }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
