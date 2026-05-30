import Link from "next/link";

export const metadata = {
  title: "Find a Match — Ping Pong Lounge",
  description: "Find a Match bei der Ping Pong Lounge — einfach vorbeikommen und mitspielen. Für alle Levels.",
};

const levels = [
  { name: "Locker", color: "#3FA9FF", desc: "Für alle, keine Vorkenntnisse nötig" },
  { name: "Hobby", color: "#2FD08A", desc: "Regelmässige Spieler" },
  { name: "Fortgeschritten", color: "#FF9F2E", desc: "Erfahrene Spieler" },
  { name: "Competitive", color: "#FF00C8", desc: "Ambitionierte Wettkämpfer" },
];

export default function FindAMatchPage() {
  return (
    <>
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
            Open<br />Game.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Einfach vorbeikommen, neue Spieler treffen und mitspielen — kein Team nötig, kein Abo, einfach Ping Pong.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#anmeldung" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Auf Warteliste
            </Link>
            <Link href="#was-ist-open-game" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Mehr erfahren
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ WHAT IS IT ══════════ */}
      <section id="was-ist-open-game" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">Was ist Find a Match?</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              className="font-display font-black text-cream uppercase mb-6"
              style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
            >
              Spielen ohne feste Gruppe
            </h2>
            <p className="text-cream-muted leading-relaxed mb-4" style={{ fontSize: "16px" }}>
              Beim Find a Match meldest du dich für einen Session-Slot an. Wir matchen dich mit anderen Spielern auf deinem Level — du kommst, spielst und gehst. Kein Abo, keine feste Gruppe nötig.
            </p>
            <p className="text-grey leading-relaxed" style={{ fontSize: "15px" }}>
              Sessions werden von der Ping Pong Lounge organisiert: Datum, Zeit, Standort und maximale Teilnehmer stehen fest. Wenn ein Slot voll ist, kommst du auf die Warteliste.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              {
                svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M16 14.6c2.2.4 4 2.3 4 4.9"/></svg>,
                t: "Level-Filter",
                d: "Jeder Slot ist einem Level zugeordnet — du spielst gegen Gleichgesinnte.",
              },
              {
                svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
                t: "Community",
                d: "Triff neue Leute, bau dein Netzwerk aus, werde Teil der Ping Pong Community.",
              },
              {
                svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
                t: "Flexible Slots",
                d: "Verschiedene Zeitslots pro Woche — wähle was zu dir passt.",
              },
              {
                svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: "20px", height: "20px" }}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
                t: "Online bezahlen",
                d: "Anmeldung und Payment in einem — TWINT oder Karte.",
              },
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-start gap-4 p-4"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <span className="text-cream-muted flex-shrink-0" style={{ marginTop: "2px" }}>{item.svg}</span>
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
                  style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", color: l.color }}
                >
                  {l.name}
                </span>
                <p className="text-grey mt-2 text-sm">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section
        id="anmeldung"
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #080e12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(31,209,196,0.18), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Bald verfügbar</p>
          <h2
            className="font-display font-black text-cream uppercase mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            Sei dabei.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Find a Match Sessions werden bald buchbar sein. Trag dich auf die Warteliste ein — wir benachrichtigen dich sobald die ersten Slots live gehen.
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
