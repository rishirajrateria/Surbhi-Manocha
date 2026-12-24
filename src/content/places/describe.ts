/** Search snippet from the page's own text: whole sentences up to about 158 characters. */
export function placeDescription(text: string) {
  let out = "";
  for (const s of text.split(/(?<=[.?!"])\s+/)) {
    if (out && (out + " " + s).length > 158) break;
    out = out ? `${out} ${s}` : s;
  }
  if (out.length <= 160 && (out.length >= 90 || out === text)) return out;
  return `${text.slice(0, 156).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…`;
}
