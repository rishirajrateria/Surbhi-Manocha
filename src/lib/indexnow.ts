import { abs, SITE_URL } from "./site";

/** Tells Bing (which also feeds ChatGPT search and Copilot) that pages changed. */
export async function ping(paths: string[]) {
  const key = process.env.INDEXNOW_KEY;
  if (!key || process.env.VERCEL_ENV !== "production") return;
  try {
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation: abs("/indexnow.txt"), urlList: paths.map(abs) }),
    });
  } catch (e) {
    console.error("indexnow", e);
  }
}
