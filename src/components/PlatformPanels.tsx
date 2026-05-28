"use client";

import Link from "next/link";

const panels = [
  {
    num: "01",
    href: "/buchen",
    headline: ["Tisch", "buchen"],
    desc: "Reservier deinen Tisch — solo, zu zweit oder für die ganze Crew. Online in Sekunden.",
    cta: "Jetzt buchen",
    bg: "radial-gradient(ellipse 150% 80% at 50% -5%, rgba(122,60,255,0.75) 0%, rgba(255,0,200,0.25) 42%, transparent 70%), #0A0A0C",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ width: "40px", height: "40px" }}>
        <circle cx="10.5" cy="9" r="6.4" />
        <path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z" />
        <circle cx="19.4" cy="4.9" r="2" />
      </svg>
    ),
  },
  {
    num: "02",
    href: "/buchen/open-game",
    headline: ["Open", "Game"],
    desc: "Komm spontan, triff neue Mitspieler und heb dein Spiel aufs nächste Level.",
    cta: "Mitspielen",
    bg: "radial-gradient(ellipse 150% 80% at 50% -5%, rgba(31,209,196,0.65) 0%, rgba(122,60,255,0.2) 42%, transparent 70%), #0A0A0C",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: "40px", height: "40px" }}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.2" />
        <path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
        <path d="M16 14.6c2.2.4 4 2.3 4 4.9" />
      </svg>
    ),
  },
  {
    num: "03",
    href: "/liga",
    headline: ["Liga &", "Ranking"],
    desc: "Spiel in der Schweizer Ping Pong Lounge Liga. 4 Levels — Locker bis Comp.",
    cta: "Zur Liga",
    bg: "radial-gradient(ellipse 150% 80% at 50% -5%, rgba(255,0,200,0.65) 0%, rgba(122,60,255,0.25) 42%, transparent 70%), #0A0A0C",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: "40px", height: "40px" }}>
        <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
        <path d="M7 6H4v1a3 3 0 0 0 3 3" />
        <path d="M17 6h3v1a3 3 0 0 1-3 3" />
        <path d="M9.5 20h5" />
        <path d="M12 14v4" />
      </svg>
    ),
  },
  {
    num: "04",
    href: "/events",
    headline: ["Team", "Events"],
    desc: "Firmenfeiern, Geburtstage & Gruppen-Events — Ping Pong, Drinks & Food. Wir planen alles.",
    cta: "Event anfragen",
    bg: "radial-gradient(ellipse 150% 80% at 50% -5%, rgba(255,159,46,0.55) 0%, rgba(255,0,200,0.2) 42%, transparent 70%), #0A0A0C",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: "40px", height: "40px" }}>
        <rect x="3" y="7.5" width="18" height="12.5" rx="2" />
        <path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
        <path d="M3 12.5h18" />
      </svg>
    ),
  },
];

const shade =
  "linear-gradient(0deg, rgba(10,10,12,0.97) 0%, rgba(10,10,12,0.6) 52%, rgba(10,10,12,0.1) 100%)";

function Panel({ p, last }: { p: (typeof panels)[number]; last: boolean }) {
  return (
    <div
      style={{
        position: "relative",
        flex: "1 1 0",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        background: p.bg,
      }}
    >
      {/* Shade */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: shade }} />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "0 28px 44px",
          width: "100%",
        }}
      >
        {/* Number */}
        <div
          className="font-display"
          style={{
            fontSize: "11px",
            letterSpacing: "0.3em",
            color: "#FF00C8",
            opacity: 0.75,
            marginBottom: "18px",
          }}
        >
          {p.num}
        </div>

        {/* Icon */}
        <div className="text-cream-muted" style={{ marginBottom: "14px" }}>
          {p.svg}
        </div>

        {/* Headline */}
        <h2
          className="font-display font-black text-cream uppercase"
          style={{
            fontSize: "clamp(34px, 3vw, 48px)",
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
            marginBottom: "16px",
          }}
        >
          {p.headline.map((line, idx) => (
            <span key={idx} style={{ display: "block" }}>
              {line}
            </span>
          ))}
        </h2>

        {/* Description */}
        <p
          className="text-cream-muted"
          style={{ fontSize: "13px", lineHeight: 1.65, marginBottom: "22px" }}
        >
          {p.desc}
        </p>

        {/* CTA */}
        <Link
          href={p.href}
          className="btn btn-pink"
          style={{ fontSize: "13px", padding: "11px 22px" }}
        >
          {p.cta}
        </Link>
      </div>
    </div>
  );
}

export default function PlatformPanels() {
  return (
    <section style={{ borderBottom: "1px solid #26282E" }}>

      {/* ── MOBILE: stacked, each 80vh ── */}
      <div className="md:hidden flex flex-col">
        {panels.map((p, i) => (
          <div
            key={p.num}
            style={{
              minHeight: "80vh",
              borderBottom: i < panels.length - 1 ? "1px solid #26282E" : "none",
            }}
          >
            <Panel p={p} last={i === panels.length - 1} />
          </div>
        ))}
      </div>

      {/* ── DESKTOP: 4 equal columns, 88vh ── */}
      <div
        className="hidden md:flex"
        style={{ minHeight: "88vh" }}
      >
        {panels.map((p, i) => (
          <div
            key={p.num}
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              borderRight: i < panels.length - 1 ? "1px solid #26282E" : "none",
            }}
          >
            <Panel p={p} last={i === panels.length - 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
