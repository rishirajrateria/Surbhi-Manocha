"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SESSION = "Surbhi Manocha in conversation at her clinic in Meerut";
/** Similar frames stay far apart. */
const PEOPLE: [string, string][] = [
  ["img-3478", SESSION], ["img-6316", SESSION], ["img-3461", SESSION], ["img-3554", SESSION], ["img-3470", SESSION], ["rah-1299", SESSION], ["img-3445", SESSION], ["img-3469", SESSION], ["img-3460", SESSION], ["img-6365", SESSION], ["img-3647", SESSION],
];

const INTERN = "Psychology interns with Surbhi Manocha at the Meerut clinic";
const INTERNS: [string, string][] = ["3639", "3861", "7543", "3428", "3669", "2391", "3574", "3070", "3859", "4224", "2393", "3517", "3863", "3425", "2405", "3472"].map((n) => [`img-${n}`, n === "7543" ? "Psychology interns with their certificates in the children's room" : INTERN]);

/** A slim strip of real photographs that drifts from right to left on every page. Internship pages show the interns instead. */
export function People({ interns = false }: { interns?: boolean }) {
  const photos = interns ? INTERNS : PEOPLE;
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  // Photos clipped by the strip would otherwise load only as they slide in, and pop.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "500px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const list = (copy = false) => (
    <ul aria-hidden={copy || undefined}>
      {photos.map(([f, alt]) => <li key={f}><Image src={`/images/practice/${interns ? "interns" : "people"}/${f}.webp`} alt={copy ? "" : alt} width={540} height={405} sizes="(max-width: 860px) 190px, 270px" loading={near ? "eager" : "lazy"} /></li>)}
    </ul>
  );
  return <section ref={ref} className="people" aria-label={interns ? "Photographs of interns" : "Photographs from the practice"}><div className="people-track" style={{ animationDuration: `${photos.length * 5.8}s` }}>{list()}{list(true)}</div></section>;
}
