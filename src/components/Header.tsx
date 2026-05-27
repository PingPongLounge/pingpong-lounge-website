"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/buchen", label: "Buchen" },
  { href: "/liga", label: "Liga" },
  { href: "/events", label: "Events" },
  { href: "/locations", label: "Locations" },
];

const bookItems = [
  { href: "/buchen", label: "Tisch buchen", icon: "🏓" },
  { href: "/buchen/open-game", label: "Open Game buchen", icon: "🎮" },
  { href: "/events", label: "Teamevent buchen", icon: "🎉" },
];

const mobileNavLinks = [
  {
    href: "/", label: "Home",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12L12 4l9 8"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-4h4v4h4a1 1 0 0 0 1-1v-9"/></svg>,
  },
  {
    href: "/liga", label: "Liga",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>,
  },
  {
    href: "/events", label: "Events",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>,
  },
  {
    href: "/locations", label: "Locations",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>,
  },
];

export default function Header() {
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      {/* ── TOP BAR ── */}
      <header
        className="sticky top-0 z-50"
        style={{
          background: "rgba(10, 10, 12, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #26282E",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 mr-auto sm:mr-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "30px", width: "auto", display: "block" }} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center mx-auto">
            <div
              className="flex gap-1 items-center px-2 py-2 rounded-full"
              style={{ border: "1px solid rgba(255,255,255,0.18)" }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display font-semibold text-cream-muted hover:text-cream transition-colors px-3 py-1.5 rounded-full"
                  style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Desktop: Language + Buchen Dropdown */}
          <div className="hidden md:flex items-center gap-3 ml-auto">
            {/* Language */}
            <div className="flex items-center gap-1">
              <button
                className="font-display font-bold text-pink"
                style={{ fontSize: "11px", letterSpacing: "0.08em" }}
              >
                DE
              </button>
              <span className="text-grey" style={{ fontSize: "11px" }}>|</span>
              <button
                className="font-display font-bold text-grey hover:text-cream-muted transition-colors"
                style={{ fontSize: "11px", letterSpacing: "0.08em" }}
              >
                EN
              </button>
            </div>

            {/* Buchen Dropdown */}
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="btn btn-pink btn-sm flex items-center gap-1.5"
              >
                Buchen
                <span
                  style={{
                    display: "inline-block",
                    transition: "transform 0.2s",
                    transform: dropOpen ? "rotate(180deg)" : "none",
                    fontSize: "10px",
                    lineHeight: 1,
                  }}
                >
                  ▾
                </span>
              </button>

              {dropOpen && (
                <div
                  className="absolute right-0 mt-2 flex flex-col overflow-hidden"
                  style={{
                    background: "#15161A",
                    border: "1px solid #26282E",
                    borderRadius: "8px",
                    minWidth: "170px",
                    zIndex: 100,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                  }}
                >
                  {bookItems.map((item, i) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropOpen(false)}
                      className="font-display font-semibold text-cream hover:text-cream hover:bg-raised transition-colors flex items-center gap-2"
                      style={{
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        padding: "11px 16px",
                        borderBottom: i < bookItems.length - 1 ? "1px solid #26282E" : "none",
                      }}
                    >
                      <span style={{ fontSize: "16px", width: "22px", textAlign: "center", flexShrink: 0 }}>{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile: Book Button in Top Bar */}
          <Link
            href="/buchen"
            className="md:hidden font-display font-bold text-cream"
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "6px",
              padding: "7px 14px",
            }}
          >
            Book
          </Link>
        </div>
      </header>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{
          background: "rgba(10,10,12,0.97)",
          borderTop: "1px solid #26282E",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="grid grid-cols-4 h-16">
          {mobileNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col items-center justify-center gap-1 text-grey hover:text-cream transition-colors"
            >
              <span style={{ width: "21px", height: "21px", display: "block" }}>{link.svg}</span>
              <span
                className="font-display font-bold"
                style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.08em" }}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Spacer so content isn't hidden behind bottom nav on mobile */}
      <div className="md:hidden h-16" />
    </>
  );
}
