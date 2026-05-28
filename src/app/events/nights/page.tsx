import Link from "next/link";

export const metadata = { title: "Nights & Turniere — Ping Pong Lounge" };

const upcomingEvents = [
  {
    name: "Singles Night",
    date: "Fr 06.06",
    time: "20:00",
    location: "Oerlikon",
    capacity: { filled: 32, total: 40 },
    photo: "/assets/event-singles.jpg",
    tag: "Singles",
    tagColor: "#FF00C8",
  },
  {
    name: "Open Cup",
    date: "So 08.06",
    time: "13:00",
    location: "Basel",
    capacity: { filled: 20, total: 64 },
    photo: "/assets/event-cup.jpg",
    tag: "Turnier",
    tagColor: "#7A3CFF",
  },
  {
    name: "Fun Night",
    date: "Fr 13.06",
    time: "20:00",
    location: "Langstrasse",
    capacity: { filled: 16, total: 32 },
    photo: "/assets/event-fun.jpg",
    tag: "Fun",
    tagColor: "#1FD1C4",
  },
  {
    name: "Beginner Cup",
    date: "Sa 14.06",
    time: "14:00",
    location: "Luzern",
    capacity: { filled: 8, total: 24 },
    photo: "/assets/event-singles.jpg",
    tag: "Beginner",
    tagColor: "#39FF14",
  },
];

const formats = [
  {
    label: "Singles Night",
    desc: "Spieler treffen Spieler. Matchmaking vor Ort, jeder spielt gegen jeden.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  },
  {
    label: "Beginner Cup",
    desc: "Für alle die neu einsteigen. Niedriges Level, viel Spass, kein Druck.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>,
  },
  {
    label: "Open Cup",
    desc: "Offenes Turnier für alle Level. Brackets, Preise, Atmosphäre.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6h8M6 10h12M8 14h8M10 18h4"/></svg>,
  },
  {
    label: "Fun · Rundlauf",
    desc: "Rundlauf-Modus, Beer Pong, lockerer Abend — spielen ohne Stress.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/></svg>,
  },
];

const results = [
  { date: "So 25.05", event: "Open Cup Basel", winner: "PingPongPhil", prize: "CHF 300" },
  { date: "Fr 23.05", event: "Singles Night Oerlikon", winner: "LoopMaster", prize: "CHF 150" },
  { date: "Fr 16.05", event: "Fun Night Langstrasse", winner: "NetCrusher", prize: "Sachpreis" },
];

export default function NightsPage() {
  return (
    <>
      {/* ══════════ 01 · HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#100a1a",
          backgroundImage: "url('/assets/event-cup.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.6) 0%, rgba(255,0,200,0.2) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Turniere &amp; Social Events</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Cups, Nights<br />&amp; Competitions.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Singles Night, Cups, Fun-Turniere — spiel um Titel, Punkte oder einfach für den Spass.
          </p>
          <Link href="#anmeldung" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
            Jetzt anmelden
          </Link>
        </div>
      </section>

      {/* ══════════ 02 · KOMMENDE EVENTS ══════════ */}
      <section id="anmeldung" className="py-14" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="px-4 sm:px-6 max-w-7xl mx-auto mb-6">
          <p className="eyebrow mb-2">Kommende Events</p>
          <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
            Anmeldung offen
          </h2>
        </div>

        <div
          className="px-4 sm:px-6 flex gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible lg:max-w-7xl lg:mx-auto"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {upcomingEvents.map((ev) => (
            <div
              key={ev.name}
              className="flex-shrink-0 group cursor-pointer"
              style={{ width: "260px", scrollSnapAlign: "start" }}
            >
              <div style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", overflow: "hidden" }}>
                {/* Photo 3:2 */}
                <div style={{ position: "relative", paddingBottom: "66.66%", background: "#101114" }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: `url('${ev.photo}')`,
                    backgroundSize: "cover", backgroundPosition: "center",
                  }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(10,10,12,0.7) 100%)" }} />
                  {/* Tag */}
                  <div style={{ position: "absolute", top: "10px", left: "10px" }}>
                    <span
                      className="font-display font-bold"
                      style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.12em", color: ev.tagColor, background: "rgba(10,10,12,0.75)", border: `1px solid ${ev.tagColor}55`, borderRadius: "4px", padding: "3px 8px" }}
                    >
                      {ev.tag}
                    </span>
                  </div>
                  {/* Capacity pill */}
                  <div style={{ position: "absolute", bottom: "10px", right: "10px" }}>
                    <span
                      className="font-display font-bold text-cream-muted"
                      style={{ fontSize: "10px", background: "rgba(10,10,12,0.8)", borderRadius: "4px", padding: "3px 8px", letterSpacing: "0.04em" }}
                    >
                      {ev.capacity.filled}/{ev.capacity.total} Plätze
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: "12px 14px 14px" }}>
                  <div className="font-display font-black text-cream uppercase mb-1" style={{ fontSize: "16px" }}>
                    {ev.name}
                  </div>
                  <div className="text-grey" style={{ fontSize: "12px", marginBottom: "12px" }}>
                    {ev.date} · {ev.time} · {ev.location}
                  </div>

                  {/* Capacity bar */}
                  <div style={{ background: "#26282E", borderRadius: "2px", height: "3px", marginBottom: "12px" }}>
                    <div style={{
                      height: "3px", borderRadius: "2px",
                      width: `${(ev.capacity.filled / ev.capacity.total) * 100}%`,
                      background: ev.capacity.filled / ev.capacity.total > 0.8 ? "#FF9F2E" : "#1FD1C4",
                    }} />
                  </div>

                  <button
                    className="btn btn-pink w-full text-center"
                    style={{ fontSize: "12px", padding: "9px 16px" }}
                  >
                    Anmelden
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 03 · FORMATE ══════════ */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Format wählen</p>
        <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Turnier-Formate
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {formats.map((f) => (
            <div
              key={f.label}
              className="p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <div className="text-cream-muted mb-3" style={{ width: "26px", height: "26px" }}>{f.svg}</div>
              <div className="font-display font-bold text-cream uppercase mb-1" style={{ fontSize: "13px" }}>{f.label}</div>
              <p className="text-grey" style={{ fontSize: "12px", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 04 · LETZTE RESULTATE ══════════ */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Letzte Gewinner</p>
        <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Resultate
        </h2>
        <div className="flex flex-col gap-2 max-w-2xl">
          {results.map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-4 py-3"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <span className="text-cream-muted font-display font-bold flex-shrink-0" style={{ fontSize: "12px", minWidth: "70px" }}>{r.date}</span>
              <span className="text-cream flex-1" style={{ fontSize: "13px" }}>{r.event} · 🏆 {r.winner}</span>
              <span className="font-display font-bold flex-shrink-0" style={{ fontSize: "13px", color: "#FF00C8" }}>{r.prize}</span>
            </div>
          ))}
        </div>
        <button
          className="font-display font-bold text-grey hover:text-cream transition-colors mt-4 block"
          style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          Alle Resultate →
        </button>
      </section>

      {/* ══════════ 05 · CTA ══════════ */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #0a0a1a, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(122,60,255,0.2), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Bereit?</p>
          <h2 className="font-display font-black text-cream uppercase mb-4" style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Nächstes Turnier<br />wartet.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Melde dich für das nächste Event an — Plätze sind limitiert.
          </p>
          <Link href="#anmeldung" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 36px" }}>
            Jetzt anmelden
          </Link>
        </div>
      </section>
    </>
  );
}
