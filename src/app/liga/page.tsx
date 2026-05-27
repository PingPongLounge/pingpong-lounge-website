import Link from "next/link";

export const metadata = {
  title: "Liga — Ping Pong Lounge",
  description: "Spiele in der Ping Pong Lounge Liga. 4 Levels von Locker bis Competitive. Wöchentliche Spieltage, Live-Rankings.",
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
      {/* Hero */}
      <section
        className="pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto"
        style={{ borderBottom: "1px solid #26282E" }}
      >
        <p className="eyebrow mb-3">Wöchentlich</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Liga spielen.
        </h1>
        <p className="text-cream-muted mt-4 max-w-lg" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          4 Levels — von Locker bis Competitive. Wöchentliche Spieltage, Live-Rankings, echte Community.
        </p>
        <div className="flex gap-2 flex-wrap mt-6">
          {levels.map((l) => (
            <span
              key={l.name}
              className="font-display font-bold"
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: l.color,
                border: `1px solid ${l.color}55`,
                borderRadius: "4px",
                padding: "3px 10px",
                background: `${l.color}12`,
              }}
            >
              {l.name}
            </span>
          ))}
        </div>
      </section>

      {/* Levels */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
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

      {/* How it works */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderTop: "1px solid #26282E" }}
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

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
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

      {/* CTA */}
      <section
        className="py-20 px-4 sm:px-6 text-center"
        style={{ borderTop: "1px solid #26282E" }}
      >
        <div className="max-w-lg mx-auto">
          <p className="eyebrow mb-4 flex justify-center">Interesse?</p>
          <h2
            className="font-display font-black text-cream uppercase mb-6"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Auf die Warteliste.
          </h2>
          <p className="text-grey mb-8" style={{ fontSize: "15px" }}>
            Trag dich ein und wir informieren dich sobald die Anmeldung für die nächste Saison öffnet.
          </p>
          <Link
            href="/kontakt"
            className="btn btn-pink"
            style={{ fontSize: "15px", padding: "16px 36px" }}
          >
            Warteliste eintragen
          </Link>
        </div>
      </section>
    </>
  );
}
