const AI = [/chatgpt\.com|chat\.openai\.com/, /gemini\.google|bard\.google/, /perplexity\.ai/, /claude\.ai/, /copilot\.microsoft|bing\.com\/chat/, /deepseek|grok\.com|x\.ai|meta\.ai|you\.com|mistral/];
const SOCIAL = /instagram|facebook|fb\.|t\.co|twitter|x\.com|linkedin|youtube|youtu\.be|pinterest|reddit|threads/;
const SEARCH = /google\.|bing\.|yahoo\.|duckduckgo|ecosia|yandex|brave/;

export const CHANNELS = ["Google Search", "Google Business Profile", "AI assistants", "Other search", "Social", "WhatsApp", "Paid ads", "Campaign", "Referral", "Direct"];

/** Turns a landing URL's query and referrer into one readable traffic source. */
export function channelOf(referrer: string, query: string, host: string) {
  const q = new URLSearchParams(query);
  const src = (q.get("utm_source") || "").toLowerCase();
  const med = (q.get("utm_medium") || "").toLowerCase();
  if (q.get("gclid") || q.get("gbraid") || q.get("wbraid") || /cpc|ppc|paid/.test(med)) return "Paid ads";
  if (/gbp|gmb|google_business|business_profile/.test(src + med)) return "Google Business Profile";
  let h = "";
  try {
    h = new URL(referrer).hostname.toLowerCase();
  } catch {}
  const from = src || h;
  if (AI.some((r) => r.test(from) || r.test(h)) || /^(chatgpt|openai|gemini|perplexity|claude|copilot)/.test(src)) return "AI assistants";
  if (/whatsapp|wa\.me/.test(from)) return "WhatsApp";
  if (q.get("fbclid") || q.get("igshid") || SOCIAL.test(from)) return "Social";
  if (src) return "Campaign";
  if (!h || h === host) return "Direct";
  if (/(^|\.)google\./.test(h)) return "Google Search";
  if (SEARCH.test(h)) return "Other search";
  return "Referral";
}
