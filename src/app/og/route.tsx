import { ImageResponse } from "next/og";

export function GET(req: Request) {
  const t = (new URL(req.url).searchParams.get("t") || "Licensed Psychologist in Meerut").replace(/ \| Surbhi Manocha.*$/, "").slice(0, 110);
  // Devanagari needs its own font file here, so Hindi titles fall back to English.
  const title = /[^\x00-\u024f\u2000-\u206f]/.test(t) ? "Psychologist in Meerut" : t;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(120deg, #e3ebe5, #f6f1ea 55%, #f8e8dc)", color: "#2d3633", padding: 72 }}>
      <div style={{ fontSize: title.length > 60 ? 64 : 80, lineHeight: 1.1, letterSpacing: -2, display: "flex", maxWidth: 1000 }}>{title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, borderTop: "2px solid #41625a", paddingTop: 28 }}><div>Surbhi Manocha</div><div style={{ color: "#5f6a66" }}>Psychologist, Meerut</div></div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } },
  );
}
