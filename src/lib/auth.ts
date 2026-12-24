import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const COOKIE = "sm_admin";
const DAYS = 14;

export const authReady = () => (process.env.ADMIN_PASSWORD || "").length >= 10 && (process.env.SESSION_SECRET || "").length >= 32;

// The password is part of the key, so changing it signs every device out.
const key = () => scryptSync(process.env.ADMIN_PASSWORD!, process.env.SESSION_SECRET!, 32);
let memo: { pw?: string; k?: Buffer } = {};
const signingKey = () => {
  if (memo.pw !== process.env.ADMIN_PASSWORD) memo = { pw: process.env.ADMIN_PASSWORD, k: key() };
  return memo.k!;
};
const sign = (v: string) => createHmac("sha256", signingKey()).update(v).digest("base64url");
const same = (a: string, b: string) => {
  const x = createHmac("sha256", "cmp").update(a).digest();
  const y = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(x, y);
};

export const checkPassword = (p: string) => authReady() && same(p, process.env.ADMIN_PASSWORD!);

export async function startSession() {
  const exp = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 86400 });
}
export const endSession = async () => (await cookies()).delete(COOKIE);

export const isAdmin = cache(async () => {
  if (!authReady()) return false;
  const [exp, mac] = ((await cookies()).get(COOKIE)?.value || "").split(".");
  return Boolean(exp && mac && Number(exp) > Date.now() && same(mac, sign(exp)));
});
/** First line of every admin page and action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
