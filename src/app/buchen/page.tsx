import Link from "next/link";
import { locations } from "@/data/locations";

export const metadata = {
  title: "Tisch buchen — Ping Pong Lounge",
  description: "Ping Pong Tisch buchen in Zürich, Basel, Luzern und St. Gallen. Jetzt online reservieren.",
};

const pricing = [
  { label: "30 Minuten", price: "CHF 15", note: "Pro Tisch" },
  { label: "1 Stunde", price: "CHF 25", note: "Pro Tisch" },
  { label: "Happy Hour", price: "CHF 15", note: "17–18 Uhr, 1h" },
  { label: "Ganzer Abend", price: "CHF 150", note: "Ab Öffnung bis Schluss" },
];

const steps = [
  { n: "01", title: "Standort wählen", desc: "6 Locations schweizweit — wähle deinen nächsten Standort." },
  { n: "02", title: "Datum & Zeit", desc: "Wähle Tag, Startzeit und wie lange du spielen möchtest." },
  { n: "03", title: "Online bezahlen", desc: "Sicher per TWINT oder Kreditkarte." },
  { n: "04", title: "Spielen", desc: "Buchungsbestätigung per E-Mail — einfach vorbeikommen." },
];

export default function BuchenPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto"
        style={{ borderBottom: "1px solid #26282E" }}
      >
        <p className="eyebrow mb-3">Jetzt reservieren</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Tisch buchen.
        </h1>
        <p className="text-cream-muted mt-4 max-w-lg" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          Multi-Tisch-Buchung, 6 Standorte, Online-Payment. Buchungsbestätigung direkt per E-Mail.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a
            href="https://book.pingponglounge.ch"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-pink"
            style={{ fontSize: "15px", padding: "14px 32px" }}
          >
            Jetzt buchen →
          </a>
          <Link href="/events" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 32px" }}>
            Teamevent buchen
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-3">So funktioniert's</p>
        <h2
          className="font-display font-black text-cream uppercase mb-10"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          In 4 Schritten spielen
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="p-6"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <div
                className="font-display font-black text-grey mb-4"
                style={{ fontSize: "32px", letterSpacing: "-0.02em", lineHeight: 1 }}
              >
                {s.n}
              </div>
              <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "14px" }}>
                {s.title}
              </h3>
              <p className="text-grey text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderTop: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Transparent</p>
          <h2
            className="font-display font-black text-cream uppercase mb-10"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            Preise
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {pricing.map((p) => (
              <div
                key={p.label}
                className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <div
                  className="font-display font-black text-cream mb-1"
                  style={{ fontSize: "24px", letterSpacing: "-0.02em" }}
                >
                  {p.price}
                </div>
                <div className="font-display font-bold text-cream-muted uppercase mb-1" style={{ fontSize: "13px" }}>
                  {p.label}
                </div>
                <div className="text-grey" style={{ fontSize: "12px" }}>{p.note}</div>
              </div>
            ))}
          </div>
          <p className="text-grey mt-6" style={{ fontSize: "13px" }}>
            * Preise pro Tisch. Mehrfach-Tischbuchungen möglich. Beer Pong auf Anfrage.
          </p>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-3">Wähle deinen Standort</p>
        <h2
          className="font-display font-black text-cream uppercase mb-8"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          6 Standorte
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {locations.map((loc) => (
            <a
              key={loc.slug}
              href={`https://book.pingponglounge.ch?location=${loc.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card group p-4 flex flex-col gap-2"
              style={{ borderRadius: "6px" }}
            >
              {loc.tag && (
                <span
                  style={{
                    fontSize: "8px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#39FF14",
                    border: "1px solid rgba(57,255,20,0.4)",
                    borderRadius: "3px",
                    padding: "1px 6px",
                    alignSelf: "flex-start",
                  }}
                >
                  {loc.tag}
                </span>
              )}
              <div>
                <p
                  className="font-display font-bold text-cream uppercase group-hover:text-cream transition-colors"
                  style={{ fontSize: "13px" }}
                >
                  {loc.name}
                </p>
                <p className="text-grey" style={{ fontSize: "11px" }}>{loc.city}</p>
              </div>
              <p className="text-grey mt-auto" style={{ fontSize: "11px" }}>{loc.tables} Tische</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
