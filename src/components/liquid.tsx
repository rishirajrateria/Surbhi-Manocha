"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const NS = "http://www.w3.org/2000/svg";
const node = (n: string, a: Record<string, string | number>) => {
  const e = document.createElementNS(NS, n);
  for (const k in a) e.setAttribute(k, String(a[k]));
  return e;
};

/** Draws how a rounded glass slab bends light: flat in the middle, steep at the rim. */
function lens(w: number, h: number, r: number, rim: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const img = g.createImageData(w, h);
  const [hx, hy] = [w / 2, h / 2];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [px, py] = [x + 0.5 - hx, y + 0.5 - hy];
      const [qx, qy] = [Math.abs(px) - (hx - r), Math.abs(py) - (hy - r)];
      const corner = qx > 0 && qy > 0;
      const len = Math.hypot(qx, qy) || 1;
      const depth = r - (corner ? len : Math.max(qx, qy));
      let [nx, ny] = corner ? [qx / len, qy / len] : qx > qy ? [1, 0] : [0, 1];
      const t = Math.max(0, Math.min(1, 1 - depth / rim)) ** 2.4;
      nx *= Math.sign(px) * t;
      ny *= Math.sign(py) * t;
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * 127;
      img.data[i + 1] = 128 - ny * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

/**
 * Adds real refraction to elements marked data-liquid="blur in px". Only
 * Chromium can bend a backdrop. Other browsers keep the frosted style in CSS.
 */
export function Liquid() {
  const path = usePathname();
  useEffect(() => {
    if (!("userAgentData" in navigator) || matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
    const svg = node("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" });
    document.body.append(svg);
    const els = [...document.querySelectorAll<HTMLElement>("[data-liquid]")];
    const draw = (el: HTMLElement) => {
      const [w, h] = [el.offsetWidth, el.offsetHeight];
      if (!w || !h) return;
      const id = `liquid-${els.indexOf(el)}`;
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const f = node("filter", { id, x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
      f.append(
        node("feImage", { href: lens(w, h, r, Math.min(34, h / 2)), x: 0, y: 0, width: w, height: h, result: "map", preserveAspectRatio: "none" }),
        node("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: Math.min(90, h), xChannelSelector: "R", yChannelSelector: "G" }),
      );
      svg.querySelector(`#${id}`)?.remove();
      svg.append(f);
      el.style.backdropFilter = `blur(${el.dataset.liquid}px) url(#${id}) saturate(1.7)`;
    };
    let timer = 0;
    const dirty = new Set<HTMLElement>();
    const ro = new ResizeObserver((list) => {
      list.forEach((x) => dirty.add(x.target as HTMLElement));
      clearTimeout(timer);
      timer = window.setTimeout(() => { dirty.forEach(draw); dirty.clear(); }, 120);
    });
    els.forEach((el) => ro.observe(el));
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      els.forEach((el) => (el.style.backdropFilter = ""));
      svg.remove();
    };
  }, [path]);
  return null;
}
