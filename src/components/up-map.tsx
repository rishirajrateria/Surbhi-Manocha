import { DISTRICTS, FOCUS_AREAS } from "@/content/places/parse";

/** Every district at its true position, with a line of light from the Meerut clinic to each. */
const X = (lon: number) => Math.round((lon - 76.75) * 890) / 10 + 14;
const Y = (lat: number) => Math.round((30.4 - lat) * 1000) / 10 + 10;
const [MX, MY] = [X(77.7), Y(28.99)];
const LABEL: Record<string, [number, number, "start" | "end" | "middle"]> = {
  saharanpur: [12, 5, "start"], noida: [-12, 14, "end"], bareilly: [14, 20, "start"], agra: [-12, 6, "end"], lucknow: [13, -5, "start"], kanpur: [-4, 25, "middle"],
  jhansi: [-12, 6, "end"], prayagraj: [0, 25, "middle"], varanasi: [13, 8, "start"], gorakhpur: [10, -12, "middle"],
};
/** Labels that still fit on a phone */
const MAIN = new Set(["saharanpur", "agra", "lucknow", "varanasi"]);
const focus = new Set(FOCUS_AREAS.map((a) => a.slug));

export function UpMap() {
  const pts = DISTRICTS.map((d) => ({ slug: d.slug, name: d.name, x: X(d.lon), y: Y(d.lat) }));
  return (
    <svg className="upmap" viewBox="-60 0 790 670" aria-hidden="true">
      <defs>
        <radialGradient id="ray" gradientUnits="userSpaceOnUse" cx={MX} cy={MY} r="620"><stop offset="0" stopColor="#ffd9a0" /><stop offset=".45" stopColor="#e79aa8" stopOpacity=".55" /><stop offset="1" stopColor="#a99be8" stopOpacity=".28" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".75" /><stop offset=".35" stopColor="#f0a98f" stopOpacity=".28" /><stop offset="1" stopColor="#f0a98f" stopOpacity="0" /></radialGradient>
      </defs>
      <g className="rays" fill="none" stroke="url(#ray)">
        {pts.map((p) => {
          const [dx, dy] = [p.x - MX, p.y - MY];
          return <path key={p.slug} pathLength={1} d={`M${MX} ${MY}Q${Math.round(MX + dx * 0.5 + dy * 0.16)} ${Math.round(MY + dy * 0.5 - Math.abs(dx) * 0.2)} ${p.x} ${p.y}`} />;
        })}
      </g>
      <circle cx={MX} cy={MY} r="120" fill="url(#halo)" />
      {pts.map((p) => <circle key={p.slug} cx={p.x} cy={p.y} r={focus.has(p.slug) ? 5 : 3.4} fill={focus.has(p.slug) ? "#ffd9a0" : "#d9c8ee"} />)}
      <circle cx={MX} cy={MY} r="11" fill="#fff" />
      <text className="home" x={MX - 60} y={MY + 9} textAnchor="end">Meerut</text>
      {pts.filter((p) => LABEL[p.slug]).map((p) => <text key={p.slug} className={MAIN.has(p.slug) ? undefined : "minor"} x={p.x + LABEL[p.slug][0]} y={p.y + LABEL[p.slug][1]} textAnchor={LABEL[p.slug][2]}>{p.name.replace(/ Nagar$/, "")}</text>)}
    </svg>
  );
}
