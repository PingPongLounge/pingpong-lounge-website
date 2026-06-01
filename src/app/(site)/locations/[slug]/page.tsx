import Link from "next/link";
import { notFound } from "next/navigation";
import { locations, getLocation } from "@/data/locations";
import LocationCalendar from "@/components/LocationCalendar";
import EversportsWidget from "@/components/EversportsWidget";
import LocationSpecials from "@/components/LocationSpecials";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

const cityNames: Record<string, string> = {
  oerlikon: "Zürich Oerlikon",
  langstrasse: "Zürich Langstrasse",
  glattbrugg: "Glattbrugg",
  basel: "Basel",
  luzern: "Luzern",
  "st-gallen": "St. Gallen",
};

export function generateMetadata({ params }: { params: { slug: string } }) {
  const loc = getLocation(params.slug);
  if (!loc) return {};
  const city = cityNames[loc.slug] ?? loc.name;
  const tag = loc.tag ? ` — ${loc.tag} geöffnet` : "";
  return {
    title: `Ping Pong Lounge ${city}${tag} — Tisch buchen & Events`,
    description: `${loc.description} Jetzt online buchen, TWINT & Kreditkarte.`,
    alternates: { canonical: `https://pingponglounge.ch/locations/${loc.slug}` },
  };
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const loc = getLocation(params.slug);
  if (!loc) notFound();

  const bookUrl =
    loc.bookingSystem === "eversports"
      ? (loc.eversports?.bookingUrl ?? "https://www.eversports.ch")
      : loc.planyo.table
        ? `https://www.planyo.com/booking.php?calendar=47844&resource_id=${loc.planyo.table}`
        : `https://www.planyo.com/booking.php?calendar=47844`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex flex-col justify-end overflow-hidden"
        style={{ minHeight: "52vh" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${loc.photo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(10,10,12,0.3) 0%, rgba(10,10,12,0.92) 100%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-12 pt-24 w-full">
          <Link
            href="/locations"
            className="text-grey hover:text-cream transition-colors mb-6 inline-flex items-center gap-2"
            style={{ fontSize: "13px" }}
          >
            ← Alle Standorte
          </Link>
          <p className="eyebrow mb-2">{loc.city}</p>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <h1
              className="font-display font-black text-cream uppercase"
              style={{ fontSize: "clamp(36px, 5vw, 60px)", letterSpacing: "-0.02em", lineHeight: 1 }}
            >
              {loc.name}
            </h1>
            {loc.tag && (
              <span
                className="font-display font-bold"
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "#39FF14",
                  border: "1px solid rgba(57,255,20,0.5)",
                  borderRadius: "4px",
                  padding: "4px 12px",
                  background: "rgba(57,255,20,0.08)",
                  alignSelf: "flex-start",
                  marginTop: "8px",
                }}
              >
                {loc.tag}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Details */}
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* Description */}
            <div>
              <p className="text-cream-muted leading-relaxed" style={{ fontSize: "16px" }}>
                {loc.description}
              </p>
            </div>

            {/* Specials */}
            {loc.specials.length > 0 && (
              <LocationSpecials specials={loc.specials} />
            )}

            {/* Features */}
            <div>
              <h2
                className="font-display font-bold text-cream uppercase mb-4"
                style={{ fontSize: "13px", letterSpacing: "0.1em" }}
              >
                Was dich erwartet
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {loc.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 p-3"
                    style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px" }}
                  >
                    <span style={{ color: "#F5F1E8", fontSize: "16px" }}>—</span>
                    <span className="text-cream-muted text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-pink"
                style={{ fontSize: "14px", padding: "14px 28px" }}
              >
                {loc.bookingSystem === "eversports" ? "Auf Eversports buchen →" : "Tisch buchen →"}
              </a>
              <Link
                href="/events"
                className="btn btn-cream"
                style={{ fontSize: "14px", padding: "14px 28px" }}
              >
                Teamevent anfragen
              </Link>
            </div>

            {/* Eversports Widget (nur für Eversports-Standorte) */}
            {loc.bookingSystem === "eversports" && (
              <div className="mt-4">
                <EversportsWidget
                  widgetUrl={loc.eversports?.widgetUrl}
                  widgetId={loc.eversports?.widgetId}
                  bookingUrl={loc.eversports?.bookingUrl}
                  locationName={loc.name}
                />
              </div>
            )}
          </div>

          {/* Right: Info box + Kalender */}
          <div className="flex flex-col gap-4">

            {/* Address */}
            <div
              className="p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <h3
                className="font-display font-bold text-grey uppercase mb-3"
                style={{ fontSize: "10px", letterSpacing: "0.14em" }}
              >
                Adresse
              </h3>
              <p className="text-cream-muted text-sm leading-relaxed mb-3">{loc.address}</p>
              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-display font-bold text-cream-muted hover:text-cream transition-colors"
                style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em" }}
              >
                Google Maps →
              </a>
            </div>

            {/* Hours */}
            <div
              className="p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <h3
                className="font-display font-bold text-grey uppercase mb-3"
                style={{ fontSize: "10px", letterSpacing: "0.14em" }}
              >
                Öffnungszeiten
              </h3>
              <div className="flex flex-col gap-2">
                {loc.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center">
                    <span className="text-grey text-sm">{h.day}</span>
                    <span className="text-cream-muted text-sm font-display font-bold">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tables */}
            <div
              className="p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <h3
                className="font-display font-bold text-grey uppercase mb-3"
                style={{ fontSize: "10px", letterSpacing: "0.14em" }}
              >
                Kapazität
              </h3>
              <div className="flex gap-4">
                <div>
                  <div
                    className="font-display font-black text-cream"
                    style={{ fontSize: "28px", letterSpacing: "-0.02em" }}
                  >
                    {loc.tables}
                  </div>
                  <div className="text-grey" style={{ fontSize: "11px" }}>Ping Pong Tische</div>
                </div>
                {loc.beerPongTables && (
                  <div>
                    <div
                      className="font-display font-black text-cream"
                      style={{ fontSize: "28px", letterSpacing: "-0.02em" }}
                    >
                      {loc.beerPongTables}
                    </div>
                    <div className="text-grey" style={{ fontSize: "11px" }}>Beer Pong Tische</div>
                  </div>
                )}
              </div>
            </div>

            {/* Planyo-Kalender (nur wenn Planyo als Buchungssystem) */}
            {loc.bookingSystem === "planyo" && (
              <LocationCalendar slug={loc.slug} />
            )}
          </div>
        </div>
      </section>

      {/* Other locations */}
      <section
        className="py-12 px-4 sm:px-6"
        style={{ borderTop: "1px solid #26282E", background: "rgba(21,22,26,0.5)" }}
      >
        <div className="max-w-7xl mx-auto">
          <h2
            className="font-display font-bold text-cream uppercase mb-6"
            style={{ fontSize: "13px", letterSpacing: "0.1em" }}
          >
            Weitere Standorte
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {locations
              .filter((l) => l.slug !== loc.slug)
              .map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="card group p-4 text-center"
                  style={{ borderRadius: "6px" }}
                >
                  <p
                    className="font-display font-bold text-cream uppercase group-hover:text-cream transition-colors"
                    style={{ fontSize: "13px" }}
                  >
                    {l.name}
                  </p>
                  <p className="text-grey mt-1" style={{ fontSize: "11px" }}>{l.tables} Tische</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
