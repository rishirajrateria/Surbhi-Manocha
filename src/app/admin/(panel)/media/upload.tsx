"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

/** Shrinks large phone photos in the browser, so uploads stay under the hosting limit. */
async function shrink(file: File): Promise<Blob> {
  if (file.size < 1_500_000) return file;
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("could not read"))), "image/jpeg", 0.88));
}

export function Upload() {
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [busy, setBusy] = useState(false);
  const [gallery, setGallery] = useState(false);
  const router = useRouter();
  return (
    <div className="stackf">
      <label className="check"><input type="checkbox" checked={gallery} onChange={(e) => setGallery(e.target.checked)} />Add these to the home page gallery</label>
      <div className="row">
        <input
          type="file" accept="image/*" multiple disabled={busy} aria-label="Choose photos"
          onChange={async (e) => {
            const input = e.target;
            const files = [...(input.files ?? [])];
            const bad: string[] = [];
            setBusy(true);
            for (const [i, file] of files.entries()) {
              setMsg({ ok: `Uploading ${i + 1} of ${files.length}` });
              try {
                const f = new FormData();
                f.set("file", await shrink(file), file.name);
                f.set("gallery", gallery ? "1" : "0");
                const r = await fetch("/api/admin/media", { method: "POST", body: f });
                if (!r.ok) throw new Error((await r.json().catch(() => null))?.error);
              } catch (x) {
                bad.push(`${file.name}: ${(x instanceof Error && x.message) || "not uploaded"}`);
              }
            }
            input.value = "";
            setBusy(false);
            setMsg(bad.length ? { error: bad.join(". ") } : { ok: `${files.length} photo${files.length === 1 ? "" : "s"} uploaded` });
            router.refresh();
          }}
        />
        <span role="status">{msg.error ? <span className="msg-err">{msg.error}</span> : <span className="msg-ok">{msg.ok}</span>}</span>
      </div>
    </div>
  );
}
