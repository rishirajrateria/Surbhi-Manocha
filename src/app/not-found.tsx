import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingBlock: 120 }}>
      <h1>This page is not here.</h1>
      <p className="lede" style={{ margin: "20px 0 32px" }}>It may have moved. These should help.</p>
      <div className="btns"><Link href="/" className="btn">Home</Link><Link href="/services" className="btn ghost">Services</Link><Link href="/contact" className="btn ghost">Contact</Link></div>
    </main>
  );
}
