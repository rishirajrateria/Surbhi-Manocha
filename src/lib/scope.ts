import type { District } from "@/content/places/parse";
import type { Settings } from "./defaults";

/**
 * Which service-in-a-district pages search engines are asked to index.
 * District and town pages are always indexed. The switch is in /admin/settings.
 */
export const isIndexed = (d: District, s: Settings) => d.near || s.indexScope === "all";
