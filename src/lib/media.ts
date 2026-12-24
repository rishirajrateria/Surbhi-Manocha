import { unstable_cache } from "next/cache";
import { db, hasDb } from "./db";

export type MediaItem = { id: string; alt: string; width: number; height: number; gallery: boolean };
export const mediaUrl = (id: string) => `/media/${id}`;

const cached = unstable_cache(
  async (): Promise<MediaItem[]> => {
    if (!hasDb) return [];
    const sql = await db();
    return [...(await sql<MediaItem[]>`select id, alt, width, height, gallery from media where gallery order by sort, created_at desc limit 40`)].map((x) => ({ ...x }));
  },
  ["gallery"],
  { tags: ["media"], revalidate: 3600 },
);
export const getGallery = async () => {
  try {
    return await cached();
  } catch (e) {
    console.error("gallery", e);
    return [];
  }
};
