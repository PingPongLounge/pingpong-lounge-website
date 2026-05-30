"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const bookItems = [
  {
    href: "/buchen",
    labelDE: "Tisch",
    labelEN: "Table",
    svg: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ width: "20px", height: "20px" }}><circle cx="10.5" cy="9" r="6.4"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z"/><circle cx="19.4" cy="4.9" r="2"/></svg>,
  },
  {
    href: "/events",
    labelDE: "Teamevent",
    labelEN: "Team Event",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>,
  },
  {
    href: "/buchen/open-game",
    labelDE: "Find a Match",
    labelEN: "Find a Match",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M16 14.6c2.2.4 4 2.3 4 4.9"/></svg>,
  },
];

const eventsItems = [
  {
    href: "/events",
    labelDE: "Team Events",
    labelEN: "Team Events",
    desc: "Firmenfeiern, Geburtstage, Corporate",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>,
  },
  {
    href: "/events/nights",
    labelDE: "Nights & Turniere",
    labelEN: "Nights & Cups",
    desc: "Singles Night, Cups, Fun-Events",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>,
  },
];

function DropdownMenu({ items, onClose, lang }: {
  items: typeof eventsItems,
  onClose: () => void,
  lang: "de" | "en",
}) {
  return (
    <div
      className="absolute top-full mt-2 flex flex-col overflow-hidden"
      style={{
        background: "#15161A",
        border: "1px solid #26282E",
        borderRadius: "12px",
        minWidth: "220px",
        zIndex: 100,
        boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
        left: "50%",
        transform: "translateX(-50%)",
      }}
    >
      {items.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="flex items-center gap-3 hover:bg-raised transition-colors"
          style={{
            padding: "12px 16px",
            borderBottom: i < items.length - 1 ? "1px solid #26282E" : "none",
            textDecoration: "none",
          }}
        >
          <span className="text-cream-muted flex-shrink-0" style={{ width: "22px", height: "22px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {item.svg}
          </span>
          <div>
            <div className="font-display font-bold text-cream uppercase" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>
              {lang === "de" ? item.labelDE : item.labelEN}
            </div>
            <div className="text-grey" style={{ fontSize: "11px", marginTop: "1px" }}>{item.desc}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Header() {
  const [bookOpen, setBookOpen]     = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [lang, setLang]             = useState<"de" | "en">("de");
  const bookRef   = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (bookRef.current   && !bookRef.current.contains(e.target as Node))   setBookOpen(false);
      if (eventsRef.current && !eventsRef.current.contains(e.target as Node)) setEventsOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinkStyle = {
    fontSize: "12px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
  };

  return (
    <>
      {/* ── TOP BAR ── */}
      <header
        className="sticky top-0 z-50"
        style={{ background: "rgba(10,10,12,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #26282E" }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 h-16"
          style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: "16px" }}
        >
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "30px", width: "auto", display: "block" }} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex justify-center">
            <div
              className="flex gap-1 items-center px-2 py-1.5 rounded-lg"
              style={{ border: "1px solid rgba(255,255,255,0.18)" }}
            >
              <Link href="/player" className="font-display font-semibold text-cream-muted hover:text-cream transition-colors px-3 py-1.5 rounded-md" style={navLinkStyle}>
                Player
              </Link>

              {/* Events dropdown nav item */}
              <div className="relative" ref={eventsRef}>
                <button
                  onClick={() => { setEventsOpen(!eventsOpen); setBookOpen(false); }}
                  className="font-display font-semibold text-cream-muted hover:text-cream transition-colors px-3 py-1.5 rounded-md flex items-center gap-1"
                  style={navLinkStyle}
                >
                  Events
                  <span style={{ fontSize: "9px", transition: "transform 0.2s", transform: eventsOpen ? "rotate(180deg)" : "none", display: "inline-block" }}>▾</span>
                </button>
                {eventsOpen && (
                  <DropdownMenu items={eventsItems} onClose={() => setEventsOpen(false)} lang={lang} />
                )}
              </div>

              <Link href="/locations" className="font-display font-semibold text-cream-muted hover:text-cream transition-colors px-3 py-1.5 rounded-md" style={navLinkStyle}>
                Locations
              </Link>
              <Link href="/shop" className="font-display font-semibold text-cream-muted hover:text-cream transition-colors px-3 py-1.5 rounded-md" style={navLinkStyle}>
                Shop
              </Link>
            </div>
          </nav>

          {/* Right group */}
          <div className="flex items-center justify-end gap-2">

            {/* DE/EN */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => setLang("de")}
                className="font-display font-bold transition-colors"
                style={{ fontSize: "11px", letterSpacing: "0.08em", color: lang === "de" ? "#FF00C8" : "#7E8088", padding: "4px 7px", borderRadius: "4px" }}
              >DE</button>
              <span style={{ color: "#34373F", fontSize: "11px" }}>|</span>
              <button
                onClick={() => setLang("en")}
                className="font-display font-bold transition-colors"
                style={{ fontSize: "11px", letterSpacing: "0.08em", color: lang === "en" ? "#FF00C8" : "#7E8088", padding: "4px 7px", borderRadius: "4px" }}
              >EN</button>
            </div>

            {/* Mobile: Buchen */}
            <Link
              href="/buchen"
              className="md:hidden font-display font-bold text-cream"
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", border: "1px solid rgba(255,255,255,0.28)", borderRadius: "6px", padding: "7px 14px" }}
            >
              {lang === "de" ? "Buchen" : "Book"}
            </Link>

            {/* Desktop: Buchen dropdown */}
            <div className="hidden md:block relative" ref={bookRef}>
              <button
                onClick={() => { setBookOpen(!bookOpen); setEventsOpen(false); }}
                className="btn flex items-center gap-2"
                style={{
                  fontSize: "13px",
                  padding: "9px 18px",
                  borderRadius: "8px",
                  background: "linear-gradient(#0A0A0C, #0A0A0C) padding-box, linear-gradient(135deg, #FF00C8, #7A3CFF) border-box",
                  border: "1.5px solid transparent",
                  color: "#F5F1E8",
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "15px", height: "15px", flexShrink: 0 }}>
                  <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
                </svg>
                {lang === "de" ? "Buchen" : "Book"}
                <span style={{ display: "inline-block", transition: "transform 0.2s", transform: bookOpen ? "rotate(180deg)" : "none", fontSize: "10px", lineHeight: 1 }}>▾</span>
              </button>

              {bookOpen && (
                <div
                  className="absolute right-0 mt-2 flex flex-col overflow-hidden"
                  style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px", minWidth: "200px", zIndex: 100, boxShadow: "0 12px 40px rgba(0,0,0,0.5)" }}
                >
                  {bookItems.map((item, i) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setBookOpen(false)}
                      className="flex items-center gap-3 text-cream hover:bg-raised transition-colors"
                      style={{ padding: "13px 18px", borderBottom: i < bookItems.length - 1 ? "1px solid #26282E" : "none", fontFamily: "var(--font-display)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "13px", textDecoration: "none" }}
                    >
                      <span className="text-cream-muted" style={{ width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {item.svg}
                      </span>
                      {lang === "de" ? item.labelDE : item.labelEN}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{ background: "rgba(16,17,20,0.98)", borderTop: "1px solid #26282E", backdropFilter: "blur(10px)" }}
      >
        <div className="grid grid-cols-4 h-16">
          {[
            { href: "/", label: "Home", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg> },
            { href: "/buchen", label: "Buchen", svg: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="10.5" cy="9" r="6.4"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z"/><circle cx="19.4" cy="4.9" r="2"/></svg> },
            { href: "/events", label: "Events", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg> },
            { href: "/player", label: "Player", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg> },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="flex flex-col items-center justify-center gap-1 text-grey hover:text-cream transition-colors">
              <span style={{ width: "21px", height: "21px", display: "block" }}>{link.svg}</span>
              <span className="font-display font-bold" style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{link.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="md:hidden h-16" />
    </>
  );
}
