"use client";
import { useEffect, useState } from "react";

/** Light falling through a window, with a branch moving slowly outside. It follows the hour in Meerut. */
const lightAt = () => {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  return h < 5 || h >= 19 ? "lamp" : h < 11 ? "morning" : h < 16 ? "noon" : "evening";
};
const branch = (n: number, x0: number, y0: number, dx: number, dy: number, bend: number, size: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i + 0.6) / n;
    const side = i % 2 ? 1 : -1;
    const angle = (Math.atan2(dy + 2 * bend * t, dx) * 180) / Math.PI + side * (48 - 26 * t);
    return `translate(${Math.round(x0 + dx * t)} ${Math.round(y0 + dy * t + bend * t * t)}) rotate(${Math.round(angle)}) scale(${(size * (1 - 0.35 * t)).toFixed(2)})`;
  });
const LEAVES = [...branch(9, 900, 30, -640, 150, 190, 1.35), ...branch(7, 940, 190, -400, 190, 210, 1.15)];

export function Daylight() {
  const [light, setLight] = useState("morning");
  useEffect(() => {
    const set = () => setLight(lightAt());
    set();
    const id = setInterval(set, 300_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="sky" data-light={light} aria-hidden="true">
      <svg className="panes" viewBox="0 0 900 700" fill="#fffdf8">
        <g transform="translate(170 10) skewX(-18) rotate(6)">
          {[0, 1, 2].flatMap((x) => [0, 1].map((y) => <rect key={`${x}${y}`} x={x * 226} y={y * 320} width="190" height="284" rx="4" />))}
        </g>
      </svg>
      <svg className="leaves" viewBox="0 0 900 640" fill="#4a5b50" stroke="#4a5b50">
        <path d="M900 30Q580 105 260 370M940 190Q740 285 540 590" fill="none" strokeWidth="5" />
        {LEAVES.map((t) => <path key={t} transform={t} strokeWidth="0" d="M0 0C30-40 98-46 150 0C98 40 30 34 0 0Z" />)}
      </svg>
    </div>
  );
}
