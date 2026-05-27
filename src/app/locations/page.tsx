import Link from "next/link";
import { locations } from "@/data/locations";

export const metadata = {
  title: "Standorte — Ping Pong Lounge",
  description: "6 Ping Pong Lounge Standorte in der Schweiz: Zürich Oerlikon, Langstrasse, Glattbrugg 24/7, Basel, Luzern und St. Gallen.",
};

export default function LocationsPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-16 pb-10 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-3">Schweizweit</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          6 Standorte.
        </h1>
        <p className="text-cream-muted mt-4 max-w-md" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          Von Zürich bis St. Gallen — überall das gleiche Premium-Erlebnis.
        </p>
      </section>

      {/* Grid */}
      <section className="px-4 sm:px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="card group relative overflow-hidden flex flex-col"
              style={{ borderRadius: "8px" }}
            >
              {/* Photo */}
              <div
                className="relative h-48 bg-surface flex-shrink-0"
                style={{
                  backgroundImage: `url(${loc.photo})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(10,10,12,0.85))" }}
                />
                {loc.tag && (
                  <span
                    className="absolute top-3 left-3 font-display font-bold"
                    style={{
                      fontSize: "9px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#39FF14",
                      border: "1px solid rgba(57,255,20,0.4)",
                      borderRadius: "4px",
                      padding: "2px 8px",
                      background: "rgba(57,255,20,0.1)",
                    }}
                  >
                    {loc.tag}
                  </span>
                )}
                <div className="absolute bottom-3 left-4">
                  <p className="text-grey" style={{ fontSize: "11px" }}>{loc.city}</p>
                  <h2
                    className="font-display font-black text-cream uppercase group-hover:text-cream transition-colors"
                    style={{ fontSize: "20px", letterSpacing: "-0.01em" }}
                  >
                    {loc.name}
                  </h2>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col gap-4 flex-1">
                <p className="text-grey text-sm leading-relaxed">{loc.description}</p>

                <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: "1px solid #26282E" }}>
                  <div className="flex items-center gap-3">
                    <span className="text-cream-muted font-display font-bold" style={{ fontSize: "13px" }}>
                      {loc.tables} Tische
                    </span>
                    {loc.beerPongTables && (
                      <span className="text-grey" style={{ fontSize: "12px" }}>
                        + {loc.beerPongTables} Beer Pong
                      </span>
                    )}
                  </div>
                  <span
                    className="font-display font-bold text-cream-muted group-hover:text-cream flex items-center gap-1 transition-colors"
                    style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}
                  >
                    Details
                    <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
