import Link from "next/link";
import { locations } from "@/data/locations";
import PlatformPanels from "@/components/PlatformPanels";
import NewsletterSection from "@/components/NewsletterSection";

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
        {/* Fallback-Bild wenn kein Video vorhanden */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/assets/hero-poster.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.45,
          }}
        />

        {/* Video background — überschreibt Fallback wenn hero.mp4 in /public */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ opacity: 0.55 }}
          poster="/assets/hero-poster.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlay (also serves as fallback when no video) */}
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
          <p className="eyebrow mb-3">Zürich · Basel · Luzern · St. Gallen</p>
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
          <p className="text-cream-muted max-w-md" style={{ fontSize: "16px", lineHeight: 1.6 }}>
            Drink · Eat · Play · Liga · Community
          </p>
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
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <style>{`@keyframes bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,7px)}}`}</style>
      </section>

      {/* ═══════════════════ PLATFORM PANELS ═══════════════════ */}
      <PlatformPanels />

      {/* ═══════════════════ EVENTS — Drink. Eat. Play. ═══════════════════ */}
      <section
        style={{
          position: "relative",
          minHeight: "90vh",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          borderBottom: "1px solid #26282E",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            background: "#16121a",
            backgroundImage: "url('/assets/events-feature.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Left-side gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background: `
              radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.45) 0%, rgba(255,0,200,0.18) 38%, transparent 68%),
              linear-gradient(90deg, rgba(10,10,12,0.98) 0%, rgba(10,10,12,0.82) 45%, rgba(10,10,12,0.35) 100%)
            `,
          }}
        />

        {/* Content */}
        <div
          className="relative w-full max-w-7xl mx-auto"
          style={{ zIndex: 2 }}
        >
          <div
            className="px-6 pb-12 pt-16 sm:px-16 sm:pb-16 lg:px-20 lg:pb-20"
            style={{ maxWidth: "640px" }}
          >
            <p className="eyebrow mb-3">Für Gruppen &amp; Firmen</p>
            <h2
              className="font-display font-black text-cream uppercase"
              style={{
                fontSize: "clamp(42px, 6vw, 68px)",
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                marginBottom: "24px",
              }}
            >
              Drink.<br />Eat.<br />Play.
            </h2>

            {/* Drink / Eat / Play icons */}
            <div className="flex gap-3 mb-5" style={{ maxWidth: "260px" }}>
              {[
                {
                  label: "Drink",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 5h14l-7 7.5z" /><path d="M12 12.5V19" /><path d="M8.5 19h7" />
                    </svg>
                  ),
                },
                {
                  label: "Eat",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3v6a2 2 0 0 0 4 0V3" /><path d="M8 9v12" /><path d="M17 3c-1.3 0-2.2 1.7-2.2 4.2S15.7 11 17 11v10" />
                    </svg>
                  ),
                },
                {
                  label: "Play",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
                      <circle cx="10.5" cy="9" r="6.4" /><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z" /><circle cx="19.4" cy="4.9" r="2" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex-1 text-center"
                  style={{
                    background: "rgba(21,22,26,0.65)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "10px 4px",
                  }}
                >
                  <span className="text-cream-muted block mx-auto mb-1" style={{ width: "22px", height: "22px" }}>
                    {item.svg}
                  </span>
                  <span className="text-grey font-display font-bold" style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-cream-muted mb-4" style={{ fontSize: "15px", lineHeight: 1.65, maxWidth: "420px" }}>
              Team-Events, Firmenfeiern &amp; Geburtstage mit Ping Pong, Drinks &amp; Food — wir planen alles.
            </p>
            <div className="font-display font-black text-cream mb-6" style={{ fontSize: "26px", letterSpacing: "-0.02em" }}>
              ab CHF 38 <span className="text-cream-muted font-normal" style={{ fontSize: "14px" }}>/ Person</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/events" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
                Event anfragen
              </Link>
              <Link
                href="/events"
                className="font-display font-bold text-grey hover:text-cream transition-colors self-center"
                style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}
              >
                Packages ansehen →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ LOCATIONS ═══════════════════ */}
      <section className="py-14 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        {/* Header */}
        <div className="max-w-7xl mx-auto flex items-end justify-between mb-8">
          <div>
            <p className="eyebrow mb-2">6 Standorte</p>
            <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
              Unsere Locations
            </h2>
          </div>
          <Link
            href="/locations"
            className="font-display font-bold text-grey hover:text-cream transition-colors"
            style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.04em" }}
          >
            Alle →
          </Link>
        </div>

        {/* Cards — responsive grid, fills full section width */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group"
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderRadius: "8px",
                  overflow: "hidden",
                  transition: "border-color 0.2s, transform 0.2s",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
                className="group-hover:border-white/15 group-hover:-translate-y-0.5"
              >
                {/* Photo 3:2 */}
                <div style={{ position: "relative", paddingBottom: "66.66%", background: "#101114" }}>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: `url('${loc.photo}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  {/* Gradient overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, transparent 40%, rgba(10,10,12,0.7) 100%)",
                    }}
                  />
                  {/* Tag badge on photo */}
                  {loc.tag && (
                    <div style={{ position: "absolute", top: "10px", left: "10px" }}>
                      <span
                        className="font-display font-bold"
                        style={{
                          fontSize: "9px",
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                          color: "#39FF14",
                          background: "rgba(10,10,12,0.75)",
                          border: "1px solid rgba(57,255,20,0.5)",
                          borderRadius: "4px",
                          padding: "3px 8px",
                          backdropFilter: "blur(4px)",
                        }}
                      >
                        {loc.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div style={{ padding: "14px 16px 16px" }}>
                  <div
                    className="font-display font-black text-cream uppercase"
                    style={{ fontSize: "18px", letterSpacing: "-0.01em", marginBottom: "4px" }}
                  >
                    {loc.name}
                  </div>
                  <div className="text-grey" style={{ fontSize: "12px", marginBottom: "12px" }}>
                    {loc.address}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cream-muted font-display font-bold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {loc.tables} Tische
                    </span>
                    <span
                      className="font-display font-bold text-grey group-hover:text-cream transition-colors"
                      style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}
                    >
                      Mehr →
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

      {/* ═══════════════════ NEWSLETTER ═══════════════════ */}
      <NewsletterSection />

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #1a0a12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,0,200,0.2), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Ping Pong Lounge</p>
          <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}>
            Ready to play?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://www.planyo.com/booking.php?calendar=47844"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pink"
              style={{ fontSize: "15px", padding: "14px 32px" }}
            >
              Jetzt buchen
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
