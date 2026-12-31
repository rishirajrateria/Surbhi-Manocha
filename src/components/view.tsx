import Image from "next/image";

/**
 * The opening picture: an archway onto a morning landscape, with two chairs waiting.
 * Surbhi's portrait takes the place of the landscape once it is uploaded.
 * The sky follows the hour in Meerut (see Daylight and .view in globals.css).
 */
const round = (n: number) => Math.round(n * 10) / 10;
const ARCH = "M0 1V.35C0 .19 .16 .125 .5 0C.84 .125 1 .19 1 .35V1Z";
const arch = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + h}V${y + h * 0.35}C${x} ${y + h * 0.19} ${x + w * 0.16} ${y + h * 0.125} ${x + w / 2} ${y}C${x + w * 0.84} ${y + h * 0.125} ${x + w} ${y + h * 0.19} ${x + w} ${y + h * 0.35}V${y + h}`;

const Tree = ({ x, y, s, c, d }: { x: number; y: number; s: number; c: string; d: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-3 0C-1-18-2-30-1-44H4C3-30 4-16 8 0Z" fill="#6d5a4c" />
    <path d="M-34-40C-46-54-34-72-22-70C-20-88 6-94 14-80C32-84 44-66 34-54C40-40 22-32 12-38C2-30-24-28-34-40Z" fill={c} />
    <path d="M-34-40C-24-46-8-40 2-48C12-42 26-46 36-54C40-40 22-32 12-38C2-30-24-28-34-40Z" fill={d} />
  </g>
);
const Cypress = ({ x, y, s, c }: { x: number; y: number; s: number; c: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-2 0V-8C-14-20-10-60 0-84C10-60 14-20 2-8V0Z" fill={c} />;

/** A flowering branch that hangs into the frame. */
const BLOOMS = Array.from({ length: 46 }, (_, i) => {
  const t = i / 45, w = Math.sin(i * 12.9898) * 43758.5453, r = w - Math.floor(w), q = Math.sin(i * 78.233) * 12543.123, k = q - Math.floor(q);
  const second = i % 3 === 0;
  const x = second ? 470 - 120 * t : 478 - 250 * t, y = second ? 84 + 120 * t * t + 40 * t : 62 + 20 * t + 96 * t * t;
  return { x: round(x + (r - 0.5) * 44), y: round(y + (k - 0.5) * 40), a: Math.round(r * 360), s: round((0.75 + k * 0.6) * (1.1 - 0.4 * t)), c: ["#d9826a", "#e39a80", "#c96f5c", "#efb79f"][i % 4], leaf: i % 5 === 1 };
});

function Landscape() {
  return (
    <svg className="view" viewBox="0 0 470 655" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        {([["am", "#c3dad8", "#f1e6d6", "#f8d3b4"], ["noon", "#a9cfd6", "#d9e8e2", "#f4efdf"], ["pm", "#e2b9a0", "#f5cf9f", "#f3a97c"], ["lamp", "#35505f", "#6f8490", "#dba888"]] as const).map(([k, a, b, c]) => (
          <linearGradient key={k} id={`v-${k}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={a} /><stop offset=".34" stopColor={b} /><stop offset=".56" stopColor={c} /></linearGradient>
        ))}
        <radialGradient id="v-halo"><stop stopColor="#fffaf0" stopOpacity=".95" /><stop offset=".3" stopColor="#fff3dd" stopOpacity=".55" /><stop offset="1" stopColor="#fff3dd" stopOpacity="0" /></radialGradient>
        <linearGradient id="v-mist" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff8ec" stopOpacity="0" /><stop offset="1" stopColor="#fff8ec" stopOpacity=".72" /></linearGradient>
        <linearGradient id="v-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset=".38" stopColor="#27424d" stopOpacity="0" /><stop offset=".66" stopColor="#27424d" /></linearGradient>
        <linearGradient id="v-water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fdeed9" /><stop offset="1" stopColor="#b5d0cc" /></linearGradient>
      </defs>
      <rect width="470" height="655" fill="url(#v-am)" />
      {["noon", "pm", "lamp"].map((k) => <rect key={k} className={`by-${k}`} width="470" height="655" fill={`url(#v-${k})`} />)}
      <g className="v-stars by-lamp" fill="#fff6e4">{[[70, 190], [130, 128], [208, 84], [262, 150], [96, 262], [180, 214]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 2 ? 1.4 : 2} />)}</g>
      <g className="v-sun"><circle cx="196" cy="268" r="170" fill="url(#v-halo)" /><circle cx="196" cy="268" r="39" fill="#fffaf0" /></g>
      <g className="v-birds" fill="none" stroke="#5f6f69" strokeWidth="2.2" strokeLinecap="round"><path d="M96 206q8-9 14 0q7-9 15 0M136 184q6-7 11 0q6-7 12 0M150 218q5-6 9 0q5-6 10 0" /></g>
      <g className="v1"><g>
        <path d="M-20 372C40 330 84 316 128 336C176 296 226 288 276 326C330 300 392 296 490 344V680H-20Z" fill="#b4cbc6" />
        <rect x="-20" y="318" width="510" height="92" fill="url(#v-mist)" />
      </g></g>
      <g className="v2"><g>
        <path d="M-20 420C50 380 120 384 178 402C250 372 350 366 490 402V680H-20Z" fill="#92b3a7" />
        <g transform="translate(268 389)" fill="#f7e6d3"><path d="M-23 0V-26H-18V0ZM18 0V-26H23V0ZM-7 0V-26H-3V0ZM4 0V-26H8V0Z" /><path d="M-29-26H29V-31H-29ZM-21-31C-24-50-7-54 0-68C7-54 24-50 21-31Z" /><path d="M-34 0H34V6H-34Z" /></g>
        {[[52, 402, 0.42], [70, 398, 0.52], [90, 402, 0.4], [410, 388, 0.5], [430, 392, 0.62]].map(([x, y, s]) => <Cypress key={x} x={x} y={y} s={s} c="#688f81" />)}
        <rect x="-20" y="372" width="510" height="78" fill="url(#v-mist)" opacity=".75" />
      </g></g>
      <g className="v3"><g>
        <path d="M-20 470C60 428 150 440 230 446C320 428 400 432 490 456V680H-20Z" fill="#6f998a" />
        <path className="v-water" d="M222 446C262 452 300 460 286 474C262 494 172 500 158 528C142 562 214 590 236 680H20C24 600 60 560 84 524C108 490 224 478 226 464C227 456 214 452 208 447Z" fill="url(#v-water)" />
        <path className="v-glint" d="M214 474H254M150 506H196M120 540H150M96 574H168M84 612H190" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity=".8" fill="none" />
        <path d="M300 520C360 500 420 498 490 506M300 546C370 522 430 520 490 526" stroke="#8bb09f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <Tree x={330} y={486} s={0.9} c="#4f7a6b" d="#41695c" /><Tree x={388} y={500} s={1.25} c="#578473" d="#456f61" /><Tree x={48} y={500} s={1.15} c="#4f7a6b" d="#41695c" />
      </g></g>
      <g className="v4"><g>
        <path d="M-20 600C40 560 100 588 150 640L160 700H-20ZM490 556C400 552 316 584 262 660V700H490Z" fill="#41695c" />
        <path d="M-20 640C40 610 90 624 130 680H-20ZM490 604C420 598 350 620 306 680H490Z" fill="#355a4f" />
        {[[300, 628, 12], [326, 606, -8], [360, 596, 10], [398, 588, -6], [436, 582, 9], [30, 606, -10], [72, 612, 12], [108, 634, -6]].map(([x, y, r], i) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 6V-24M0-6L-7-16M0-10L7-20" stroke="#6f998a" strokeWidth="2.4" fill="none" strokeLinecap="round" /><circle cy="-28" r="5.5" fill={i % 2 ? "#e6b566" : "#efb79f"} /></g>)}
      </g></g>
      <rect className="by-pm v-tone" width="470" height="655" fill="#e98f5a" opacity="0" /><rect className="by-lamp v-dim" width="470" height="655" fill="url(#v-dusk)" opacity="0" />
      <g className="v-bloom">
        <path d="M490 46C400 66 300 74 226 170M490 78C440 100 380 150 350 244" stroke="#6d5a4c" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        {BLOOMS.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a}) scale(${b.s})`}>{b.leaf ? <path d="M0 0C6-14 24-16 32-4C22 8 8 10 0 0Z" fill="#5c8576" /> : <><path d="M0 0C-12-6-12-20 0-24C12-20 12-6 0 0ZM0 0C11-7 24-1 21 12C9 16-1 12 0 0ZM0 0C1 12-9 16-21 12C-24-1-11-7 0 0Z" fill={b.c} /><circle r="2.6" fill="#fff3dd" /></>}</g>)}
      </g>
    </svg>
  );
}

const Chair = ({ x, flip = 1, c, d }: { x: number; flip?: number; c: string; d: string }) => (
  <g transform={`translate(${x} 612) scale(${flip * 1.02} 1.02)`}>
    <path d="M-42 40L-56 118M52 40L64 118" stroke="#3b3a38" strokeWidth="8" strokeLinecap="round" />
    <path d="M-78-112C-82-142-34-146-26-116L-8 6H70C90 6 92 50 70 50H-36C-58 50-64 34-66 12Z" fill={c} />
    <path d="M-66 12C-64 34-58 50-36 50H70C84 50 88 34 84 22C40 34-20 32-66 12Z" fill={d} />
    <path d="M-66-106C-66-122-44-124-38-108L-20-8" stroke="#fff" strokeOpacity=".28" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
);

export function Archway({ photo }: { photo: string }) {
  return (
    <div className="hero-pic">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true"><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d={ARCH} /></clipPath></svg>
      <svg className="frame" viewBox="0 0 640 760" aria-hidden="true">
        <path d={arch(43, -24, 554, 706)} fill="none" stroke="#d98d68" strokeOpacity=".55" strokeWidth="1.6" />
        <path d={`${arch(62, -4, 516, 682)}Z`} fill="#fffaf3" />
      </svg>
      <div className="arch">{photo ? <Image src={photo} alt="Surbhi Manocha, psychologist in Meerut" fill priority fetchPriority="high" sizes="(max-width: 860px) 50vw, 480px" /> : <Landscape />}</div>
      <svg className="frame" viewBox="0 0 640 760" aria-hidden="true">
        <path d={arch(85, 18, 470, 646)} fill="none" stroke="#7a5a44" strokeOpacity=".22" strokeWidth="5" />
        <path d="M40 664H600V686H40Z" fill="#fffaf3" /><path d="M40 686H600V693H40Z" fill="#c9a78d" fillOpacity=".55" />
        {!photo && (
          <>
            <ellipse cx="320" cy="738" rx="314" ry="15" fill="#6d5a4c" fillOpacity=".13" />
            <Chair x={112} c="#86ab9b" d="#5c8576" /><Chair x={528} flip={-1} c="#e6b566" d="#cf9c4e" />
            <path d="M320 672V730M292 736C300 726 340 726 348 736" stroke="#a8644a" strokeWidth="8" strokeLinecap="round" fill="none" /><ellipse cx="320" cy="668" rx="62" ry="10" fill="#d98d68" /><ellipse cx="320" cy="665" rx="62" ry="9" fill="#e6a583" />
            <path className="steam" d="M292 632C286 622 298 616 292 604M303 634C298 626 308 620 303 611" stroke="#fffaf3" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M280 642H312V652C312 664 280 664 280 652ZM312 645C322 643 322 655 311 654" fill="#fffaf3" stroke="#fffaf3" strokeWidth="3" />
            <path d="M341 664C335 652 338 644 342 638H354C358 644 361 652 355 664Z" fill="#41625a" /><path d="M348 640V612M348 632L337 616M348 630L360 618" stroke="#5c8576" strokeWidth="2.6" strokeLinecap="round" /><circle cx="348" cy="608" r="7.5" fill="#e6b566" /><circle cx="336" cy="613" r="6" fill="#d98d68" /><circle cx="361" cy="615" r="6" fill="#efb79f" />
          </>
        )}
      </svg>
    </div>
  );
}
