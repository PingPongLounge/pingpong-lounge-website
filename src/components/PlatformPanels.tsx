"use client";

import { useState } from "react";
import Link from "next/link";

const panels = [
  {
    num: "01",
    href: "/buchen",
    headlineDE: ["Tisch", "buchen"],
    headlineEN: ["Book a", "Table"],
    descDE: "Reservier deinen Tisch — solo, zu zweit oder für die ganze Crew. Online in Sekunden.",
    descEN: "Reserve your table — solo, as a pair, or for the whole crew. Online in seconds.",
    ctaDE: "Jetzt buchen",
    ctaEN: "Book now",
    bg: "radial-gradient(ellipse 140% 70% at 40% -10%, rgba(122,60,255,0.7) 0%, rgba(255,0,200,0.25) 40%, transparent 68%), #0A0A0C",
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
    headlineDE: ["Open", "Game"],
    headlineEN: ["Open", "Game"],
    descDE: "Komm spontan, triff neue Mitspieler und heb dein Spiel aufs nächste Level.",
    descEN: "Show up spontaneously, meet new players and level up your game.",
    ctaDE: "Mitspielen",
    ctaEN: "Join now",
    bg: "radial-gradient(ellipse 140% 70% at 40% -10%, rgba(31,209,196,0.6) 0%, rgba(122,60,255,0.2) 40%, transparent 68%), #0A0A0C",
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
    headlineDE: ["Liga &", "Ranking"],
    headlineEN: ["League &", "Ranking"],
    descDE: "Spiel in der Schweizer Ping Pong Lounge Liga. 4 Levels — Locker bis Comp.",
    descEN: "Compete in the Swiss Ping Pong Lounge League. 4 levels — Locker to Comp.",
    ctaDE: "Zur Liga",
    ctaEN: "See league",
    bg: "radial-gradient(ellipse 140% 70% at 40% -10%, rgba(255,0,200,0.6) 0%, rgba(122,60,255,0.25) 40%, transparent 68%), #0A0A0C",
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
    headlineDE: ["Team", "Events"],
    headlineEN: ["Team", "Events"],
    descDE: "Firmenfeiern, Geburtstage & Gruppen-Events. Ping Pong, Drinks & Food — wir planen alles.",
    descEN: "Corporate parties, birthdays & group events. Ping pong, drinks & food — we plan everything.",
    ctaDE: "Event anfragen",
    ctaEN: "Request event",
    bg: "radial-gradient(ellipse 140% 70% at 40% -10%, rgba(255,159,46,0.5) 0%, rgba(255,0,200,0.2) 40%, transparent 68%), #0A0A0C",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: "40px", height: "40px" }}>
        <rect x="3" y="7.5" width="18" height="12.5" rx="2" />
        <path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
        <path d="M3 12.5h18" />
      </svg>
    ),
  },
];

export default function PlatformPanels() {
  const [active, setActive] = useState(0);

  const shade = "linear-gradient(0deg, rgba(10,10,12,0.97) 0%, rgba(10,10,12,0.55) 55%, rgba(10,10,12,0.08) 100%)";

  return (
    <section style={{ borderBottom: "1px solid #26282E" }}>

      {/* ── MOBILE: stacked ── */}
      <div className="md:hidden flex flex-col">
        {panels.map((p, i) => (
          <div
            key={p.num}
            style={{
              position: "relative",
              minHeight: "70vh",
              display: "flex",
              alignItems: "flex-end",
              overflow: "hidden",
              background: p.bg,
              borderBottom: i < panels.length - 1 ? "1px solid #26282E" : "none",
            }}
          >
            <div style={{ position: "absolute", inset: 0, zIndex: 1, background: shade }} />
            <div style={{ position: "relative", zIndex: 2, padding: "0 24px 40px", width: "100%" }}>
              <div
                className="font-display"
                style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#FF00C8", opacity: 0.7, marginBottom: "16px" }}
              >
                {p.num}
              </div>
              <div className="text-cream-muted" style={{ marginBottom: "12px" }}>{p.svg}</div>
              <h2
                className="font-display font-black text-cream uppercase"
                style={{ fontSize: "clamp(44px, 10vw, 56px)", lineHeight: 0.9, letterSpacing: "-0.02em", marginBottom: "18px" }}
              >
                {p.headlineDE.map((line, idx) => (
                  <span key={idx} style={{ display: "block" }}>{line}</span>
                ))}
              </h2>
              <p className="text-cream-muted" style={{ fontSize: "14px", lineHeight: 1.65, maxWidth: "320px", marginBottom: "24px" }}>
                {p.descDE}
              </p>
              <Link href={p.href} className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
                {p.ctaDE}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ── DESKTOP: side-by-side expandable ── */}
      <div
        className="hidden md:flex"
        style={{ minHeight: "92vh" }}
      >
        {panels.map((p, i) => {
          const isActive = active === i;
          return (
            <div
              key={p.num}
              onClick={() => setActive(i)}
              style={{
                position: "relative",
                flex: isActive ? 3.2 : 1,
                display: "flex",
                alignItems: "flex-end",
                overflow: "hidden",
                background: p.bg,
                cursor: "pointer",
                transition: "flex 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                borderRight: i < panels.length - 1 ? "1px solid #26282E" : "none",
              }}
            >
              <div style={{ position: "absolute", inset: 0, zIndex: 1, background: shade }} />
              <div style={{ position: "relative", zIndex: 2, padding: "0 32px 48px", width: "100%", minWidth: 0 }}>
                <div
                  className="font-display"
                  style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#FF00C8", opacity: 0.7, marginBottom: "16px" }}
                >
                  {p.num}
                </div>
                <div className="text-cream-muted" style={{ marginBottom: "12px" }}>{p.svg}</div>
                <h2
                  className="font-display font-black text-cream uppercase"
                  style={{
                    fontSize: isActive ? "clamp(38px, 3.8vw, 56px)" : "clamp(28px, 2.4vw, 38px)",
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                    marginBottom: "20px",
                    transition: "font-size 0.4s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.headlineDE.map((line, idx) => (
                    <span key={idx} style={{ display: "block" }}>{line}</span>
                  ))}
                </h2>
                {/* Desc + CTA — fade in when active */}
                <div
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "none" : "translateY(10px)",
                    transition: "opacity 0.35s ease, transform 0.35s ease",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <p className="text-cream-muted" style={{ fontSize: "15px", lineHeight: 1.65, maxWidth: "380px", marginBottom: "24px" }}>
                    {p.descDE}
                  </p>
                  <Link
                    href={p.href}
                    className="btn btn-pink"
                    style={{ fontSize: "14px", padding: "12px 24px" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {p.ctaDE}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
