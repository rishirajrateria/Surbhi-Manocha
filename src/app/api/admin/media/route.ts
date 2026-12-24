import { randomBytes } from "node:crypto";
import { revalidateTag } from "next/cache";
import sharp, { type OutputInfo } from "sharp";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { mediaUrl } from "@/lib/media";
import { clip } from "@/lib/request";

export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const f = await req.formData();
  const file = f.get("file");
  if (!(file instanceof File) || file.size > 12_000_000) return Response.json({ error: "Please choose a photo under 12 MB." }, { status: 400 });
  let out: { data: Buffer; info: OutputInfo };
  try {
    // Re-encoding also strips location and camera data from the photo.
    out = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 80_000_000 }).rotate().resize(2000, 2000, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
  } catch {
    return Response.json({ error: "That file could not be read as a photo. Use JPG, PNG or WebP." }, { status: 400 });
  }
  const id = randomBytes(8).toString("hex");
  const sql = await db();
  await sql`insert into media (id, mime, bytes, width, height, alt, gallery) values (${id}, 'image/webp', ${out.data}, ${out.info.width}, ${out.info.height}, ${clip(f.get("alt"), 200)}, ${f.get("gallery") === "1"})`;
  revalidateTag("media", { expire: 0 });
  return Response.json({ url: mediaUrl(id) });
}
