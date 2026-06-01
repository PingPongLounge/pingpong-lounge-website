import Link from "next/link";

export const metadata = {
  title: "Tischtennis Liga Zürich — 4 Levels, Rangliste & Community",
  description: "Spiele in der Ping Pong Lounge Liga in Zürich und der Schweiz. 4 Levels von Locker bis Competitive — wöchentliche Spieltage, Live-Rangliste, echte Community.",
  alternates: { canonical: "https://pingponglounge.ch/liga" },
};

const levels = [
  {
    name: "Locker",
    color: "#3FA9FF",
    desc: "Für alle die Spass am Spiel haben. Keine Vorkenntnisse nötig.",
    details: "Ideal für Einsteiger und alle die entspannt spielen wollen. Freundliche Atmosphäre, viel Spass.",
  },
  {
    name: "Hobby",
    color: "#2FD08A",
    desc: "Regelmässige Spieler mit Grundkenntnissen.",
    details: "Du spielst seit einer Weile und weisst wie es geht — jetzt gegen Gleichgesinnte antreten.",
  },
  {
    name: "Fortgeschritten",
    color: "#FF9F2E",
    desc: "Für erfahrene Spieler mit Technik und Taktik.",
    details: "Du trainierst regelmässig und willst echte Matches auf gutem Niveau.",
  },
  {
    name: "Competitive",
    color: "#FF00C8",
    desc: "Ernsthafter Wettkampf für ambitionierte Spieler.",
    details: "Nur für die Besten. Hohes Niveau, echte Rangliste, wöchentliche Spieltage.",
  },
];

const faqs = [
  { q: "Wann startet die nächste Saison?", a: "Saisonstarts werden auf unserer Website und Instagram angekündigt. Trage dich auf die Warteliste ein." },
  { q: "Wie lange dauert eine Saison?", a: "Eine Saison läuft in der Regel 8–10 Wochen mit wöchentlichen Spieltagen." },
  { q: "Was kostet die Teilnahme?", a: "Die Saison-Gebühr variiert je nach Level. Informationen folgen bei der offiziellen Anmeldung." },
  { q: "An welchen Standorten findet die Liga statt?", a: "Oerlikon und weitere Standorte — abhängig von der Saison. Angaben bei der Anmeldung." },
  { q: "Was wenn ich keinen Gegner habe?", a: "Die Liga-Verwaltung koordiniert alle Paarungen. Du bekommst deinen Spielplan automatisch zugeschickt." },
];

export default function LigaPage() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#100818",
          backgroundImage: "url('/assets/liga-hero.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(255,0,200,0.65) 0%, rgba(122,60,255,0.25) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Wöchentlich · 4 Levels</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Liga<br />&amp; Ranking.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Von Locker bis Competitive — wöchentliche Spieltage, Live-Rankings, echte Community.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#anmeldung" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Warteliste eintragen
            </Link>
            <Link href="#levels" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Levels ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ LEVELS ══════════ */}
      <section id="levels" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">Dein Level</p>
        <h2
          className="font-display font-black text-cream uppercase mb-10"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          Für jedes Niveau
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {levels.map((l) => (
            <div
              key={l.name}
              className="p-6 flex flex-col gap-3"
              style={{
                background: "#15161A",
                border: "1px solid #26282E",
                borderTop: `2px solid ${l.color}`,
                borderRadius: "8px",
              }}
            >
              <span
                className="font-display font-bold self-start"
                style={{
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: l.color,
                  border: `1px solid ${l.color}44`,
                  borderRadius: "4px",
                  padding: "2px 8px",
                  background: `${l.color}10`,
                }}
              >
                {l.name}
              </span>
              <h3
                className="font-display font-bold text-cream uppercase"
                style={{ fontSize: "15px" }}
              >
                {l.desc}
              </h3>
              <p className="text-grey text-sm leading-relaxed">{l.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Ablauf</p>
          <h2
            className="font-display font-black text-cream uppercase mb-10"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            So funktioniert die Liga
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Anmelden", d: "Level wählen, Saison-Gebühr bezahlen." },
              { n: "02", t: "Spielplan", d: "Du bekommst deinen Spielplan automatisch — wöchentliche Matches." },
              { n: "03", t: "Spielen", d: "Antritt zum Spieltag im gebuchten Standort." },
              { n: "04", t: "Rangliste", d: "Ergebnisse live in der Tabelle — am Ende die Besten aufs Podium." },
            ].map((s) => (
              <div
                key={s.n}
                className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <div
                  className="font-display font-black text-grey mb-4"
                  style={{ fontSize: "32px", letterSpacing: "-0.02em" }}
                >
                  {s.n}
                </div>
                <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "14px" }}>
                  {s.t}
                </h3>
                <p className="text-grey text-sm">{s.d}</p>
              </div>
            ))}
          </div>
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
        <div className="flex flex-col gap-3 max-w-2xl">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <h3 className="font-display font-bold text-cream mb-2" style={{ fontSize: "14px" }}>
                {f.q}
              </h3>
              <p className="text-grey text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section
        id="anmeldung"
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #0a0a1a, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,0,200,0.2), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Interesse?</p>
          <h2
            className="font-display font-black text-cream uppercase mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            Auf die<br />Warteliste.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Trag dich ein und wir informieren dich sobald die Anmeldung für die nächste Saison öffnet.
          </p>
          <Link
            href="/kontakt"
            className="btn btn-pink"
            style={{ fontSize: "15px", padding: "14px 36px" }}
          >
            Warteliste eintragen
          </Link>
        </div>
      </section>
    </>
  );
}
