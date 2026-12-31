"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { setPayment, setStatus, type Result } from "./actions";

export function AdminNav() {
  const p = usePathname();
  const items = [["/admin", "Dashboard"], ["/admin/leads", "Leads"], ["/admin/internships", "Internships"], ["/admin/calendar", "Calendar"], ["/admin/posts", "Posts"], ["/admin/media", "Photos"], ["/admin/settings", "Settings"]];
  return <nav aria-label="Admin">{items.map(([h, n]) => <Link key={h} href={h} aria-current={(h === "/admin" ? p === h : p.startsWith(h)) ? "page" : undefined}>{n}</Link>)}</nav>;
}

/** Keeps what was typed when a save fails. Pass `ask` to confirm first. */
export function ActionForm({ action, children, submit = "Save", ask, className = "stackf", kind = "", clear = false, bar = false }: { action: (f: FormData) => Promise<Result>; children?: React.ReactNode; submit?: string; ask?: string; className?: string; kind?: string; clear?: boolean; bar?: boolean }) {
  const [res, setRes] = useState<Result>({});
  const [busy, start] = useTransition();
  const router = useRouter();
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (ask && !confirm(ask)) return;
        const form = e.currentTarget;
        const data = new FormData(form);
        setRes({});
        start(async () => {
          try {
            const r = await action(data);
            setRes(r ?? {});
            if (r?.ok && clear) form.reset();
            if (r?.go) router.push(r.go);
          } catch {
            setRes({ error: "That did not save. Check your connection and try again." });
          }
        });
      }}
    >
      {children}
      <div className={`row${bar ? " savebar" : ""}`}>
        <button className={`btn ${kind}`} disabled={busy}>{busy ? "Please wait" : submit}</button>
        <span role="status">{res.error ? <span className="msg-err">{res.error}</span> : res.ok ? <span className="msg-ok">{res.ok}</span> : null}</span>
      </div>
    </form>
  );
}

export function QuickSelect({ id, value, options, what }: { id: number; value: string; options: [string, string][]; what: "status" | "payment" }) {
  const [v, setV] = useState(value);
  const [err, setErr] = useState("");
  const [busy, start] = useTransition();
  useEffect(() => setV(value), [value]);
  return (
    <>
      <select
        aria-label={what === "status" ? "Lead status" : "Payment"} value={v} disabled={busy}
        onChange={(e) => {
          const next = e.target.value;
          setV(next);
          setErr("");
          start(async () => {
            const r = await (what === "status" ? setStatus(id, Number(next)) : setPayment(id, next)).catch(() => ({ error: "Not saved. Try again." }) as Result);
            if (r.error) { setErr(r.error); setV(value); }
          });
        }}
      >
        {options.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
      </select>
      {err && <span className="msg-err" role="alert">{err}</span>}
    </>
  );
}

/** Filter bar: applies as soon as a choice changes. */
export function Filters({ children, live = true }: { children: React.ReactNode; live?: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const ref = useRef<HTMLFormElement>(null);
  const [busy, start] = useTransition();
  const go = () => {
    const q = new URLSearchParams();
    new FormData(ref.current!).forEach((v, k) => { if (v) q.set(k, String(v)); });
    start(() => router.push(`${path}?${q}`, { scroll: false }));
  };
  return (
    <form ref={ref} className="card filters" aria-busy={busy} onSubmit={(e) => { e.preventDefault(); go(); }} onChange={(e) => { const t = e.target as HTMLElement; if (live && t instanceof HTMLSelectElement && !(t.name === "range" && t.value === "custom")) go(); }}>
      {children}
      <button className="btn">{busy ? "Loading" : "Apply"}</button>
    </form>
  );
}

const nice = (m: number) => {
  if (m <= 4) return 4;
  const p = 10 ** Math.floor(Math.log10(m));
  return [1, 2, 4, 5, 10].map((x) => x * p).find((x) => x >= m)!;
};
export function DayBars({ data, name }: { data: { d: string; label: string; n: number }[]; name: string }) {
  const [on, setOn] = useState<number | null>(null);
  const W = 1200, H = 250, L = 40, T = 26, B = 28;
  const top = nice(Math.max(...data.map((x) => x.n)));
  const step = (W - L) / data.length;
  const bw = Math.min(26, Math.max(1, step - 2));
  const y = (n: number) => T + (H - T - B) * (1 - n / top);
  const every = Math.ceil(data.length / 8);
  const peak = data.reduce((a, x, i) => (x.n > data[a].n ? i : a), 0);
  const cx = (i: number) => L + step * i + step / 2;
  return (
    <div className="chart" onMouseLeave={() => setOn(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`${name} per day. The same numbers are in the table below.`}>
        {[0, top / 2, top].map((t) => <g key={t}><line x1={L} x2={W} y1={y(t)} y2={y(t)} stroke={t ? "#ece6ee" : "#b5a5bb"} /><text x={L - 10} y={y(t) + 4} textAnchor="end">{t}</text></g>)}
        {data.map((x, i) => {
          const h = y(0) - y(x.n);
          const r = Math.min(4, bw / 2, h);
          const x0 = cx(i) - bw / 2;
          return (
            <g key={x.d} onMouseEnter={() => setOn(i)}>
              <rect className="hit" x={L + step * i} y={T} width={step} height={H - T - B} />
              {x.n > 0 && <path className="bar" fill="var(--sage)" d={`M${x0} ${y(0)}V${y(x.n) + r}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}V${y(0)}Z`} />}
              {i === peak && x.n > 0 && on === null && <text x={cx(i)} y={y(x.n) - 7} textAnchor="middle" style={{ fill: "var(--ink)" }}>{x.n}</text>}
              {i % every === 0 && data.length - i > every / 2 && <text x={cx(i)} y={H - 8} textAnchor="middle">{x.label}</text>}
            </g>
          );
        })}
      </svg>
      {on !== null && data[on] && <div className="tip" style={{ left: `clamp(70px, ${(cx(on) / W) * 100}%, calc(100% - 70px))` }}>{data[on].label}: <b>{data[on].n}</b></div>}
    </div>
  );
}
