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
  { href: "/buchen", label: "Tisch buchen" },
  { href: "/events", label: "Teamevent buchen" },
];

const mobileNavLinks = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/liga", label: "Liga", icon: "🏆" },
  { href: "/events", label: "Events", icon: "🎉" },
  { href: "/locations", label: "Locations", icon: "📍" },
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
            <div className="font-display" style={{ lineHeight: 0.85 }}>
              <div
                className="font-black text-cream flex items-center gap-0.5"
                style={{ fontSize: "18px", letterSpacing: "-0.02em", textTransform: "uppercase" }}
              >
                PING
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    background: "#FF00C8",
                    borderRadius: "50%",
                    display: "inline-block",
                    margin: "0 2px",
                    boxShadow: "0 0 10px rgba(255,0,200,0.7)",
                    flexShrink: 0,
                  }}
                />
                PONG
              </div>
              <div
                className="text-grey font-light tracking-widest"
                style={{ fontSize: "8px", letterSpacing: "0.4em", marginTop: "2px" }}
              >
                LOUNGE
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center mx-auto">
            <div
              className="flex gap-1 items-center px-2 py-2 rounded-full"
              style={{ border: "1px solid rgba(255,0,200,0.35)" }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display font-semibold text-cream hover:text-pink transition-colors px-3 py-1.5 rounded-full hover:bg-pink/10"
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
                      className="font-display font-semibold text-cream hover:text-pink hover:bg-surface transition-colors"
                      style={{
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        padding: "12px 16px",
                        borderBottom: i < bookItems.length - 1 ? "1px solid #26282E" : "none",
                        display: "block",
                      }}
                    >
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
              <span style={{ fontSize: "18px", lineHeight: 1 }}>{link.icon}</span>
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
