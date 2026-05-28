"use client";

import { useState } from "react";
import Link from "next/link";

/* ── Data ── */
const eventTypes = [
  {
    label: "Team Building",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.2"/><path d="M3.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M16 14.6c2.2.4 4 2.3 4 4.9"/></svg>,
  },
  {
    label: "Firmenfeier",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>,
  },
  {
    label: "Weihnachten",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2 5h5l-4 3 1.5 5-4.5-3-4.5 3L9 11 5 8h5z"/></svg>,
  },
  {
    label: "Geburtstag",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/><path d="M12 14v3"/><path d="M9 14h6"/></svg>,
  },
];

const pillars = [
  {
    label: "Drink",
    desc: "Cocktails, Bier, Softdrinks & Shots — All-you-can-drink Pakete auf Anfrage.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5h14l-7 7.5z"/><path d="M12 12.5V19"/><path d="M8.5 19h7"/></svg>,
  },
  {
    label: "Eat",
    desc: "Pizza, Apéroplatten, Fingerfood & Buffet — abgestimmt auf eure Gruppe.",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v6a2 2 0 0 0 4 0V3"/><path d="M8 9v12"/><path d="M17 3c-1.3 0-2.2 1.7-2.2 4.2S15.7 11 17 11v10"/></svg>,
  },
  {
    label: "Play",
    desc: "Ping Pong, Mini-Turnier, Beer Pong, Show-Match mit Profi — wir sorgen für Action.",
    svg: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="10.5" cy="9" r="6.4"/><path d="M7.7 13.8H13.3L12.8 20.4a2.1 2.1 0 0 1-4.2 0Z"/><circle cx="19.4" cy="4.9" r="2"/></svg>,
  },
];

const packages = [
  { id: "small",    label: "Kleine Gruppe",       desc: "ab 8 Personen · 2 Std.",              price: 28 },
  { id: "team",     label: "Teamevent",            desc: "ab 16 Personen · 3 Std. · inkl. Drinks", price: 45 },
  { id: "allin",    label: "All-In Event",         desc: "ab 30 Personen · Voll-Service",       price: 75 },
  { id: "custom",   label: "Individuelle Offerte", desc: "Wir erstellen dein massgeschneidertes Event", price: 0 },
];

const locationOptions = ["Oerlikon", "Langstrasse", "Glattbrugg", "Basel", "Luzern", "St. Gallen"];

const extras = [
  { id: "trainer", label: "Trainer", price: 150 },
  { id: "apero",   label: "Apéro",   price: 8 },
  { id: "turnier", label: "Turnier-Moderation", price: 100 },
  { id: "branded", label: "Branded Schläger",   price: 200 },
];

const timeline = [
  { time: "19:30", action: "Apéro & Welcome-Drink" },
  { time: "20:00", action: "Fun & Games — Warm-up an den Tischen" },
  { time: "20:30", action: "Pizza & Drinks — Pause & Networking" },
  { time: "21:30", action: "Turnier — Teams gegeneinander" },
  { time: "22:30", action: "Ausklang & Siegerehrung" },
];

/* ── Component ── */
export default function EventsPage() {
  const [persons, setPersons]       = useState(20);
  const [location, setLocation]     = useState("Oerlikon");
  const [date, setDate]             = useState("");
  const [time, setTime]             = useState("19:00");
  const [selectedPkg, setSelectedPkg] = useState("team");
  const [selectedExtras, setSelectedExtras] = useState<string[]>(["apero"]);
  const [sent, setSent]             = useState(false);
  const [expandedPkg, setExpandedPkg] = useState<string | null>(null);

  const pkg = packages.find(p => p.id === selectedPkg)!;

  const extrasTotal = extras
    .filter(e => selectedExtras.includes(e.id))
    .reduce((sum, e) => sum + (e.id === "apero" ? e.price * persons : e.price), 0);

  const baseTotal = pkg.price > 0 ? pkg.price * persons : 0;
  const total = baseTotal + extrasTotal;

  function toggleExtra(id: string) {
    setSelectedExtras(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  }

  return (
    <>
      {/* ══════════ 01 · HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        {/* Background */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#16121a",
          backgroundImage: "url('/assets/events-feature.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.55) 0%, rgba(255,0,200,0.2) 38%, transparent 68%),
            linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)
          `,
        }} />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow-turq mb-3">Für Gruppen &amp; Firmen</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(44px, 7vw, 80px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Drink.<br />Eat.<br />Play.
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Team-Events, Firmenfeiern, Geburtstage und Corporate Cups — mit Ping Pong, Drinks &amp; Food. Wir planen alles.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#anfrage" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Event anfragen
            </a>
            <a href="#packages" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Packages
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ 02 · EVENT-TYPEN ══════════ */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Was darf es sein?</p>
        <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Event-Typen
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {eventTypes.map((et) => (
            <div
              key={et.label}
              className="flex flex-col items-center text-center p-5"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
            >
              <span className="text-cream-muted mb-3" style={{ width: "28px", height: "28px", display: "block" }}>
                {et.svg}
              </span>
              <span className="font-display font-bold text-cream uppercase" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>
                {et.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 03 · DRINK · EAT · PLAY ══════════ */}
      <section
        className="py-14 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.4)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-2">Alles inklusive</p>
          <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
            Drink · Eat · Play
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <div
                key={p.label}
                className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <div className="text-cream-muted mb-4" style={{ width: "32px", height: "32px" }}>{p.svg}</div>
                <div className="font-display font-black text-cream uppercase mb-2" style={{ fontSize: "20px", letterSpacing: "-0.01em" }}>
                  {p.label}
                </div>
                <p className="text-grey" style={{ fontSize: "13px", lineHeight: 1.65 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 04 · PACKAGES ══════════ */}
      <section id="packages" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">Wähle dein Paket</p>
        <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Packages
        </h2>
        <div className="flex flex-col gap-2">
          {packages.map((p) => (
            <button
              key={p.id}
              onClick={() => setExpandedPkg(expandedPkg === p.id ? null : p.id)}
              className="text-left w-full transition-all"
              style={{
                background: expandedPkg === p.id ? "#1C1E23" : "#15161A",
                border: `1px solid ${expandedPkg === p.id ? "rgba(255,255,255,0.18)" : "#26282E"}`,
                borderRadius: "8px",
                padding: "16px 20px",
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-cream uppercase" style={{ fontSize: "15px" }}>
                    {p.label}
                  </div>
                  <div className="text-grey mt-0.5" style={{ fontSize: "12px" }}>{p.desc}</div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  {p.price > 0 && (
                    <span className="font-display font-bold text-cream-muted" style={{ fontSize: "13px" }}>
                      ab CHF {p.price} / P.
                    </span>
                  )}
                  <span
                    className="text-grey"
                    style={{ transition: "transform 0.2s", transform: expandedPkg === p.id ? "rotate(180deg)" : "none", display: "block", fontSize: "12px" }}
                  >
                    ▾
                  </span>
                </div>
              </div>
              {expandedPkg === p.id && (
                <div
                  className="mt-4 pt-4 text-cream-muted"
                  style={{ borderTop: "1px solid #26282E", fontSize: "13px", lineHeight: 1.65 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {p.id === "small"  && "Tischmiete 2 Std. · Schläger & Bälle · Einführung durch unser Team · ideal für Abteilungen oder kleine Crews."}
                  {p.id === "team"   && "Tischmiete 3 Std. · Schläger & Bälle · Mini-Turnier · Apéro-Buffet · Getränke-Paket · Moderation inklusive."}
                  {p.id === "allin"  && "Tischmiete 4 Std. · Schläger & Bälle · Grosses Turnier · Show-Match mit Profi · Dinner-Buffet · All-Inclusive Drinks."}
                  {p.id === "custom" && "Du hast besondere Wünsche? Wir erstellen dir eine individuelle Offerte. Einfach Anfrage senden — wir melden uns innerhalb 24h."}
                  <div className="mt-4">
                    <a
                      href="#anfrage"
                      className="btn btn-pink"
                      style={{ fontSize: "12px", padding: "9px 20px" }}
                    >
                      {p.id === "custom" ? "Offerte anfragen" : "Dieses Paket anfragen"}
                    </a>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ══════════ 05 · LIVE-ANFRAGETOOL ══════════ */}
      <section id="anfrage" className="py-14 px-4 sm:px-6" style={{ background: "rgba(21,22,26,0.4)", borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-2">Live-Estimate</p>
          <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
            Event-Anfrage
          </h2>

          {sent ? (
            <div
              className="max-w-lg mx-auto text-center py-12"
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px" }}
            >
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>🏓</div>
              <p className="eyebrow-turq mb-2">Anfrage erhalten!</p>
              <h3 className="font-display font-black text-cream uppercase mb-3" style={{ fontSize: "24px" }}>
                Wir melden uns!
              </h3>
              <p className="text-cream-muted" style={{ fontSize: "14px", lineHeight: 1.65 }}>
                Deine Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von 24 Stunden mit einer Offerte.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left: Form fields */}
              <div
                className="p-6 flex flex-col gap-5"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px" }}
              >
                {/* Row 1: Personen + Standort */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                      Teilnehmer
                    </label>
                    <div
                      className="font-display font-bold text-cream"
                      style={{ background: "#0A0A0C", border: "1px solid #34373F", borderRadius: "6px", padding: "10px 12px", fontSize: "14px" }}
                    >
                      {persons} Personen
                    </div>
                    <input
                      type="range" min={8} max={200} step={2} value={persons}
                      onChange={(e) => setPersons(Number(e.target.value))}
                      className="w-full mt-2"
                      style={{ accentColor: "#FF00C8" }}
                    />
                    <div className="flex justify-between">
                      <span className="text-grey" style={{ fontSize: "10px" }}>8</span>
                      <span className="text-grey" style={{ fontSize: "10px" }}>200</span>
                    </div>
                  </div>
                  <div>
                    <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                      Standort
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full text-cream"
                      style={{ background: "#0A0A0C", border: "1px solid #34373F", borderRadius: "6px", padding: "10px 12px", fontSize: "13px", fontFamily: "var(--font-display)", fontWeight: 600 }}
                    >
                      {locationOptions.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                {/* Row 2: Datum + Zeit */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                      Datum
                    </label>
                    <input
                      type="date" value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full text-cream"
                      style={{ background: "#0A0A0C", border: "1px solid #34373F", borderRadius: "6px", padding: "10px 12px", fontSize: "13px", colorScheme: "dark" }}
                    />
                  </div>
                  <div>
                    <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                      Uhrzeit
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full text-cream"
                      style={{ background: "#0A0A0C", border: "1px solid #34373F", borderRadius: "6px", padding: "10px 12px", fontSize: "13px", fontFamily: "var(--font-display)", fontWeight: 600 }}
                    >
                      {["17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Package */}
                <div>
                  <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                    Package
                  </label>
                  <div className="flex flex-col gap-2">
                    {packages.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPkg(p.id)}
                        className="flex items-center justify-between text-left px-3 py-2.5 transition-all"
                        style={{
                          background: selectedPkg === p.id ? "#1C1E23" : "#0A0A0C",
                          border: `1px solid ${selectedPkg === p.id ? "rgba(255,255,255,0.2)" : "#34373F"}`,
                          borderRadius: "6px",
                        }}
                      >
                        <span className="font-display font-bold text-cream uppercase" style={{ fontSize: "12px" }}>{p.label}</span>
                        {p.price > 0 && <span className="text-cream-muted" style={{ fontSize: "11px" }}>ab CHF {p.price}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row 4: Extras */}
                <div>
                  <label className="font-display font-bold text-grey uppercase block mb-2" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
                    Extras
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {extras.map(e => (
                      <button
                        key={e.id}
                        onClick={() => toggleExtra(e.id)}
                        className="flex items-center gap-2 px-3 py-2 text-left transition-all"
                        style={{
                          background: selectedExtras.includes(e.id) ? "#1C1E23" : "#0A0A0C",
                          border: `1px solid ${selectedExtras.includes(e.id) ? "rgba(255,255,255,0.2)" : "#34373F"}`,
                          borderRadius: "6px",
                        }}
                      >
                        <span
                          style={{
                            width: "14px", height: "14px", borderRadius: "3px", flexShrink: 0,
                            background: selectedExtras.includes(e.id) ? "#F5F1E8" : "transparent",
                            border: `1.5px solid ${selectedExtras.includes(e.id) ? "#F5F1E8" : "#34373F"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}
                        >
                          {selectedExtras.includes(e.id) && (
                            <svg viewBox="0 0 12 12" style={{ width: "9px", height: "9px" }}>
                              <path d="M2 6l3 3 5-5" stroke="#0A0A0C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                            </svg>
                          )}
                        </span>
                        <div>
                          <div className="font-display font-bold text-cream uppercase" style={{ fontSize: "11px" }}>{e.label}</div>
                          <div className="text-grey" style={{ fontSize: "10px" }}>
                            {e.id === "apero" ? `+CHF ${e.price}/P.` : `+CHF ${e.price}`}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Price summary + send */}
              <div className="flex flex-col gap-4">
                <div
                  className="p-6 flex-1"
                  style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px" }}
                >
                  <p className="eyebrow mb-3">Geschätzter Preis</p>

                  {pkg.id === "custom" ? (
                    <div className="font-display font-black text-cream" style={{ fontSize: "36px", letterSpacing: "-0.02em", lineHeight: 1 }}>
                      Auf Anfrage
                    </div>
                  ) : (
                    <>
                      <div
                        className="font-display font-black"
                        style={{ fontSize: "clamp(36px, 5vw, 52px)", letterSpacing: "-0.03em", lineHeight: 1, color: "#FF00C8" }}
                      >
                        CHF {total.toLocaleString("de-CH")}
                      </div>
                      <p className="text-grey mt-1 mb-6" style={{ fontSize: "12px" }}>
                        {persons} P. × CHF {pkg.price} ({pkg.label})
                        {selectedExtras.length > 0 && ` + Extras`}
                      </p>

                      {/* Breakdown */}
                      <div className="flex flex-col gap-2 mb-6">
                        <div className="flex justify-between text-cream-muted" style={{ fontSize: "13px" }}>
                          <span>{pkg.label}</span>
                          <span>CHF {baseTotal.toLocaleString("de-CH")}</span>
                        </div>
                        {extras.filter(e => selectedExtras.includes(e.id)).map(e => (
                          <div key={e.id} className="flex justify-between text-cream-muted" style={{ fontSize: "13px" }}>
                            <span>{e.label}</span>
                            <span>+CHF {e.id === "apero" ? (e.price * persons).toLocaleString("de-CH") : e.price}</span>
                          </div>
                        ))}
                        <div
                          className="flex justify-between font-display font-bold text-cream pt-2"
                          style={{ fontSize: "14px", borderTop: "1px solid #26282E" }}
                        >
                          <span>Total (Schätzung)</span>
                          <span>CHF {total.toLocaleString("de-CH")}</span>
                        </div>
                      </div>
                    </>
                  )}

                  <p className="text-grey" style={{ fontSize: "11px", lineHeight: 1.5, marginBottom: "20px" }}>
                    Dies ist eine unverbindliche Schätzung. Wir erstellen dir nach der Anfrage eine verbindliche Offerte.
                  </p>

                  <button
                    onClick={() => setSent(true)}
                    className="btn btn-pink w-full text-center"
                    style={{ fontSize: "14px", padding: "14px 24px" }}
                  >
                    Anfrage senden →
                  </button>
                  <p className="text-grey text-center mt-3" style={{ fontSize: "11px" }}>
                    Wir melden uns innerhalb von 24 Stunden
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════ 06 · BEISPIEL-ABLAUF ══════════ */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-2">So könnte dein Event aussehen</p>
        <h2 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.01em" }}>
          Beispiel-Ablauf
        </h2>
        <div className="flex flex-col max-w-lg">
          {timeline.map((item, i) => (
            <div key={i} className="flex gap-5 relative">
              {/* Line */}
              {i < timeline.length - 1 && (
                <div style={{ position: "absolute", left: "39px", top: "32px", bottom: 0, width: "1px", background: "#26282E" }} />
              )}
              {/* Time bubble */}
              <div
                className="font-display font-bold flex-shrink-0 flex items-center justify-center"
                style={{
                  width: "78px",
                  height: "32px",
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderRadius: "6px",
                  fontSize: "12px",
                  color: "#1FD1C4",
                  letterSpacing: "0.04em",
                  marginTop: "4px",
                }}
              >
                {item.time}
              </div>
              {/* Action */}
              <div className="pb-8">
                <p className="text-cream" style={{ fontSize: "14px", lineHeight: 1.5, paddingTop: "8px" }}>{item.action}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 07 · FINAL CTA ══════════ */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #1a0a12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,0,200,0.2), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Bereit?</p>
          <h2 className="font-display font-black text-cream uppercase mb-4" style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Euer Event wartet.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Sende uns eine Anfrage — wir melden uns innerhalb von 24 Stunden.
          </p>
          <a href="#anfrage" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 36px" }}>
            Jetzt anfragen
          </a>
        </div>
      </section>
    </>
  );
}
