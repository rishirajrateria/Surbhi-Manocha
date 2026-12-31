"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const I = "individual-counselling", C = "child-counselling", T = "adolescent-counselling", R = "couple-counselling", N = "neurodevelopmental-assessment", H = "chronic-health-counselling";
/** Who it is about, then what is going on, then the service that fits best. */
const TALK: [string, [string, string][]][] = [
  ["myself", [["worry that won't settle", I], ["feeling low", I], ["work and burnout", I], ["grief or a big change", I], ["living with an illness", H], ["pregnancy or a new baby", "pregnancy-postpartum-counselling"], ["how my mind works", "personality-testing"]]],
  ["my child", [["anger and tantrums", C], ["fears and confidence", C], ["settling at school", C], ["attention or learning", N], ["speech and play", N], ["an IQ test", "iq-testing"]]],
  ["my teenager", [["exam pressure", T], ["low mood", T], ["body image", T], ["phone or substance use", T], ["choosing a career", "career-counselling"]]],
  ["my relationship", [["the same old argument", R], ["trust", R], ["getting married", R], ["tension at home", "family-counselling"]]],
  ["an older parent", [["loneliness", I], ["losing a partner", I], ["life after retirement", I], ["illness and mood", H]]],
];

/** Surbhi with someone across from her, by who the visitor came about. */
const PHOTO: Record<string, string> = { myself: "talk-one", "my child": "talk-family", "my teenager": "talk-family", "my relationship": "talk-couple", "an older parent": "talk-listening" };

function Pick({ label, value, options, on }: { label: string; value: string; options: string[]; on: (v: string) => void }) {
  return (
    <span className="pick" data-v={value}>
      <select aria-label={label} value={value} onChange={(e) => on(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </span>
  );
}

export function Sentence({ services }: { services: Record<string, string> }) {
  const [who, setWho] = useState(TALK[0][0]);
  const [what, setWhat] = useState(TALK[0][1][0][0]);
  const list = TALK.find(([w]) => w === who)![1];
  const slug = list.find(([w]) => w === what)![1];
  const photo = `/images/practice/${PHOTO[who]}.webp`;
  return (
    <div className="say">
      <div>
        <h2>
          I want to talk about <Pick label="Who it is about" value={who} options={TALK.map(([w]) => w)} on={(v) => { setWho(v); setWhat(TALK.find(([w]) => w === v)![1][0][0]); }} />{" "}
          and <Pick label="What is going on" value={what} options={list.map(([w]) => w)} on={setWhat} />
        </h2>
        <p className="soft">Change the underlined words. We will show you where to start.</p>
      </div>
      <div className="say-card" aria-live="polite">
        <div className="pic"><Image key={photo} src={photo} alt="Surbhi Manocha talking with a client at her clinic in Meerut" width={640} height={480} sizes="(max-width: 860px) 90vw, 460px" /></div>
        <div>
          <h3>{services[slug]}</h3>
          <div className="btns">
            <Link href={`/book?service=${slug}`} className="btn">Book a session</Link>
            <Link href={`/services/${slug}`} className="btn ghost">Read more<span className="sr"> about {services[slug]}</span></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
