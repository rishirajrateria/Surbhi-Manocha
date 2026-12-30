/** One thread: a tangle that loosens, then runs calm. */
const POINTS = Array.from({ length: 330 }, (_, i) => {
  const t = i / 329;
  const loose = Math.max(0, 1 - t / 0.8);
  const turn = 2 * Math.PI * 12.5 * t ** 0.72;
  const r = 92 * loose ** 1.15 * (0.62 + 0.38 * Math.sin(turn * 0.37 + 1));
  const x = 130 + 1070 * t ** 1.75 + r * 1.25 * Math.cos(turn);
  const y = 125 + r * Math.sin(turn * 1.09 + 0.6) + 16 * Math.sin(t * 9) * (1 - t);
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
});
const D = POINTS.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [px, py] = POINTS[i - 1];
  return `${d}Q${px} ${py} ${Math.round((px + x) * 5) / 10} ${Math.round((py + y) * 5) / 10}`;
}, "");

export const Thread = () => <svg className="thread" viewBox="0 0 1200 250" aria-hidden="true"><path d={D} pathLength={1} /><circle cx="1200" cy={POINTS[329][1]} r="9" /></svg>;
