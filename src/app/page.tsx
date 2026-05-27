"use client";
import Link from "next/link";

const IconTable = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="10.5" cy="9" r="6.4" fill="currentColor" stroke="none"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z" fill="currentColor" stroke="none"/><circle cx="19.4" cy="4.9" r="2" fill="currentColor" stroke="none"/></svg>;
const IconGroup = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M16 14.6c2.2.4 4 2.3 4 4.9"/></svg>;
const IconTrophy = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>;
const IconBriefcase = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>;

const locations = [
  { name: "Oerlikon", city: "Zürich", tables: 7, slug: "oerlikon", tag: null },
  { name: "Langstrasse", city: "Zürich", tables: 5, slug: "langstrasse", tag: null },
  { name: "Glattbrugg", city: "Zürich", tables: 9, slug: "glattbrugg", tag: "24/7" },
  { name: "Basel", city: "Basel", tables: 5, slug: "basel", tag: null },
  { name: "Luzern", city: "Luzern", tables: 6, slug: "luzern", tag: null },
  { name: "St. Gallen", city: "St. Gallen", tables: 4, slug: "st-gallen", tag: null },
];

const offerings = [
  {
    label: "Tisch buchen",
    desc: "Reserviere deinen Tisch für Training, Match oder einfach Spass. Flexibel nach Stunden.",
    href: "/buchen",
    Icon: IconTable,
    cta: "Jetzt buchen",
  },
  {
    label: "Open Game",
    desc: "Einfach vorbeikommen und mitspielen. Keine Reservation nötig — triff die Community.",
    href: "/buchen/open-game",
    Icon: IconGroup,
    cta: "Mehr erfahren",
  },
  {
    label: "Liga",
    desc: "Spiele in deiner Liga. Von Locker bis Competitive — für jedes Level das richtige Match.",
    href: "/liga",
    Icon: IconTrophy,
    cta: "Liga entdecken",
  },
  {
    label: "Events & Turniere",
    desc: "Firmenevents, Team-Building, Geburtstage und Turniere. Massgeschneiderte Packages.",
    href: "/events",
    Icon: IconBriefcase,
    cta: "Preis berechnen",
  },
];

const stats = [
  { n: "36", label: "Tische" },
  { n: "6", label: "Standorte" },
  { n: "4", label: "Liga-Levels" },
  { n: "CH", label: "Schweizweit" },
];

export default function Home() {
  return (
    <>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section
        className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 60% 40%, rgba(255,0,200,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 20% 80%, rgba(122,60,255,0.08) 0%, transparent 50%),
            #0A0A0C
          `,
        }}
      >
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,0,200,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,200,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-24 w-full">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Zürich · Basel · Luzern · St. Gallen</p>
            <h1
              className="font-display font-black text-cream uppercase leading-none mb-6"
              style={{
                fontSize: "clamp(48px, 8vw, 96px)",
                letterSpacing: "-0.03em",
                textShadow: "0 0 60px rgba(255,0,200,0.15)",
              }}
            >
              PING
              <span
                style={{
                  display: "inline-block",
                  width: "0.35em",
                  height: "0.35em",
                  background: "#FF00C8",
                  borderRadius: "50%",
                  margin: "0 0.06em",
                  verticalAlign: "middle",
                  boxShadow: "0 0 30px rgba(255,0,200,0.8)",
                }}
              />
              PONG.
              <br />
              <span className="text-pink" style={{ textShadow: "0 0 30px rgba(255,0,200,0.5)" }}>
                DRINKS.
              </span>
              <br />
              COMMUNITY.
            </h1>
            <p
              className="text-cream-muted mb-8 max-w-md"
              style={{ fontSize: "17px", lineHeight: "1.6" }}
            >
              Premium Tischtennis in 6 Standorten in der Schweiz.
              Tisch mieten, Liga spielen, Firmenevent buchen.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/buchen" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 28px" }}>
                Tisch buchen
              </Link>
              <Link href="/events" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 28px" }}>
                Event planen
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="relative z-10 border-t"
          style={{ borderColor: "#26282E", background: "rgba(10,10,12,0.7)", backdropFilter: "blur(8px)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div
                    className="font-display font-black text-cream"
                    style={{ fontSize: "clamp(20px, 3vw, 28px)", letterSpacing: "-0.02em" }}
                  >
                    {s.n}
                  </div>
                  <div
                    className="font-display text-grey uppercase"
                    style={{ fontSize: "10px", letterSpacing: "0.12em" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════ LOCATIONS ═════════════════ */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="eyebrow mb-2">Schweizweit</p>
            <h2
              className="font-display font-black text-cream uppercase"
              style={{ fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}
            >
              6 Standorte
            </h2>
          </div>
          <Link href="/locations" className="btn btn-cream btn-sm">
            Alle ansehen
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="card group relative p-4 flex flex-col gap-2 cursor-pointer"
            >
              {/* Accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-[14px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(90deg, #FF00C8, #7A3CFF)" }}
              />

              {loc.tag && (
                <span
                  className="font-display font-bold self-start"
                  style={{
                    fontSize: "9px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#39FF14",
                    border: "1px solid rgba(57,255,20,0.4)",
                    borderRadius: "4px",
                    padding: "2px 6px",
                    background: "rgba(57,255,20,0.08)",
                  }}
                >
                  {loc.tag}
                </span>
              )}

              <div>
                <p
                  className="font-display font-bold text-cream group-hover:text-cream transition-colors"
                  style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.02em" }}
                >
                  {loc.name}
                </p>
                <p className="text-grey" style={{ fontSize: "11px" }}>
                  {loc.city}
                </p>
              </div>

              <p
                className="text-grey mt-auto"
                style={{ fontSize: "11px" }}
              >
                {loc.tables} Tische
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ═════════════════ ANGEBOTE ═════════════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="eyebrow mb-2">Für jeden das Richtige</p>
            <h2
              className="font-display font-black text-cream uppercase"
              style={{ fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}
            >
              Was wir bieten
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {offerings.map((o) => (
              <Link key={o.href} href={o.href} className="card group p-6 flex flex-col gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-cream"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <span style={{ width: "28px", height: "28px", display: "block" }}><o.Icon /></span>
                </div>
                <div className="flex-1">
                  <h3
                    className="font-display font-bold text-cream uppercase mb-2 group-hover:text-pink transition-colors"
                    style={{ fontSize: "16px", letterSpacing: "0.02em" }}
                  >
                    {o.label}
                  </h3>
                  <p className="text-grey text-sm leading-relaxed">{o.desc}</p>
                </div>
                <span
                  className="font-display font-bold text-pink flex items-center gap-1"
                  style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em" }}
                >
                  {o.cta}
                  <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════ EVENTS B2B ═════════════════ */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div
          className="relative rounded-2xl overflow-hidden p-8 sm:p-12"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 80% 50%, rgba(255,0,200,0.12) 0%, transparent 60%), #15161A",
            border: "1px solid #26282E",
          }}
        >
          <div className="max-w-lg relative z-10">
            <p className="eyebrow mb-3">Für Teams, Firmen & Sportler</p>
            <h2
              className="font-display font-black text-cream uppercase mb-4"
              style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: "1" }}
            >
              Events &
              <br />
              <span className="text-pink">Turniere.</span>
            </h2>
            <p className="text-cream-muted mb-8 leading-relaxed" style={{ fontSize: "15px" }}>
              Firmenevents, Team-Building und Turniere — alles unter einem Dach.
              Mit unserem Preisrechner bekommst du in Sekunden ein Angebot.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/events" className="btn btn-pink" style={{ fontSize: "14px", padding: "13px 24px" }}>
                Preis berechnen
              </Link>
              <Link href="/kontakt" className="btn btn-cream" style={{ fontSize: "14px", padding: "13px 24px" }}>
                Anfrage senden
              </Link>
            </div>
          </div>

          {/* Decorative element */}
          <div
            className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              border: "1px solid rgba(255,0,200,0.2)",
              background: "rgba(255,0,200,0.04)",
            }}
          >
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "1px solid rgba(255,0,200,0.3)",
                background: "rgba(255,0,200,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "48px",
              }}
            >
              🏓
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════ LIGA ═════════════════ */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderTop: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Liga */}
          <Link href="/liga" className="card group p-8 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(255,0,200,0.06) 0%, transparent 60%)" }}
            />
            <p className="eyebrow mb-3">Wöchentlich</p>
            <h3
              className="font-display font-black text-cream uppercase mb-3 group-hover:text-pink transition-colors"
              style={{ fontSize: "clamp(24px, 3vw, 32px)", letterSpacing: "-0.02em" }}
            >
              Liga spielen
            </h3>
            <p className="text-grey text-sm leading-relaxed mb-6 max-w-sm">
              4 Liga-Levels — von Locker bis Competitive. Wöchentliche Spieltage,
              Live-Rankings, Community.
            </p>
            <div className="flex gap-2 flex-wrap mb-6">
              {[
                { label: "Locker", color: "#3FA9FF" },
                { label: "Hobby", color: "#2FD08A" },
                { label: "Fortg.", color: "#FF9F2E" },
                { label: "Competitive", color: "#FF00C8" },
              ].map((level) => (
                <span
                  key={level.label}
                  className="font-display font-bold"
                  style={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: level.color,
                    border: `1px solid ${level.color}55`,
                    borderRadius: "4px",
                    padding: "3px 8px",
                    background: `${level.color}12`,
                  }}
                >
                  {level.label}
                </span>
              ))}
            </div>
            <span
              className="font-display font-bold text-pink flex items-center gap-1"
              style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em" }}
            >
              Liga entdecken
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ═════════════════ CTA BOTTOM ═════════════════ */}
      <section className="py-20 px-4 sm:px-6 text-center">
        <div className="max-w-xl mx-auto">
          <p className="eyebrow mb-4 justify-center flex">Bereit?</p>
          <h2
            className="font-display font-black text-cream uppercase mb-6"
            style={{ fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-0.02em", lineHeight: "1.05" }}
          >
            Dein Tisch wartet.
          </h2>
          <p className="text-grey mb-8 leading-relaxed" style={{ fontSize: "16px" }}>
            Wähle deinen Standort und starte durch.
          </p>
          <Link href="/buchen" className="btn btn-pink" style={{ fontSize: "16px", padding: "16px 36px" }}>
            Jetzt anfragen
          </Link>
        </div>
      </section>
    </>
  );
}
