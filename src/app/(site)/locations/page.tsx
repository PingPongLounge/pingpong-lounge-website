import Link from "next/link";
import { locations } from "@/data/locations";

export const metadata = {
  title: "Ping Pong Lounge Standorte — Zürich, Basel, Luzern, St. Gallen",
  description: "6 Standorte schweizweit: Zürich Oerlikon, Zürich Langstrasse, Glattbrugg (24/7), Basel, Luzern und St. Gallen. Öffnungszeiten, Tische, Buchung — alles auf einen Blick.",
  alternates: { canonical: "https://pingponglounge.ch/locations" },
};

export default function LocationsPage() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#080f12",
          backgroundImage: "url('/assets/locations-hero.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(31,209,196,0.5) 0%, rgba(122,60,255,0.2) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Schweizweit · 6 Standorte</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Unsere<br />Locations.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Von Zürich bis St. Gallen — überall das gleiche Premium-Erlebnis mit Ping Pong, Drinks &amp; Vibes.
          </p>
          <Link href="#locations" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
            Standort wählen
          </Link>
        </div>
      </section>

      {/* ══════════ LOCATIONS GRID ══════════ */}
      <section id="locations" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-2">Alle Standorte</p>
        <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Wähle deine Location
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                }}
                className="group-hover:border-white/15 group-hover:-translate-y-0.5"
              >
                {/* Photo 3:2 */}
                <div style={{ position: "relative", paddingBottom: "66.66%", background: "#101114" }}>
                  <div
                    style={{
                      position: "absolute", inset: 0,
                      backgroundImage: `url('${loc.photo}')`,
                      backgroundSize: "cover", backgroundPosition: "center",
                    }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(10,10,12,0.7) 100%)" }} />
                  {loc.tag && (
                    <div style={{ position: "absolute", top: "10px", left: "10px" }}>
                      <span
                        className="font-display font-bold"
                        style={{
                          fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.12em",
                          color: "#39FF14", background: "rgba(10,10,12,0.75)",
                          border: "1px solid rgba(57,255,20,0.5)", borderRadius: "4px", padding: "3px 8px",
                        }}
                      >
                        {loc.tag}
                      </span>
                    </div>
                  )}
                </div>
                {/* Body */}
                <div style={{ padding: "14px 16px 16px" }}>
                  <div className="font-display font-black text-cream uppercase" style={{ fontSize: "18px", letterSpacing: "-0.01em", marginBottom: "4px" }}>
                    {loc.name}
                  </div>
                  <div className="text-grey" style={{ fontSize: "12px", marginBottom: "12px" }}>{loc.address}</div>
                  <p className="text-grey" style={{ fontSize: "13px", lineHeight: 1.55, marginBottom: "14px" }}>{loc.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-cream-muted font-display font-bold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {loc.tables} Tische
                      {loc.beerPongTables ? ` · ${loc.beerPongTables} Beer Pong` : ""}
                    </span>
                    <span
                      className="font-display font-bold text-grey group-hover:text-cream transition-colors"
                      style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}
                    >
                      Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
