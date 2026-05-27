import Link from "next/link";
import { locations } from "@/data/locations";

const stats = [
  { n: "6", label: "Standorte" },
  { n: "36", label: "Tische" },
  { n: "4", label: "Liga-Level" },
  { n: "24/7", label: "in Glattbrugg", turq: true },
];

export default function Home() {
  return (
    <>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section
        className="relative flex flex-col justify-end overflow-hidden"
        style={{ minHeight: "86vh" }}
      >
        {/* Background gradient (video placeholder) */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `
              radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.75) 0%, rgba(255,0,200,0.32) 38%, transparent 68%),
              linear-gradient(180deg, rgba(10,10,12,0.05) 0%, rgba(10,10,12,0.55) 50%, rgba(10,10,12,0.97) 100%),
              radial-gradient(circle at 78% 22%, rgba(122,60,255,0.18), transparent 50%),
              radial-gradient(circle at 10% 95%, rgba(31,209,196,0.09), transparent 45%),
              #0A0A0C
            `,
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 px-4 sm:px-6 pb-28 sm:pb-24 pt-16 max-w-7xl mx-auto w-full">
          <p className="eyebrow mb-3">Sportsbar · Nightlife</p>
          <h1
            className="font-display font-black uppercase leading-none mb-4"
            style={{ fontSize: "clamp(46px, 8vw, 84px)", letterSpacing: "-0.02em" }}
          >
            <span className="text-cream">Ping Pong</span>
            <br />
            <span
              style={{
                WebkitTextFillColor: "transparent",
                WebkitTextStroke: "1.5px #FF00C8",
                filter: "drop-shadow(0 0 3px rgba(255,0,200,0.25))",
              }}
            >
              Drinks &amp; Food
            </span>
            <br />
            <span className="text-cream">Community</span>
          </h1>
          <p className="text-cream-muted mb-6 max-w-md" style={{ fontSize: "16px", lineHeight: 1.6 }}>
            Spontan spielen, Tisch buchen, Liga &amp; Events.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://book.pingponglounge.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pink"
              style={{ fontSize: "15px", padding: "14px 28px" }}
            >
              Tisch buchen
            </a>
            <Link href="/events" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 28px" }}>
              Teamevent anfragen
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          className="absolute left-1/2 bottom-5 z-10 flex flex-col items-center gap-1 text-cream-muted"
          style={{
            transform: "translateX(-50%)",
            animation: "bob 1.8s ease-in-out infinite",
            fontFamily: "var(--font-display)",
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            fontSize: "9.5px",
          }}
        >
          <span>Entdecken</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </div>

        <style>{`@keyframes bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,7px)}}`}</style>
      </section>

      {/* ═══════════════════ ICON QUAD — Was suchst du? ═══════════════════ */}
      <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Plattform</p>
        <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Was suchst du?
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              href: "/buchen",
              title: "Tisch buchen",
              desc: "Single & Multi-Table",
              svg: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="10.5" cy="9" r="6.4"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z"/><circle cx="19.4" cy="4.9" r="2"/></svg>,
            },
            {
              href: "/buchen/open-game",
              title: "Open Game",
              desc: "Spontan mitspielen",
              svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M16 14.6c2.2.4 4 2.3 4 4.9"/></svg>,
            },
            {
              href: "/liga",
              title: "Liga",
              desc: "Spiel um Ranking",
              svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>,
            },
            {
              href: "/events",
              title: "Team Events",
              desc: "Firmen & Gruppen",
              svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>,
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center text-center p-5 cursor-pointer transition-all"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <span
                className="text-cream group-hover:text-cream transition-colors mb-3"
                style={{ width: "28px", height: "28px", display: "block" }}
              >
                {item.svg}
              </span>
              <div className="font-display font-bold text-cream uppercase" style={{ fontSize: "14px" }}>
                {item.title}
              </div>
              <div className="text-grey mt-1" style={{ fontSize: "12px" }}>{item.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════ EVENTS — Drink. Eat. Play. ═══════════════════ */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Für Gruppen &amp; Firmen</p>
        <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Drink. Eat. Play.
        </h2>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Photo */}
          <div
            className="w-full lg:w-1/2 rounded-xl flex-shrink-0"
            style={{
              height: "220px",
              background: "#16121a",
              backgroundImage: "url('/assets/events-feature.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(circle at 65% 35%, rgba(122,60,255,0.18), transparent 62%)" }}
            />
          </div>

          {/* Text */}
          <div>
            {/* Drink / Eat / Play icons */}
            <div className="flex gap-3 mb-4">
              {[
                { label: "Drink", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5h14l-7 7.5z"/><path d="M12 12.5V19"/><path d="M8.5 19h7"/></svg> },
                { label: "Eat", svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v6a2 2 0 0 0 4 0V3"/><path d="M8 9v12"/><path d="M17 3c-1.3 0-2.2 1.7-2.2 4.2S15.7 11 17 11v10"/></svg> },
                { label: "Play", svg: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="10.5" cy="9" r="6.4"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z"/><circle cx="19.4" cy="4.9" r="2"/></svg> },
              ].map((i) => (
                <div key={i.label} className="flex-1 p-3 text-center" style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "10px" }}>
                  <span className="text-cream-muted block mx-auto mb-1" style={{ width: "22px", height: "22px" }}>{i.svg}</span>
                  <span className="text-grey" style={{ fontSize: "11px" }}>{i.label}</span>
                </div>
              ))}
            </div>
            <p className="text-cream-muted mb-4" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Team-Events, Firmenfeiern &amp; Geburtstage mit Ping Pong, Drinks &amp; Food — wir planen alles.
            </p>
            <div className="font-display font-black text-cream mb-4" style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>
              ab CHF 38 <span className="text-cream-muted font-normal" style={{ fontSize: "13px" }}>/ Person</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/events" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
                Event anfragen
              </Link>
              <Link href="/events" className="font-display font-bold text-grey hover:text-cream transition-colors self-center" style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Packages ansehen →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ LOCATIONS ═══════════════════ */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="eyebrow mb-2">6 Standorte</p>
            <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
              Unsere Locations
            </h2>
          </div>
          <Link href="/locations" className="font-display font-bold text-grey hover:text-cream transition-colors" style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Alle →
          </Link>
        </div>

        {/* Horizontal scroll on mobile, wrap on desktop */}
        <div className="flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible" style={{ scrollSnapType: "x mandatory" }}>
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="flex-shrink-0 group"
              style={{ width: "220px", scrollSnapAlign: "start" }}
            >
              <div
                className="transition-all"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", overflow: "hidden" }}
              >
                {/* Photo */}
                <div
                  style={{
                    height: "120px",
                    background: "#16121a",
                    backgroundImage: `url('/assets/loc-${loc.slug}.jpg')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 70% 30%, rgba(122,60,255,0.16), transparent 62%)" }} />
                </div>
                <div className="p-3 text-center">
                  <div className="font-display font-black text-cream uppercase" style={{ fontSize: "16px" }}>{loc.name}</div>
                  <div className="text-cream-muted mt-1 mb-3" style={{ fontSize: "12px" }}>{loc.city} · {loc.tables} Tische</div>
                  <div className="flex justify-center items-center gap-3">
                    {loc.tag && (
                      <span
                        className="font-display font-bold"
                        style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#39FF14", border: "1px solid rgba(57,255,20,0.5)", borderRadius: "999px", padding: "2px 8px" }}
                      >
                        {loc.tag}
                      </span>
                    )}
                    <span
                      className="font-display font-bold text-cream-muted"
                      style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.05em", border: "1px solid #34373F", borderRadius: "999px", padding: "2px 9px" }}
                    >
                      {loc.city}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════ STATS ═══════════════════ */}
      <section className="py-12 px-4 sm:px-6" style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div
                className="font-display font-black"
                style={{ fontSize: "clamp(28px, 4vw, 36px)", letterSpacing: "-0.02em", color: s.turq ? "#1FD1C4" : "#F5F1E8" }}
              >
                {s.n}
              </div>
              <div className="text-grey" style={{ fontSize: "12px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #1a0a12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,0,200,0.2), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}>
            Ready to play?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://book.pingponglounge.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pink"
              style={{ fontSize: "15px", padding: "14px 32px" }}
            >
              Tisch buchen
            </a>
            <Link href="/events" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 32px" }}>
              Event anfragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
