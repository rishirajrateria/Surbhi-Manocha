"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Ctx = { visitor: string; session: string; ref: string; query: string; landing: string };
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 16);

/** Random ids only. No cookies, no fingerprinting, nothing shared with third parties. */
export function context(): Ctx {
  const blank = { visitor: "", session: "", ref: "", query: "", landing: "" };
  try {
    let visitor = localStorage.getItem("sm_v");
    if (!visitor) localStorage.setItem("sm_v", (visitor = rid()));
    const saved = sessionStorage.getItem("sm_s");
    if (saved) return { ...JSON.parse(saved), visitor };
    const s = { session: rid(), ref: document.referrer, query: location.search.slice(0, 500), landing: location.pathname };
    sessionStorage.setItem("sm_s", JSON.stringify(s));
    return { ...s, visitor };
  } catch {
    return blank;
  }
}
export function track(type: string, label = "") {
  if (location.pathname.startsWith("/admin")) return;
  const body = JSON.stringify({ type, label, path: location.pathname, ...context() });
  if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" })))
    fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
}

export function Tracker({ phones }: { phones: string[] }) {
  const path = usePathname();
  useEffect(() => track("pageview"), [path]);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a,button") as HTMLElement | null;
      if (!el) return;
      const where = el.dataset.at || el.closest("[data-zone]")?.getAttribute("data-zone") || "page";
      const href = el.getAttribute("href") || "";
      if (where === "emergency") track("emergency", href.slice(4));
      else if (href.startsWith("tel:")) track("call", where);
      else if (href.includes("wa.me/")) track("whatsapp", where);
      else if (href.startsWith("/internship/apply")) track("apply_click", where);
      else if (href.startsWith("/book")) track("book_click", where);
      else if (href.startsWith("mailto:")) track("email", where);
      else if (el.dataset.track) track(el.dataset.track, where);
    };
    const copy = () => {
      const text = String(getSelection() || "").replace(/\D/g, "");
      if (phones.some((p) => text.includes(p.slice(-10)))) track("copy_phone", "selected text");
    };
    document.addEventListener("click", click, true);
    document.addEventListener("copy", copy);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("copy", copy);
    };
  }, [phones]);
  return null;
}
