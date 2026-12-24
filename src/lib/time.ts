/** India has one time zone and no daylight saving, so a fixed offset is exact. */
const OFFSET = 330 * 60_000;
export const ZONE = "Asia/Kolkata";

export const istDate = (d: Date) => new Date(d.getTime() + OFFSET).toISOString().slice(0, 10);
export const fromIst = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`);
export const addDays = (date: string, n: number) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
export const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

export const fmt = (d: Date | string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, ...o }).format(new Date(d));
export const fmtTime = (d: Date | string) => fmt(d, { hour: "numeric", minute: "2-digit", hour12: true });
export const fmtDay = (d: Date | string) => fmt(d, { weekday: "short", day: "numeric", month: "short" });
export const fmtFull = (d: Date | string) => `${fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}, ${fmtTime(d)}`;
