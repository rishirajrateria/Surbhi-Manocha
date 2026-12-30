// Draws the illustrated scene for each service into public/images/scenes.
// Run after editing: node scripts/scenes.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const C = { cream: "#f8ece1", mist: "#e2ebe4", blush: "#f6e0d3", sand: "#f0d5c1", leafbg: "#cfddd3", white: "#fffaf4", sage: "#86ab9b", sageL: "#a9c5b8", sageD: "#5c8576", deep: "#41625a", night: "#2f4943", clay: "#d98d68", clayD: "#c17550", gold: "#e6b566", ink: "#33303a", grey: "#b9b6b4", plum: "#7d5a6b" };
const SKIN = [["#d9a27c", "#c98f69"], ["#c58a63", "#b27852"], ["#e2b08c", "#d29c77"]];

const g = (x, y, s, inner, flip = 1, cls = "") => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><g${cls ? ` class="${cls}"` : ""}>${inner}</g></g>`;
const p = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, c, w, more = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const dot = (x, y, r, c, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
const oval = (x, y, a, b, c, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${more}/>`;
const box = (x, y, w, h, r, c, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;

/** Arm: shoulder, elbow, hand. The sleeve covers the upper arm and, if long, most of the forearm. */
const arm = ([a, b, c], sleeve, skin, long = false) => {
  const m = long ? [b[0] + (c[0] - b[0]) * 0.5, b[1] + (c[1] - b[1]) * 0.5] : b;
  return line(`M${a}L${b}L${m}`, C.ink, 30, 'opacity=".13"') + line(`M${b}L${c}`, skin, 17) + dot(c[0], c[1], 11, skin) + line(`M${a}L${b}${long ? `L${m}` : ""}`, sleeve, 26);
};

// Heads seen from the side, looking right
const SIDE = {
  bob: (h) => p("M20-34C-8-52-46-36-44 4C-43 28-32 40-14 36C-8 28-10 10-5-3C8-5 22-9 29-14C32-26 28-31 20-34Z", h),
  long: (h) => p("M20-34C-8-52-46-36-43 6C-42 40-54 66-44 96C-26 104-8 86-9 52C-11 30-9 10-5-3C8-5 22-9 29-14C32-26 28-31 20-34Z", h),
  bun: (h) => dot(-37, -20, 17, h) + p("M29-11C35-38 8-49-11-42C-38-34-40-2-27 24C-18 22-14 8-11-3C2-4 17-7 29-11Z", h),
  short: (h) => p("M29-10C40-36 16-52-9-44C-37-37-38-6-28 14L-19 14C-19 2-15-6-9-11C6-6 19-7 29-10Z", h),
  pony: (h) => p("M-28-22C-62-26-66 14-54 48C-40 38-34 8-24-6Z", h) + p("M29-11C35-38 8-49-11-42C-38-34-38-4-27 18C-18 18-14 8-11-3C2-4 17-7 29-11Z", h),
};
const sideHead = (x, y, [skin, shade], hair, hc, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})">${p("M-29-4C-29-26-14-34 2-34C20-34 29-22 29-6C30-1 34 4 35 8C35 11 30 11 29 13C27 27 17 35 4 35C-15 35-29 18-29-4Z", skin)}${SIDE[hair](hc)}${hair === "bob" || hair === "long" ? "" : dot(-10, 5, 7, shade)}</g>`;

/** Sitting, seen from the side, facing right. The hip is 0,0 and the floor is 122 below. */
function sitting({ skin = SKIN[0], hair = "bob", hc = C.ink, top = C.sage, legs = C.deep, shoe = C.ink, arms = [], long, tilt, kurta, back = [[2, -2], [80, 4], [66, 104]], front = [[2, -4], [90, 0], [98, 104]], behind = "" }) {
  const leg = (q, c, dark) => line(`M${q[0]}L${q[1]}L${q[2]}`, c, 33) + `<g transform="translate(${q[2]})">${p("M-15 18V-4H13C16 6 36 6 38 18Z", dark)}</g>`;
  return leg(back, legs, shoe) + `<g opacity=".16">${line(`M${back[0]}L${back[1]}L${back[2]}`, C.ink, 33)}</g>` + (arms[1] ? arm(arms[1], top, skin[1], long) : "") + leg(front, legs, shoe)
    + (kurta ? p("M-34 0C-36 14-30 20-14 20L82 20C96 20 98-18 84-20L20-26Z", top) : "")
    + `<g class="breathe">${behind}${line("M2-120L6-152", skin[1], 23)}${p("M-35 8C-42-30-40-84-30-108C-24-122-8-128 6-127C22-126 32-114 34-98C38-66 32-34 38 6C38 16-34 18-35 8Z", top)}${sideHead(11, -184, skin, hair, hc, tilt)}${arms[0] ? arm(arms[0], top, skin[0], long) : ""}</g>`;
}

// Heads seen from the front
const FRONT = {
  short: ["", "M-33 2C-41-54 41-54 33 2C29-8 25-13 20-16C6-10-12-12-22-18C-28-12-31-6-33 2Z"],
  long: ["M-39-4C-42-54 42-54 39-4C38 26 50 48 44 76C24 88-24 88-44 76C-50 48-38 26-39-4Z", "M-32 6C-40-54 40-54 32 6C27-10 14-22 1-29C-12-22-27-10-32 6Z"],
  bun: ["M-15-44A17 17 0 1 0 15-44A17 17 0 1 0-15-44Z", "M-33 4C-41-54 41-54 33 4C27-10 14-22 1-29C-12-22-27-10-33 4Z"],
  bob: ["M-40-2C-43-54 43-54 40-2C42 18 42 30 36 38C18 46-18 46-36 38C-42 30-42 18-40-2Z", "M-32 0C-40-52 40-52 32 0C16-6-2-14-12-24C-16-14-24-6-32 0Z"],
  pigtails: ["M-34-18C-62-26-64 10-52 28C-42 22-36 4-30-6ZM34-18C62-26 64 10 52 28C42 22 36 4 30-6Z", "M-33 4C-41-54 41-54 33 4C27-10 14-22 1-29C-12-22-27-10-33 4Z"],
};
const frontHead = (x, y, [skin, shade], hair, hc, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})">${p(FRONT[hair][0] || "M0 0", hc)}${line("M0 22L0 50", shade, 23)}${dot(-30, 5, 6, shade)}${dot(30, 5, 6, shade)}${oval(0, 0, 30, 35, skin)}${p(FRONT[hair][1], hc)}</g>`;

/** Standing, seen from the front. The floor is 0,0 and the head is 330 above. */
function standing({ skin = SKIN[0], hair = "short", hc = C.ink, top = C.sage, legs = C.deep, shoe = C.ink, hem = -120, wide = 46, arms = [], long, tilt, over = "", headUp = 0 }) {
  return line("M-17-150L-19-14", legs, 30) + line("M17-150L19-14", legs, 30) + oval(-22, -4, 20, 9, shoe) + oval(22, -4, 20, 9, shoe)
    + `<g class="breathe">${frontHead(0, -334 + headUp, skin, hair, hc, tilt)}${p(`M-20-286C-42-282-50-268-48-244L-${wide} ${hem}C-${wide} ${hem + 8} ${wide} ${hem + 8} ${wide} ${hem}L48-244C50-268 42-282 20-286C10-274-10-274-20-286Z`, top)}${over}${arms.map((a) => arm(a, top, skin[0], long)).join("")}</g>`;
}

const pot = (x, y, s, leaf = C.sageD, potc = C.clay) => g(x, y, s, `<g class="sway">${line("M0-50C-4-90 0-120 6-150M0-60C-16-84-34-96-46-102M2-60C16-80 34-92 46-94", C.deep, 4)}${[[6, -158, 0], [-54, -108, -58], [54, -100, 62], [-24, -132, -28], [32, -130, 34]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})">${p("M0 28C-24 12-20-18 0-36C20-18 24 12 0 28Z", leaf)}${line("M0 26V-18", C.night, 1.6, 'opacity=".35"')}</g>`).join("")}</g>${p("M-32-54H32L24 0H-24Z", potc)}${box(-36, -62, 72, 14, 5, potc)}${box(-32, -48, 64, 5, 0, C.ink, 'opacity=".1"')}`);
const chair = (x, y, s, flip, c, d) => g(x, y, s, `${line("M-42 40L-56 120M52 40L64 120", C.night, 9)}${p("M-78-112C-82-142-34-146-26-116L-8 6H70C90 6 92 50 70 50H-36C-58 50-64 34-66 12Z", c)}${p("M-66 12C-64 34-58 50-36 50H70C84 50 88 34 84 22C40 34-20 32-66 12Z", d)}`, flip);
const bubble = (x, y, w, h, c, tail, inner = "", cls = "float") => `<g class="${cls}">${p(tail, c)}${box(x, y, w, h, Math.min(h / 2, 34), c)}${inner}</g>`;
const floor = (c = C.sand, y = 498) => oval(320, y, 292, 17, c);
const blob = (c) => p("M78 470C36 330 92 158 246 122C398 88 548 172 574 312C586 378 580 432 566 470Z", c);
const heart = (x, y, s, c, cls = "") => g(x, y, s, p("M0 18C-34-4-26-32-10-30C-4-30 0-24 0-20C0-24 4-30 10-30C26-32 34-4 0 18Z", c), 1, cls);
const clip = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${box(-24, -32, 48, 64, 6, C.clayD)}${box(-19, -25, 38, 52, 3, C.white)}${line("M-12-12H12M-12 0H12M-12 12H4", C.grey, 3.4)}${box(-9, -36, 18, 9, 3, C.night)}</g>`;
const knot = (x, y, s, c, w = 4) => g(x, y, s, line("M-34 6C-40-22-6-30 2-10C10 14-24 22-28 2C-30-20 6-26 18-8C28 10 0 26-12 12C-24-6 4-22 24-14C40-8 34 12 48 10C58 8 60 2 70 4", c, w, 'pathLength="1" class="draw"'));
const table = (x, y, w, h, c = C.clay, d = C.clayD) => line(`M${x - w * 0.34} ${y}L${x - w * 0.4} ${y + h}M${x + w * 0.34} ${y}L${x + w * 0.4} ${y + h}`, d, 9) + box(x - w / 2, y - 8, w, 16, 8, c);

const scenes = {
  // Counsellor listening, client speaking, the tangle leaving in the words
  individual: [C.cream, blob(C.blush) + floor() + pot(322, 494, 0.72) + chair(148, 378, 1, 1, C.sage, C.sageD) + chair(494, 378, 1, -1, C.gold, "#cf9c4e")
    + g(152, 378, 1, sitting({ hair: "bun", top: C.white, legs: C.deep, long: true, arms: [[[4, -98], [22, -42], [64, -44]]], kurta: false }) + clip(74, -56, 14, 0.86))
    + g(490, 378, 1, sitting({ skin: SKIN[1], hair: "short", top: C.clay, legs: C.ink, shoe: C.clayD, arms: [[[4, -98], [20, -48], [72, -74]]], tilt: 4 }), -1)
    + bubble(262, 98, 156, 78, C.white, "M372 160L408 196L398 150Z", knot(330, 137, 1.12, C.clay, 4.4))],
  // Two people turning back towards each other
  couple: [C.mist, blob(C.leafbg) + floor("#c6d6cb") + `${line("M120 440V494M520 440V494", C.night, 11)}${box(92, 252, 456, 180, 58, C.sage)}${line("M320 262V360", C.sageD, 3, 'opacity=".5"')}${box(112, 356, 416, 86, 26, C.sageL)}`
    + [[238, 1, { skin: SKIN[1], hair: "short", top: C.deep, legs: C.ink, shoe: C.clayD, tilt: 7 }], [402, -1, { skin: SKIN[2], hair: "long", top: C.clay, legs: C.night, shoe: C.gold, tilt: 7 }]].map(([x, f, o]) => g(x, 378, 1, line("M-22-4L-28 38L-24 104M22-4L28 38L24 104", o.legs, 33) + oval(-26, 116, 20, 9, o.shoe) + oval(26, 116, 20, 9, o.shoe)
      + `<g class="breathe">${frontHead(2, -186, o.skin, o.hair, o.hc ?? C.ink, o.tilt)}${p("M-20-138C-42-134-50-120-48-98L-44 8C-44 20 44 20 44 8L48-98C50-120 42-134 20-138C10-126-10-126-20-138Z", o.top)}${arm([[-38, -112], [-50, -52], [-26, -10]], o.top, o.skin[0], true)}${arm([[38, -112], [54, -58], [80, -22]], o.top, o.skin[0], true)}</g>`, f)).join("")
    + `${box(58, 326, 66, 124, 32, C.sageD)}${box(516, 326, 66, 124, 32, C.sageD)}` + heart(320, 122, 1.25, C.clay, "beat") + line("M262 132C250 108 262 84 284 82M378 132C390 108 378 84 356 82", C.white, 6)],
  // Three generations under one roof
  family: [C.blush, p("M320 76L574 268H536V488H104V268H66Z", C.cream) + line("M58 274L320 76L582 274", C.sage, 15) + floor("#ecc9b4") + box(286, 158, 68, 58, 12, C.leafbg) + line("M320 158V216M286 187H354", C.cream, 5)
    + g(178, 494, 0.92, standing({ skin: SKIN[2], hair: "bun", hc: C.grey, top: C.gold, legs: C.gold, hem: -26, wide: 56, shoe: C.clayD, arms: [[[-40, -262], [-56, -200], [-44, -146]]], over: p("M20-286C34-240-20-180-44-112L-54-40L-14-26C-10-120 44-190 46-262Z", C.white, 'opacity=".55"'), headUp: 6 }))
    + g(466, 494, 1, standing({ skin: SKIN[1], hair: "short", top: C.deep, legs: C.ink, long: true, shoe: C.clayD, arms: [[[40, -262], [56, -196], [46, -136]], [[-40, -262], [-66, -206], [-78, -152]]] }))
    + g(282, 494, 0.96, standing({ skin: SKIN[0], hair: "long", top: C.clay, legs: C.night, hem: -84, wide: 52, long: true, arms: [[[-40, -262], [-66, -226], [-84, -240]], [[40, -262], [58, -204], [70, -150]]] }))
    + g(376, 494, 0.56, standing({ skin: SKIN[0], hair: "pigtails", top: C.sage, legs: C.white, hem: -90, wide: 66, shoe: C.clay, arms: [[[-40, -262], [-66, -262], [-58, -274]], [[40, -262], [64, -262], [52, -274]]] }))],
  // Play is how children talk
  child: [C.mist, blob(C.leafbg) + floor("#c6d6cb") + `<g transform="translate(0 66)"><g class="float">${line("M322 84C330 116 312 136 322 168", C.white, 3)}${oval(322, 56, 25, 30, C.clay)}</g></g>`
    + g(162, 446, 1.02, `${line("M0 0L78 8L20 34", C.deep, 34)}${line("M-4 4L64 32L6 36", C.night, 30)}<g class="breathe">${line("M2-120L6-152", SKIN[0][1], 23)}${p("M-35 8C-42-30-40-84-30-108C-24-122-8-128 6-127C22-126 32-114 34-98C38-66 32-34 38 6C38 16-34 18-35 8Z", C.white)}${sideHead(11, -184, SKIN[0], "bun", C.ink, 6)}${arm([[4, -98], [44, -58], [92, -66]], C.white, SKIN[0][0], true)}</g>${box(88, -96, 34, 34, 6, C.gold, 'transform="rotate(8 105 -79)"')}`)
    + `${box(294, 446, 50, 46, 8, C.clay)}${box(347, 446, 50, 46, 8, C.sageD)}${box(318, 398, 50, 46, 8, C.gold)}${dot(343, 421, 11, C.white)}${p("M319 482L334 456L343 482Z", C.white, 'transform="translate(-12 0)"')}${box(360, 458, 24, 22, 4, C.white)}<g class="nudge">${box(320, 350, 48, 46, 8, C.plum)}${heart(344, 378, 0.52, C.white)}</g>`
    + g(486, 458, 0.86, `${line("M0 0L70 6L14 28", C.clay, 32)}${line("M0 6L58 30L4 32", C.clayD, 28)}<g class="breathe">${line("M2-88L5-116", SKIN[0][1], 21)}${p("M-32 10C-38-20-34-60-26-78C-20-90-6-94 6-93C20-92 28-82 30-70C34-44 30-20 36 8C34 16-32 18-32 10Z", C.gold)}${g(9, -150, 1.1, sideHead(0, 0, SKIN[0], "short", C.ink, 0))}${arm([[4, -70], [44, -64], [104, -96]], C.gold, SKIN[0][0])}</g>`, -1)],
  // Phone, music, and a head that will not go quiet
  teen: [C.cream, blob(C.blush) + floor() + p("M150 486C92 470 106 358 176 330C226 300 296 330 330 392C372 402 452 420 452 466C450 500 200 500 150 486Z", C.sageD) + p("M150 486C120 476 112 440 122 408C180 470 330 440 452 466C450 500 200 500 150 486Z", C.deep, 'opacity=".45"')
    + g(238, 418, 1.06, `${line("M4 0L98-62L142 44", C.ink, 33)}${p("M126 66V44H156C160 56 182 56 184 66Z", C.white)}<g class="breathe">${line("M2-120L8-152", SKIN[1][1], 23)}${p("M-37 8C-46-30-44-84-32-110C-24-124-8-129 6-128C24-126 34-114 36-98C40-66 34-34 40 6C38 18-36 20-37 8Z", C.clay)}${p("M-28-112C-34-136 20-140 26-116C10-104-14-102-28-112Z", C.clayD)}${sideHead(13, -184, SKIN[1], "short", C.ink, 10)}${`<g transform="translate(13 -184) rotate(10)">${line("M-10-6C-15-22-13-38-7-49", C.white, 6)}${box(-20, -8, 19, 28, 9, C.white)}</g>`}${arm([[4, -98], [28, -44], [86, -78]], C.clay, SKIN[1][0], true)}</g><g transform="translate(94 -96) rotate(22)">${box(-9, -24, 18, 40, 5, C.night)}${box(-6, -20, 4, 30, 2, C.gold)}</g>`)
    + `<g class="float">${p("M392 214C356 214 350 170 384 162C386 122 444 112 462 142C494 126 530 152 516 184C536 206 516 232 490 226C470 242 408 240 392 214Z", C.white)}${dot(366, 246, 11, C.white)}${dot(344, 264, 6, C.white)}${knot(424, 182, 1.05, C.deep, 4.6)}</g>`
    + g(524, 496, 1, `${box(-42, -112, 84, 112, 30, C.gold)}${box(-30, -56, 60, 44, 10, "#cf9c4e")}${line("M-16-112C-16-134 16-134 16-112", "#cf9c4e", 7)}${line("M-12-40H12", C.white, 4)}`)],
  // More than one road, and someone to help read the signs
  career: [C.mist, dot(486, 156, 50, C.gold, 'opacity=".55"') + p("M0 420C120 330 210 380 330 350C450 316 540 360 640 330V680H0Z", C.leafbg) + p("M250 680C270 570 420 520 396 456C380 418 330 412 344 372L364 370C362 404 446 414 470 462C500 530 470 580 480 680Z", C.white, 'opacity=".85"')
    + box(414, 132, 14, 352, 7, C.clayD) + `<g class="hang">${p("M312 156H508L540 184L508 212H312C304 212 300 208 300 200V168C300 160 304 156 312 156Z", C.clay)}</g>${p("M540 228H352L320 256L352 284H540C548 284 552 280 552 272V240C552 232 548 228 540 228Z", C.sageD)}${p("M330 300H496L528 328L496 356H330C322 356 318 352 318 344V312C318 304 322 300 330 300Z", C.deep)}`
    + `${p("M349 174C342 168 333 168 326 170V197C333 195 342 195 349 201C356 195 365 195 372 197V170C365 168 356 168 349 174Z", C.white)}${line("M349 176V198", C.clay, 2.5)}${line("M392 184H480", C.white, 5)}${dot(388, 256, 13, C.white)}${dot(384, 252, 3, C.clay)}${dot(393, 252, 3, C.gold)}${dot(386, 260, 3, C.deep)}${line("M422 256H516", C.white, 5)}${box(340, 318, 30, 21, 4, C.white)}${line("M349 317V312H361V317M392 328H470", C.white, 5)}`
    + g(186, 492, 1.02, `${box(-58, -272, 116, 128, 34, C.gold)}` + standing({ skin: SKIN[0], hair: "bob", top: C.white, legs: C.night, long: true, shoe: C.clay, tilt: 7, arms: [[[-40, -262], [-60, -204], [-34, -166]], [[40, -262], [72, -212], [122, -246]]], over: line("M-28-280V-190M28-280V-190", C.clayD, 9) }))],
  // Matching the block pattern
  iq: [C.cream, blob(C.blush) + floor() + `<g>${box(338, 106, 192, 192, 24, C.white)}${[[0, 0, C.clay], [1, 0, C.sage], [0, 1, C.sage]].map(([a, b, c]) => box(358 + a * 80, 126 + b * 80, 72, 72, 10, c === C.clay ? C.sand : C.leafbg) + p(`M${358 + a * 80} ${198 + b * 80}L${430 + a * 80} ${126 + b * 80}V${188 + b * 80}Q${430 + a * 80} ${198 + b * 80} ${420 + a * 80} ${198 + b * 80}Z`, c)).join("")}<rect x="438" y="206" width="72" height="72" rx="10" fill="none" stroke="${C.clay}" stroke-width="4" stroke-dasharray="9 9"/>${line("M464 232C464 220 486 220 484 234C483 243 474 243 474 252M474 263V264", C.clay, 5.5)}</g>`
    + g(182, 384, 1, `${line("M-52 34V112M52 34V112", C.night, 9)}${box(-64, 18, 128, 20, 10, C.sageD)}${line("M-60 20L-70-90", C.sageD, 13)}` + sitting({ skin: SKIN[2], hair: "pony", top: C.sage, legs: C.ink, shoe: C.clay, tilt: 8, long: true, arms: [[[4, -98], [44, -50], [120, -60]]] }))
    + table(414, 374, 312, 116) + `${box(388, 324, 40, 40, 6, C.sand)}${p("M388 364L428 324V358Q428 364 422 364Z", C.clay)}${box(432, 324, 40, 40, 6, C.leafbg)}${p("M432 364L472 324V358Q472 364 466 364Z", C.sageD)}<g class="nudge">${box(298, 292, 40, 40, 6, C.leafbg, 'transform="rotate(-10 318 312)"')}${p("M298 332L338 292V326Q338 332 332 332Z", C.sageD, 'transform="rotate(-10 318 312)"')}</g>`],
  // Many sides of one person
  personality: [C.blush, blob("#f1cfbc") + floor("#ecc9b4") + p("M352 482V424C318 392 296 340 304 274C314 184 388 122 474 130C552 138 596 204 590 270C588 296 612 322 616 336C618 346 600 350 596 354C600 372 594 396 584 404C566 414 540 408 528 410V482Z", C.cream)
    + `<g class="turn">${p("M448 268V180A88 88 0 0 1 536 268Z", C.clay)}${p("M448 268H536A88 88 0 0 1 448 356Z", C.gold)}${p("M448 268V356A88 88 0 0 1 360 268Z", C.sageD)}${p("M448 268H360A88 88 0 0 1 448 180Z", C.sage)}${dot(448, 268, 30, C.cream)}</g>` + heart(448, 274, 0.72, C.clay, "beat")
    + g(168, 378, 1, `${line("M-50 30L-60 118M60 30L70 118", C.night, 9)}${box(-66, 16, 148, 26, 13, C.sageD)}` + sitting({ skin: SKIN[1], hair: "long", top: C.deep, legs: C.ink, shoe: C.clay, tilt: 6, long: true, arms: [[[4, -98], [18, -40], [66, -48]]] }) + clip(82, -56, 18) + `<g class="write">${line("M66-46L80-78", C.gold, 6)}</g>`)],
  // Careful watching while a child sorts and explores
  neuro: [C.mist, blob(C.leafbg) + floor("#c6d6cb") + [[C.clay, 118], [C.gold, 96], [C.sageD, 74], [C.white, 52]].map(([c, r]) => line(`M${330 - r} 196A${r} ${r} 0 0 1 ${330 + r} 196`, c, 18)).join("")
    + chair(504, 380, 0.98, -1, C.clay, C.clayD) + g(500, 380, 0.98, sitting({ skin: SKIN[2], hair: "bob", top: C.white, legs: C.deep, long: true, tilt: 6, arms: [[[4, -98], [22, -42], [62, -50]]], back: [[2, -2], [56, 4], [42, 104]], front: [[2, -4], [62, 0], [62, 104]] }) + clip(74, -60, 14, 0.9), -1)
    + g(146, 420, 0.8, `${box(-46, 20, 92, 16, 8, C.gold)}${line("M-34 34V96M34 34V96", C.gold, 10)}` + `${line("M0 0L66 4L70 78", C.night, 32)}${p("M56 96V76H84C88 86 106 86 108 96Z", C.clay)}<g class="breathe">${line("M2-88L5-116", SKIN[1][1], 21)}${p("M-32 12C-38-20-34-60-26-78C-20-90-6-94 6-93C20-92 28-82 30-70C34-44 30-20 36 10C34 18-32 20-32 12Z", C.clay)}${g(9, -152, 1.16, sideHead(0, 0, SKIN[1], "short", C.ink, 8))}${arm([[4, -70], [48, -42], [112, -68]], C.clay, SKIN[1][0])}</g>`)
    + table(300, 392, 216, 102, C.gold, "#cf9c4e") + `<g class="nudge">${dot(238, 346, 17, C.plum)}</g>${box(276, 352, 32, 32, 5, C.sageD)}${p("M320 384L340 350L360 384Z", C.clay)}${dot(384, 368, 16, C.white)}`],
  // One steady walk at a time
  health: [C.cream, dot(464, 176, 62, C.gold, 'opacity=".5"') + p("M0 400C110 300 220 372 320 344C440 306 540 350 640 312V680H0Z", C.leafbg) + p("M0 470C160 430 300 470 420 452C520 438 590 452 640 446V680H0Z", C.sageL)
    + g(540, 462, 1.15, `${line("M0 0V-90", C.clayD, 11)}<g class="sway">${oval(0, -138, 46, 66, C.sageD)}${line("M0-80V-160M0-112L18-132M0-126L-16-146", C.deep, 4)}</g>`) + g(74, 470, 0.86, `${line("M0 0V-80", C.clayD, 11)}<g class="sway">${oval(0, -122, 38, 56, C.sage)}</g>`) + oval(310, 502, 190, 12, C.sageD, 'opacity=".3"')
    + g(300, 372, 1.06, `${line("M-4-6L-34 56L-78 104", C.white, 30)}<g transform="translate(-80 106) rotate(34)">${p("M-15 14V-8H13C16 2 36 2 38 14Z", C.clayD)}</g>${arm([[0, -98], [-44, -58], [-70, -22]], "#4d7067", SKIN[1][1], true)}${line("M4-6L46 50L54 104", C.white, 30)}<g transform="translate(56 104)">${p("M-15 18V-6H13C16 4 36 4 38 18Z", C.clayD)}</g><g class="breathe">${line("M2-120L8-152", SKIN[1][1], 23)}${p("M-35 6C-42-30-40-84-30-108C-24-122-8-128 6-127C22-126 32-114 34-98C38-66 34-34 44 46C30 58-36 56-46 40Z", C.deep)}${sideHead(13, -184, SKIN[1], "short", C.grey, 0)}${p("M34-172C46-176 50-166 40-164C32-162 26-166 34-172Z", C.grey)}${arm([[4, -98], [28, -50], [78, -66]], C.deep, SKIN[1][0], true)}</g>`)
    + bubble(92, 116, 154, 84, C.white, "M210 180L246 210L230 160Z", heart(134, 164, 0.86, C.clay, "beat") + line("M160 160H174L182 142L194 178L202 160H222", C.deep, 5, 'pathLength="1" class="draw"'))],
  // Before the baby and after
  pregnancy: [C.blush, blob("#f1cfbc") + floor("#ecc9b4") + `${line("M458 60V128M400 128H516", C.clayD, 6)}<g class="hang2">${line("M404 128V168M458 128V188M512 128V164", C.clayD, 3)}${heart(404, 184, 0.62, C.clay)}${dot(458, 202, 15, C.gold)}${dot(512, 178, 14, C.sageD)}</g>`
    + `${line("M362 344V494M556 344V494", C.white, 13)}${dot(362, 336, 11, C.gold)}${dot(556, 336, 11, C.gold)}${p("M366 398C420 376 500 376 552 398V430H366Z", C.sageL)}${g(414, 392, 0.62, dot(0, 0, 29, SKIN[0][0]) + p("M-29-4C-30-36 18-40 24-14C6-20-14-16-29-4Z", C.ink))}${box(362, 420, 194, 48, 8, C.white)}${line("M394 366V440M426 366V440M459 366V440M492 366V440M524 366V440", C.white, 7)}${line("M362 366H556", C.white, 9)}`
    + g(200, 494, 1.05, `${oval(-6, -5, 26, 9, C.clayD)}${oval(26, -5, 26, 9, C.clayD)}${arm([[-6, -258], [-38, -200], [-24, -146]], "#4d7067", SKIN[0][1], true)}<g class="breathe">${line("M2-280L6-312", SKIN[0][1], 23)}${p("M-32-266C-26-282-8-288 6-287C22-286 32-274 34-258C36-240 40-232 54-214C84-176 74-138 48-122C46-80 58-40 62-16C30-6-26-6-52-16C-42-80-44-120-38-160C-42-200-40-244-32-266Z", C.deep)}${sideHead(11, -344, SKIN[0], "long", C.ink, 12)}${arm([[4, -258], [10, -198], [58, -178]], C.deep, SKIN[0][0], true)}${heart(38, -148, 0.62, C.clay, "beat")}</g>`)],
  // Not sure yet: just start talking
  unsure: [C.cream, blob(C.blush) + floor() + pot(124, 494, 0.86, C.sageD, C.gold) + g(250, 494, 1.04, standing({ skin: SKIN[0], hair: "bob", top: C.sage, legs: C.night, hem: -110, wide: 50, shoe: C.clay, long: true, tilt: -6, arms: [[[-40, -262], [-58, -202], [-20, -170]], [[40, -262], [76, -240], [38, -316]]] }) + `<g transform="translate(38 -326) rotate(-14)">${box(-8, -24, 16, 44, 5, C.night)}</g>`)
    + bubble(362, 134, 190, 106, C.white, "M390 220L350 262L430 226Z", [0, 1, 2].map((i) => dot(414 + i * 43, 187, 11, [C.clay, C.gold, C.sageD][i], `class="type t${i}"`)).join("")) + bubble(420, 286, 120, 70, C.sageD, "M512 340L546 372L528 326Z", heart(480, 327, 0.8, C.white), "float late")],
};

// The clinic at dusk, for the closing banner until a photograph of it is uploaded. Wide: 1600 by 800, with the floor at 520.
const archD = (x, y, w, h) => `M${x} ${y + h}V${y + h * 0.35}C${x} ${y + h * 0.19} ${x + w * 0.16} ${y + h * 0.125} ${x + w / 2} ${y}C${x + w * 0.84} ${y + h * 0.125} ${x + w} ${y + h * 0.19} ${x + w} ${y + h * 0.35}V${y + h}Z`;
const books = (x, y, list) => { let at = x; return list.map(([w, h, c, r = 0]) => { const b = box(at, y - h, w, h, 3, c, r ? `transform="rotate(${r} ${at} ${y})"` : "") + (r ? "" : box(at + w * 0.25, y - h + 9, w * 0.5, 4, 1, C.cream, 'opacity=".6"')); at += w + (r ? 14 : 3); return b; }).join(""); };
const room = `<defs><linearGradient id="w" x1="0" x2="1"><stop stop-color="#d9b9a0"/><stop offset=".45" stop-color="#e9cdb3"/><stop offset=".72" stop-color="#f6ddbd"/><stop offset="1" stop-color="#dcb797"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#48657a"/><stop offset=".5" stop-color="#a99a9d"/><stop offset=".78" stop-color="#f0b98d"/></linearGradient><radialGradient id="l"><stop stop-color="#fff3d2" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe7b8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe7b8" stop-opacity="0"/></radialGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b98465"/><stop offset="1" stop-color="#a87357"/></linearGradient><clipPath id="a"><path d="${archD(640, 56, 320, 404)}"/></clipPath></defs>
${box(0, 0, 1600, 520, 0, "url(#w)")}${box(0, 508, 1600, 300, 0, "url(#f)")}${box(0, 498, 1600, 14, 0, "#f3dcc4")}
<path d="${archD(612, 24, 376, 450)}" fill="#f8e8d6"/><g clip-path="url(#a)">${box(640, 40, 320, 430, 0, "url(#s)")}${p("M868 148A26 26 0 1 1 842 180A22 22 0 0 0 868 148Z", "#fff3dd")}${[[700, 190], [752, 140], [800, 214], [706, 262], [906, 262]].map(([x, y]) => dot(x, y, 2, "#fff3dd")).join("")}${p("M620 366C680 322 730 326 780 346C840 310 910 318 980 352V480H620Z", "#7f9a9c")}${p("M620 400C700 366 760 384 820 378C880 362 930 372 980 386V480H620Z", "#577a72")}${p("M620 438C700 410 780 424 980 412V480H620Z", "#3b5f55")}</g>${box(592, 460, 416, 16, 4, "#fbf0e2")}${box(592, 476, 416, 6, 0, "#b98f72", 'opacity=".5"')}
<circle class="glow" cx="1140" cy="206" r="330" fill="url(#l)"/>
<g>${box(150, 116, 286, 392, 14, "#8d5f49")}${box(164, 130, 258, 364, 6, "#74493a")}${[218, 312, 406].map((y) => box(164, y, 258, 10, 0, "#a4735a")).join("")}${books(176, 218, [[20, 66, C.sage], [26, 74, C.clay], [18, 58, C.gold], [24, 70, C.cream], [20, 62, C.deep]])}${pot(372, 217, 0.42, C.sageL, C.cream)}${books(176, 312, [[24, 70, C.plum], [18, 60, C.cream], [28, 74, C.sageD]])}${heart(384, 296, 1.05, C.clay)}${books(270, 312, [[20, 68, C.gold], [22, 62, C.clay, -14]])}${books(176, 406, [[20, 62, C.gold], [22, 74, C.deep], [26, 66, C.clay], [18, 72, C.sageL], [24, 58, C.plum], [20, 70, C.cream], [22, 64, C.sageD, -12]])}${box(180, 434, 104, 60, 8, "#d3a883")}${box(302, 434, 104, 60, 8, "#d3a883")}${box(216, 460, 32, 6, 3, "#8d5f49")}${box(338, 460, 32, 6, 3, "#8d5f49")}</g>
${pot(516, 514, 1.5, C.sageD, "#f3dcc4")}
<g>${box(1262, 128, 176, 214, 8, "#8d5f49")}${box(1272, 138, 156, 194, 4, "#fbf0e2")}${knot(1326, 236, 1.18, C.sageD, 3.6).replace(' pathLength="1" class="draw"', "")}${box(1460, 176, 104, 132, 8, "#8d5f49")}${box(1469, 185, 86, 114, 4, "#fbf0e2")}${line("M1484 262C1500 236 1514 280 1540 240", C.clay, 4)}${dot(1528, 214, 9, C.gold)}</g>
${oval(810, 546, 420, 34, "#e4b797")}${oval(810, 546, 392, 28, "none", 'stroke="#fbf0e2" stroke-width="3" opacity=".7"')}
<g>${line("M1140 246V510", "#4b3a34", 7)}${oval(1140, 514, 40, 8, "#4b3a34")}${p("M1096 246L1116 164H1164L1184 246Z", "#fff0cc")}${p("M1096 246H1184L1181 236H1099Z", "#f3cf8f")}</g>
${chair(618, 420, 1, 1, C.sage, C.sageD)}${chair(1006, 420, 1, -1, C.gold, "#cf9c4e")}<g transform="translate(1078 306) scale(-1 1)">${p("M2 0C18-10 50-8 52 6L70 128C54 138 34 136 22 130Z", C.clay)}${line("M18 6L38 130M36 2L56 130", C.cream, 3.5)}${line("M24 132V144M34 136V148M44 136V148M54 134V146M64 130V142", C.clay, 3)}</g>
${line("M812 470V532M786 540C794 530 830 530 838 540", "#7b4a37", 8)}${oval(812, 466, 70, 11, "#a8644a")}${oval(812, 462, 70, 10, C.clay)}<g class="steam">${line("M790 426C784 416 796 410 790 398M802 428C797 420 807 414 802 405", C.cream, 3)}</g>${p("M776 438H810V450C810 462 776 462 776 450Z", C.cream)}${line("M810 442C820 440 820 452 809 451", C.cream, 3)}${box(826, 448, 48, 8, 2, C.deep)}${box(830, 440, 42, 8, 2, C.cream)}`;

const css = `
@media (prefers-reduced-motion: no-preference) {
.breathe{animation:a 5.5s ease-in-out infinite}.sway{animation:b 8s ease-in-out infinite;transform-origin:0 0}.float{animation:c 7s ease-in-out infinite}.late{animation-delay:-3s}
.beat{animation:d 3.2s ease-in-out infinite}.draw{stroke-dasharray:1;animation:e 9s ease-in-out infinite}.nudge{animation:c 4.5s ease-in-out infinite}.write{animation:f 2.6s ease-in-out infinite}
.turn{animation:h 60s linear infinite;transform-origin:448px 268px}.hang2{animation:i 7s ease-in-out infinite;transform-origin:458px 128px}.type{animation:j 2.4s ease-in-out infinite}.t1{animation-delay:.3s}.t2{animation-delay:.6s}.glow{animation:k 7s ease-in-out infinite}.steam{animation:m 5s ease-in-out infinite}
}
@keyframes k{50%{opacity:.82}}@keyframes m{0%,100%{opacity:0;transform:translateY(5px)}50%{opacity:.95;transform:translateY(-3px)}}@keyframes a{50%{transform:translateY(-2.5px)}}@keyframes b{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.8deg)}}@keyframes c{50%{transform:translateY(-7px)}}@keyframes d{50%{transform:scale(1.1)}}
@keyframes e{0%{stroke-dashoffset:1}35%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}@keyframes f{50%{transform:translate(7px,3px)}}@keyframes h{to{transform:rotate(360deg)}}@keyframes i{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes j{50%{transform:translateY(-6px)}}`.trim();

mkdirSync("public/images/scenes", { recursive: true });
for (const [name, [bg, inner]] of Object.entries(scenes)) writeFileSync(`public/images/scenes/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 38 640 640" width="640" height="640"><style>${css}</style><rect width="640" height="680" fill="${bg}"/>${inner}</svg>\n`.replace(/-?\d+\.\d{3,}/g, (n) => String(Math.round(Number(n) * 100) / 100)));
writeFileSync("public/images/scenes/room.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 800" width="1600" height="800"><style>${css}</style>${room}</svg>\n`);
