import Link from "next/link";
import { locations } from "@/data/locations";

export const metadata = {
  title: "Ping Pong Tisch buchen — Online in Zürich, Basel, Luzern & St. Gallen",
  description: "Ping Pong Tisch online buchen — 6 Standorte in der Schweiz. Ab CHF 15/30 Min. Sofortige Bestätigung, TWINT & Kreditkarte. Jetzt verfügbaren Slot buchen.",
  alternates: { canonical: "https://pingponglounge.ch/buchen" },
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
      {/* ══════════ HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#0a0812",
          backgroundImage: "url('/assets/buchen-hero.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.65) 0%, rgba(255,0,200,0.25) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Online · Sofort verfügbar</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Tisch<br />buchen.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            6 Standorte, Online-Buchung, sofortige Bestätigung per E-Mail — in unter einer Minute.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.planyo.com/booking.php?calendar=47844"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pink"
              style={{ fontSize: "14px", padding: "12px 24px" }}
            >
              Jetzt buchen
            </a>
            <Link href="/events" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Teamevent anfragen
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">So funktioniert&apos;s</p>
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

      {/* ══════════ PRICING ══════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}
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

      {/* ══════════ LOCATIONS ══════════ */}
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
              href={loc.planyo.table
                ? `https://www.planyo.com/booking.php?calendar=47844&resource_id=${loc.planyo.table}`
                : "https://www.planyo.com/booking.php?calendar=47844"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 flex flex-col gap-2"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px", textDecoration: "none", transition: "border-color 0.2s" }}
            >
              {loc.tag && (
                <span
                  style={{
                    fontSize: "8px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em",
                    color: "#39FF14", border: "1px solid rgba(57,255,20,0.4)", borderRadius: "3px",
                    padding: "1px 6px", alignSelf: "flex-start",
                  }}
                >
                  {loc.tag}
                </span>
              )}
              <div>
                <p className="font-display font-bold text-cream uppercase group-hover:text-cream transition-colors" style={{ fontSize: "13px" }}>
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
