import Link from "next/link";

export const metadata = {
  title: "Open Game — Ping Pong Lounge",
  description: "Open Game bei der Ping Pong Lounge — einfach vorbeikommen und mitspielen. Für alle Levels.",
};

const levels = [
  { name: "Locker", color: "#3FA9FF", desc: "Für alle, keine Vorkenntnisse nötig" },
  { name: "Hobby", color: "#2FD08A", desc: "Regelmässige Spieler" },
  { name: "Fortgeschritten", color: "#FF9F2E", desc: "Erfahrene Spieler" },
  { name: "Competitive", color: "#FF00C8", desc: "Ambitionierte Wettkämpfer" },
];

export default function OpenGamePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto"
        style={{ borderBottom: "1px solid #26282E" }}
      >
        <p className="eyebrow mb-3">Community</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Open Game.
        </h1>
        <p className="text-cream-muted mt-4 max-w-lg" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          Einfach vorbeikommen und mitspielen. Keine fixe Gruppe nötig — triff andere Spieler auf deinem Level und spiel einfach los.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/kontakt" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 32px" }}>
            Auf Warteliste →
          </Link>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-3">Was ist Open Game?</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              className="font-display font-black text-cream uppercase mb-6"
              style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
            >
              Spielen ohne feste Gruppe
            </h2>
            <p className="text-cream-muted leading-relaxed mb-4" style={{ fontSize: "16px" }}>
              Beim Open Game meldest du dich für einen Session-Slot an. Wir matchen dich mit anderen Spielern auf deinem Level — du kommst, spielst und gehst. Kein Abo, keine feste Gruppe nötig.
            </p>
            <p className="text-grey leading-relaxed" style={{ fontSize: "15px" }}>
              Sessions werden von der Ping Pong Lounge organisiert: Datum, Zeit, Standort und maximale Teilnehmer stehen fest. Wenn ein Slot voll ist, kommst du auf die Warteliste.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { icon: "🏓", t: "Level-Filter", d: "Jeder Slot ist einem Level zugeordnet — du spielst gegen Gleichgesinnte." },
              { icon: "👥", t: "Community", d: "Triff neue Leute, bau dein Netzwerk aus, werde Teil der Ping Pong Community." },
              { icon: "📅", t: "Flexible Slots", d: "Verschiedene Zeitslots pro Woche — wähle was zu dir passt." },
              { icon: "💳", t: "Online bezahlen", d: "Anmeldung und Payment in einem — TWINT oder Karte." },
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-start gap-4 p-4"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <span style={{ fontSize: "20px", flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-cream uppercase mb-1" style={{ fontSize: "13px" }}>
                    {item.t}
                  </h3>
                  <p className="text-grey text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderTop: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Wähle dein Level</p>
          <h2
            className="font-display font-black text-cream uppercase mb-8"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            4 Levels
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map((l) => (
              <div
                key={l.name}
                className="p-6 text-center"
                style={{
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderTop: `2px solid ${l.color}`,
                  borderRadius: "8px",
                }}
              >
                <span
                  className="font-display font-bold"
                  style={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: l.color,
                  }}
                >
                  {l.name}
                </span>
                <p className="text-grey mt-2 text-sm">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon / waitlist */}
      <section className="py-20 px-4 sm:px-6 text-center">
        <div className="max-w-lg mx-auto">
          <p className="eyebrow mb-4 flex justify-center">Bald verfügbar</p>
          <h2
            className="font-display font-black text-cream uppercase mb-6"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Sei dabei.
          </h2>
          <p className="text-grey mb-8" style={{ fontSize: "15px", lineHeight: 1.6 }}>
            Open Game Sessions werden bald buchbar sein. Trag dich auf die Warteliste ein — wir benachrichtigen dich sobald die ersten Slots live gehen.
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
