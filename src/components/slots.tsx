"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Arrow } from "./icons";

type Day = { date: string; slots: string[] };
export const ist = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(new Date(iso));
export const time = (iso: string) => ist(iso, { hour: "numeric", minute: "2-digit", hour12: true });
const noon = (d: string) => `${d}T12:00:00+05:30`;

/** Free times from the clinic diary. Sessions and internship interviews each ask for their own. */
export function useSlots(url: string) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [broken, setBroken] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [month, setMonth] = useState("");
  const load = useCallback(async () => {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (!r.ok) throw 0;
      const d = (await r.json()) as { days: Day[] };
      setDays(d.days);
      const first = d.days.find((x) => x.slots.length);
      setDate((c) => (d.days.find((x) => x.date === c)?.slots.length ? c : (first?.date ?? "")));
      setMonth((m) => m || (first?.date ?? d.days[0]?.date ?? "").slice(0, 7));
    } catch {
      setBroken(true);
    }
  }, [url]);
  useEffect(() => { load(); }, [load]);
  return { days, broken, date, setDate, slot, setSlot, month, setMonth, load, none: Boolean(days && !days.some((d) => d.slots.length)) };
}

export function SlotPicker({ s, empty, onPick }: { s: ReturnType<typeof useSlots>; empty: string; onPick?: () => void }) {
  const { days, date, setDate, slot, setSlot, month, setMonth } = s;
  const byDate = useMemo(() => new Map(days?.map((d) => [d.date, d.slots])), [days]);
  const months = useMemo(() => [...new Set(days?.map((d) => d.date.slice(0, 7)))], [days]);
  const cells = useMemo(() => {
    if (!month) return [];
    const [y, m] = month.split("-").map(Number);
    const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return [...Array(lead).fill(""), ...Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)] as string[];
  }, [month]);
  const mi = months.indexOf(month);
  const slots = byDate.get(date) ?? [];
  return (
    <>
      <div className="cal" aria-busy={!days}>
        <div className="cal-head">
          <button type="button" className="round" style={{ opacity: mi > 0 ? 1 : 0.35 }} disabled={mi <= 0} onClick={() => setMonth(months[mi - 1])} aria-label="Previous month"><Arrow left /></button>
          <span aria-live="polite">{month ? ist(noon(`${month}-01`), { month: "long", year: "numeric" }) : "Loading"}</span>
          <button type="button" className="round" style={{ opacity: mi < months.length - 1 ? 1 : 0.35 }} disabled={mi >= months.length - 1} onClick={() => setMonth(months[mi + 1])} aria-label="Next month"><Arrow /></button>
        </div>
        <div className="cal-grid">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <div key={d} className="dow" aria-hidden="true">{d}</div>)}
          {cells.map((d, i) => d ? (
            <button key={d} type="button" className="day" disabled={!byDate.get(d)?.length} aria-pressed={d === date} aria-label={ist(noon(d), { weekday: "long", day: "numeric", month: "long" })} onClick={() => { setDate(d); setSlot(""); }}>{Number(d.slice(8))}</button>
          ) : <span key={`x${i}`} />)}
        </div>
      </div>
      <div>
        <h2 style={{ fontSize: "1.3rem" }}>{date ? ist(noon(date), { weekday: "long", day: "numeric", month: "long" }) : days ? empty : "Finding free times"}</h2>
        <div className="slots">{slots.map((x) => <button key={x} type="button" className="slot" aria-pressed={x === slot} onClick={() => { setSlot(x); onPick?.(); }}>{time(x)}</button>)}</div>
      </div>
    </>
  );
}
