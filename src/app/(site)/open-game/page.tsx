import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Game — Tischtennis spielen ohne Partner | Ping Pong Lounge",
  description:
    "Niemanden zum Spielen? Kein Problem. Bei Open Game wirst du mit anderen Spielern auf deinem Level gematcht — einfach anmelden, vorbeikommen, losspielen. 6 Standorte in der Schweiz.",
  keywords: [
    "Open Game Tischtennis Zürich",
    "Tischtennis spielen ohne Partner",
    "Ping Pong spielen alleine Zürich",
    "Tischtennis Mitspieler finden Schweiz",
    "Open Play Ping Pong Zürich",
    "Tischtennis Community Zürich",
  ],
  openGraph: {
    title: "Open Game — Einfach kommen, spielen, Leute treffen",
    description:
      "Kein Partner nötig. Wir matchen dich mit anderen Spielern auf deinem Level — in 6 Standorten in der Schweiz.",
    url: "https://pingponglounge.ch/open-game",
  },
  alternates: { canonical: "https://pingponglounge.ch/open-game" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Open Game — Ping Pong Lounge",
  description:
    "Organisierte Tischtennis-Sessions für Einzelspieler. Matching nach Level, 6 Standorte schweizweit.",
  url: "https://pingponglounge.ch/open-game",
  provider: { "@type": "Organization", name: "Ping Pong Lounge", url: "https://pingponglounge.ch" },
  offers: { "@type": "Offer", price: "18", priceCurrency: "CHF", description: "Open Game Session (2 Stunden)" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Muss ich Tischtennis-Vorkenntnisse haben?",
      acceptedAnswer: { "@type": "Answer", text: "Nein. Das «Locker»-Level ist für komplette Anfänger — wir erklären alles vor Ort." },
    },
    {
      "@type": "Question",
      name: "Wie unterscheidet sich Open Game von der Liga?",
      acceptedAnswer: { "@type": "Answer", text: "Open Game ist unverbindlich — einzelne Sessions, kein Abo, kein Saisonplan. Die Liga läuft über eine ganze Saison mit Tabelle und ELO-Wertung." },
    },
    {
      "@type": "Question",
      name: "Kann ich kurzfristig absagen?",
      acceptedAnswer: { "@type": "Answer", text: "Bis 24h vorher kostenlos. Danach fällt die Sessiongebühr an." },
    },
    {
      "@type": "Question",
      name: "Wie melde ich mich an?",
      acceptedAnswer: { "@type": "Answer", text: "Direkt auf dieser Seite — Slot wählen und online bezahlen via TWINT oder Kreditkarte. Bestätigung kommt per E-Mail." },
    },
  ],
};

const levels = [
  { name: "Locker", color: "#3FA9FF", desc: "Keine Vorkenntnisse nötig. Einfach Spass haben." },
  { name: "Hobby", color: "#2FD08A", desc: "Regelmässige Spieler. Grundtechniken vorhanden." },
  { name: "Fortgeschritten", color: "#FF9F2E", desc: "Erfahrene Spieler. Technik & Taktik vorhanden." },
  { name: "Competitive", color: "#FF00C8", desc: "Ambitionierte Wettkämpfer. ELO-Wertung zählt." },
];

const steps = [
  { n: "01", title: "Session wählen", desc: "Standort, Datum und Level auswählen — z.B. Hobby, Oerlikon, Freitag 19 Uhr." },
  { n: "02", title: "Anmelden & bezahlen", desc: "Platz sichern via TWINT oder Kreditkarte. Bestätigung per E-Mail." },
  { n: "03", title: "Einfach vorbeikommen", desc: "Wir stellen dich den anderen vor — der Rest läuft von selbst." },
];

const faqs = [
  { q: "Muss ich Tischtennis-Vorkenntnisse haben?", a: "Nein. Das «Locker»-Level ist für komplette Anfänger — wir erklären alles vor Ort." },
  { q: "Wie unterscheidet sich Open Game von der Liga?", a: "Open Game ist unverbindlich — einzelne Sessions, kein Abo. Die Liga läuft über eine ganze Saison mit Tabelle und ELO-Wertung." },
  { q: "Kann ich kurzfristig absagen?", a: "Bis 24h vorher kostenlos. Danach fällt die Sessiongebühr an, da der Platz reserviert war." },
  { q: "Was wenn alle Plätze voll sind?", a: "Du kommst auf die Warteliste und wirst automatisch benachrichtigt wenn ein Platz frei wird." },
];

// Planyo: Sobald du in Planyo die Open-Game-Resources angelegt hast (Sharing: always possible,
// Max-Capacity pro Session), kannst du den URL unten auf den spezifischen Resource-Filter anpassen:
// z.B. https://book.pingponglounge.ch?resource_label=open-game
const PLANYO_URL = "https://book.pingponglounge.ch";

export default function OpenGamePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ══════════ HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#080e10",
          backgroundImage: "url('/assets/open-game-hero.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(31,209,196,0.55) 0%, rgba(122,60,255,0.22) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Community · Alle Levels</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Niemanden<br />
            zum Spielen?<br />
            <span style={{ color: "#FF00C8" }}>Kein Problem.</span>
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Bei Open Game wirst du mit anderen Spielern auf deinem Level gematcht — einfach anmelden, vorbeikommen und losspielen. Kein Partner, kein Abo, kein Stress.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#buchen" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Jetzt anmelden
            </a>
            <a href="#wie-es-funktioniert" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Mehr erfahren
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section id="wie-es-funktioniert" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">So funktioniert&apos;s</p>
        <h2
          className="font-display font-black text-cream uppercase mb-10"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          In 3 Schritten spielen
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="p-6"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <div className="font-display font-black text-grey mb-4" style={{ fontSize: "32px", letterSpacing: "-0.02em", lineHeight: 1 }}>
                {s.n}
              </div>
              <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "14px" }}>{s.title}</h3>
              <p className="text-grey text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ LEVELS ══════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Wähle dein Level</p>
          <h2
            className="font-display font-black text-cream uppercase mb-8"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            4 Levels — jeder findet seine Gruppe
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map((l) => (
              <div
                key={l.name}
                className="p-6"
                style={{
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderTop: `2px solid ${l.color}`,
                  borderRadius: "8px",
                }}
              >
                <span
                  className="font-display font-bold block mb-2"
                  style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", color: l.color }}
                >
                  {l.name}
                </span>
                <p className="text-grey text-sm">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PLANYO BUCHUNG ══════════ */}
      <section id="buchen" className="py-16 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Buchung</p>
          <h2
            className="font-display font-black text-cream uppercase mb-4"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            Nächste Sessions buchen
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px" }}>
            Wähle Standort, Level und Slot — direkt online bezahlen via TWINT oder Kreditkarte.
          </p>
          <iframe
            src={PLANYO_URL}
            width="100%"
            height="700"
            frameBorder="0"
            scrolling="auto"
            title="Open Game Buchung — Ping Pong Lounge"
            loading="lazy"
            style={{ borderRadius: "8px", border: "1px solid #26282E", display: "block" }}
          />
        </div>
      </section>

      {/* ══════════ PREISE ══════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Preise</p>
          <h2
            className="font-display font-black text-cream uppercase mb-8"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            Transparent & fair
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            {[
              { label: "Open Game Session", note: "2 Stunden", price: "CHF 18", sub: "/ Person" },
              { label: "10er-Abo", note: "Stammgast-Rabatt", price: "CHF 150", sub: "/ 10 Sessions" },
              { label: "Erste Session", note: "mit Player App", price: "Gratis", sub: "✓", highlight: true },
            ].map((p) => (
              <div
                key={p.label}
                className="p-6"
                style={{
                  background: "#15161A",
                  border: p.highlight ? "1px solid rgba(255,0,200,0.3)" : "1px solid #26282E",
                  borderRadius: "8px",
                }}
              >
                <div
                  className="font-display font-black mb-1"
                  style={{ fontSize: "24px", letterSpacing: "-0.02em", color: p.highlight ? "#FF00C8" : "#F5F1E8" }}
                >
                  {p.price} <span className="text-grey font-normal" style={{ fontSize: "13px" }}>{p.sub}</span>
                </div>
                <div className="font-display font-bold text-cream-muted uppercase mb-1" style={{ fontSize: "13px" }}>{p.label}</div>
                <div className="text-grey" style={{ fontSize: "12px" }}>{p.note}</div>
              </div>
            ))}
          </div>
          <p className="text-grey mt-6" style={{ fontSize: "13px" }}>
            * Preise pro Person inkl. Tischnutzung. Getränke separat.{" "}
            <Link href="https://playerapp.ch" className="text-cream-muted hover:text-cream transition-colors">
              Erste Session gratis mit Player App →
            </Link>
          </p>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">FAQ</p>
        <h2
          className="font-display font-black text-cream uppercase mb-8"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          Häufige Fragen
        </h2>
        <div className="flex flex-col gap-0 max-w-2xl">
          {faqs.map((item) => (
            <div key={item.q} style={{ borderBottom: "1px solid #26282E", padding: "16px 0" }}>
              <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px" }}>
                {item.q}
              </h3>
              <p className="text-grey text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #080e12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(31,209,196,0.18), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Bereit?</p>
          <h2
            className="font-display font-black text-cream uppercase mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            Erstes Open Game<br />gratis.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Einfach in der Player App registrieren — erste Session ist auf uns.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#buchen" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 36px" }}>
              Jetzt anmelden
            </a>
            <Link href="https://playerapp.ch" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 36px" }}>
              Player App öffnen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
