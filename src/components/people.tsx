"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SESSION = "Surbhi Manocha in conversation at her clinic in Meerut";
const INTERN = "Surbhi Manocha with psychology interns at her clinic in Meerut";
/** Conversations and internship days alternate, and similar frames stay far apart. */
const PEOPLE: [string, string][] = [
  ["img-3478", SESSION], ["img-3639", INTERN], ["img-6316", SESSION], ["img-3861", INTERN], ["img-3461", SESSION], ["img-7543", "Psychology interns with their certificates in the children's room"], ["img-3554", SESSION],
  ["img-3428", INTERN], ["img-2391", INTERN], ["rah-1299", SESSION], ["img-3574", INTERN], ["img-3070", INTERN], ["img-3445", SESSION], ["img-3669", INTERN], ["img-3472", INTERN], ["img-3469", SESSION],
  ["img-3863", INTERN], ["img-4224", INTERN], ["img-6365", SESSION], ["img-3517", INTERN], ["img-2393", INTERN], ["img-3647", SESSION], ["img-3425", INTERN], ["img-3859", INTERN], ["img-3460", SESSION], ["img-2405", INTERN], ["img-3470", SESSION],
];

/** A slim strip of real photographs that drifts from right to left on every page. */
export function People() {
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
      {PEOPLE.map(([f, alt]) => <li key={f}><Image src={`/images/practice/people/${f}.webp`} alt={copy ? "" : alt} width={540} height={405} unoptimized loading={near ? "eager" : "lazy"} /></li>)}
    </ul>
  );
  return <section ref={ref} className="people" aria-label="Photographs from the practice"><div className="people-track">{list()}{list(true)}</div></section>;
}
