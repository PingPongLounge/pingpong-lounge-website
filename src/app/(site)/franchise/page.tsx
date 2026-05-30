"use client";

import { useState } from "react";
import Link from "next/link";

// ─── FAQ DATA ────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "Wie viel Eigenkapital brauche ich?",
    a: "Als Richtwert empfehlen wir mindestens CHF 150'000 – 250'000 Eigenkapital. Der Gesamtinvestitionsbedarf hängt stark von Lage, Fläche und Ausbaustandard ab. Im Erstgespräch besprechen wir gemeinsam deine konkrete Situation.",
  },
  {
    q: "Welche Fläche brauche ich für einen Standort?",
    a: "Ein typischer PPL-Standort benötigt 400 – 800 m² Nutzfläche. Wir brauchen Platz für Tische, Bar, Gastraum und Lager. Die Raumhöhe sollte mindestens 3 m betragen.",
  },
  {
    q: "Muss ich Erfahrung in der Gastronomie haben?",
    a: "Gastro-Erfahrung ist ein Plus, aber kein Muss. Wichtiger sind unternehmerisches Denken, Leidenschaft für das Konzept und die Fähigkeit, ein kleines Team zu führen. Unser Playbook und die Trainings bringen dich auf Stand.",
  },
  {
    q: "Wie läuft die Eröffnungsphase ab?",
    a: "Nach Vertragsunterzeichnung begleiten wir dich durch Ladenausbau, Personalrekrutierung, Equipment-Beschaffung und Marketing. Vor der Eröffnung absolvierst du ein 2-wöchiges Training bei einem bestehenden PPL-Standort.",
  },
  {
    q: "Kann ich den Standort eigenständig führen?",
    a: "Ja — du führst deinen Standort als eigenständiger Unternehmer. PPL gibt dir das System, die Marke und den Support. Die operative Verantwortung liegt bei dir.",
  },
  {
    q: "In welchen Städten sucht PPL noch Franchisepartner?",
    a: "Wir fokussieren uns auf Städte mit über 50'000 Einwohnern in der Deutschschweiz und der Romandie. Aktuell interessant: Bern, Winterthur, Genf, Lausanne, Zug. Schreib uns — wir prüfen deinen Wunschstandort.",
  },
];

// ─── PROCESS STEPS ───────────────────────────────────────────────────────────

const steps = [
  { n: "01", title: "Anfrage", desc: "Du füllst das Formular aus. Wir melden uns innert 5 Arbeitstagen." },
  { n: "02", title: "Erstgespräch", desc: "Video-Call oder persönliches Treffen — wir lernen uns kennen und besprechen deine Idee." },
  { n: "03", title: "Due Diligence", desc: "Standort-Analyse, Businessplan, Finanzierungsprüfung — gemeinsam und transparent." },
  { n: "04", title: "Vertrag", desc: "Franchise-Vertrag, Onboarding-Plan und Timeline werden fixiert." },
  { n: "05", title: "Aufbau & Training", desc: "Ladenausbau, Recruiting, 2-Wochen-Training bei bestehendem PPL-Standort." },
  { n: "06", title: "Eröffnung", desc: "Grand Opening — mit Marketing-Support von PPL und dem ganzen Community-Boost." },
];

// ─── WHAT YOU GET ─────────────────────────────────────────────────────────────

const gets = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "Marke & System",
    desc: "Vollständiges Brand-Package, Playbook, Checklisten, Prozesse — alles was du brauchst um von Tag 1 professionell zu sein.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Community & Liga",
    desc: "Zugang zur PPL-Liga-Plattform, Find a Match Sessions und der nationalen Community. Deine Gäste sind sofort Teil von etwas Grösserem.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>
      </svg>
    ),
    title: "Booking-Software",
    desc: "Unser Buchungssystem, Kassen-Setup und digitales Tischmanagement — sofort einsatzbereit, kein Entwicklungsaufwand.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    title: "Marketing & Events",
    desc: "Geteilte Social-Media-Reichweite, nationale Kampagnen, Event-Templates. Du profitierst von der Markenbekanntheit der bestehenden Standorte.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    title: "Equipment & Lieferanten",
    desc: "Zugang zu unseren Lieferanten-Konditionen für Tische, Bälle, Bar-Equipment und Interieur. Geprüfte Qualität, bessere Preise.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: "Laufender Support",
    desc: "Regelmässige Check-ins, Schulungen, Franchise-Partner-Netzwerk. Du bist selbständig — aber nie allein.",
  },
];

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", city: "", capital: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `Franchise-Anfrage von ${form.name}%0AEmail: ${form.email}%0AStadt: ${form.city}%0AKapital: ${form.capital}%0A%0A${form.message}`;
    window.location.href = `mailto:info@pingponglounge.ch?subject=Franchise-Anfrage: ${encodeURIComponent(form.city || "Anfrage")}&body=${body}`;
    setSent(true);
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#15161A",
    border: "1px solid #26282E",
    borderRadius: "6px",
    padding: "12px 14px",
    color: "#F5F1E8",
    fontSize: "14px",
    outline: "none",
  };

  if (sent) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px" }}>
        <div style={{ fontSize: "40px", marginBottom: "16px" }}>✓</div>
        <h3 className="font-display font-black text-cream uppercase mb-2" style={{ fontSize: "22px" }}>Anfrage gesendet</h3>
        <p className="text-grey" style={{ fontSize: "15px" }}>Wir melden uns innert 5 Arbeitstagen.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-grey block mb-1.5" style={{ fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Name *</label>
          <input required style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Dein Name" />
        </div>
        <div>
          <label className="text-grey block mb-1.5" style={{ fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>E-Mail *</label>
          <input required type="email" style={inputStyle} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="deine@email.ch" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-grey block mb-1.5" style={{ fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Wunschstadt / Kanton *</label>
          <input required style={inputStyle} value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="z.B. Bern, Winterthur …" />
        </div>
        <div>
          <label className="text-grey block mb-1.5" style={{ fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Verfügbares Eigenkapital</label>
          <select
            style={{ ...inputStyle, cursor: "pointer" }}
            value={form.capital}
            onChange={e => setForm({ ...form, capital: e.target.value })}
          >
            <option value="">Bitte wählen</option>
            <option value="< 100k">Unter CHF 100'000</option>
            <option value="100-200k">CHF 100'000 – 200'000</option>
            <option value="200-350k">CHF 200'000 – 350'000</option>
            <option value="> 350k">Über CHF 350'000</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-grey block mb-1.5" style={{ fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Deine Nachricht</label>
        <textarea
          rows={4}
          style={{ ...inputStyle, resize: "vertical" }}
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
          placeholder="Erzähl uns von dir, deiner Idee und deinem Hintergrund …"
        />
      </div>
      <button
        type="submit"
        className="btn btn-pink"
        style={{ fontSize: "15px", padding: "14px 32px", alignSelf: "flex-start" }}
      >
        Anfrage senden
      </button>
      <p className="text-grey" style={{ fontSize: "12px" }}>
        Pflichtfelder *. Wir antworten innert 5 Arbeitstagen.
      </p>
    </form>
  );
}

// ─── FAQ ACCORDION ───────────────────────────────────────────────────────────

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
      {faqs.map((item, i) => (
        <div
          key={i}
          style={{
            background: "#15161A",
            border: "1px solid #26282E",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "none",
              border: "none",
              cursor: "pointer",
              gap: "12px",
            }}
          >
            <span className="font-display font-bold text-cream" style={{ fontSize: "15px" }}>{item.q}</span>
            <span style={{ color: "#FF00C8", flexShrink: 0, transition: "transform 0.2s", transform: open === i ? "rotate(45deg)" : "none", fontSize: "22px", lineHeight: 1 }}>+</span>
          </button>
          {open === i && (
            <div style={{ padding: "0 20px 16px", color: "#A8AAB2", fontSize: "14px", lineHeight: 1.7 }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function FranchisePage() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "#0d0a14",
          backgroundImage: "url('/assets/franchise-hero.jpg')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse 110% 52% at 50% 0%, rgba(122,60,255,0.65) 0%, rgba(255,0,200,0.22) 38%, transparent 68%),
            linear-gradient(90deg, rgba(10,10,12,0.96) 0%, rgba(10,10,12,0.7) 55%, rgba(10,10,12,0.25) 100%),
            linear-gradient(180deg, rgba(10,10,12,0.05) 0%, rgba(10,10,12,0.55) 60%, rgba(10,10,12,0.97) 100%)
          `,
        }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Franchise · Schweiz</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Bring Ping<br />Pong in deine<br />
            <span style={{ WebkitTextFillColor: "transparent", WebkitTextStroke: "1.5px #FF00C8", filter: "drop-shadow(0 0 3px rgba(255,0,200,0.25))" }}>
              Stadt.
            </span>
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Werde Franchisepartner und eröffne deine eigene Ping Pong Lounge — mit dem System, der Marke und dem Support eines bewährten Konzepts.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#kontakt" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Jetzt anfragen
            </a>
            <a href="#modell" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Das Modell ansehen
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ WARUM PPL ══════════ */}
      <section className="py-16 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-3">Warum Ping Pong Lounge?</p>
              <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(26px, 3.5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
                Ein Konzept das funktioniert.
              </h2>
              <p className="text-cream-muted mb-4" style={{ fontSize: "16px", lineHeight: 1.7 }}>
                Ping Pong Lounge verbindet Sport, Gastronomie und Nightlife zu einem einzigartigen Erlebnis — das gibt es so noch nicht überall. Die Nachfrage ist da, das Modell ist erprobt, das System ist gebaut.
              </p>
              <p className="text-grey" style={{ fontSize: "15px", lineHeight: 1.7 }}>
                Mit 6 laufenden Standorten in der Schweiz haben wir die Fehler bereits gemacht — und die richtigen Schlüsse gezogen. Als Franchisepartner profitierst du von diesem Wissen vom ersten Tag an.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "6", label: "Standorte in der Schweiz" },
                { n: "36", label: "Tische im Betrieb" },
                { n: "4", label: "Liga-Levels" },
                { n: "24/7", label: "Glattbrugg — Self Service", turq: true },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "#15161A",
                    border: "1px solid #26282E",
                    borderRadius: "8px",
                    padding: "24px 20px",
                    textAlign: "center",
                  }}
                >
                  <div
                    className="font-display font-black"
                    style={{ fontSize: "clamp(28px, 3.5vw, 36px)", letterSpacing: "-0.02em", color: s.turq ? "#1FD1C4" : "#F5F1E8", marginBottom: "6px" }}
                  >
                    {s.n}
                  </div>
                  <div className="text-grey" style={{ fontSize: "12px", lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ DAS MODELL ══════════ */}
      <section id="modell" className="py-16 px-4 sm:px-6" style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Das Modell</p>
          <h2 className="font-display font-black text-cream uppercase mb-10" style={{ fontSize: "clamp(26px, 3.5vw, 40px)", letterSpacing: "-0.02em" }}>
            Was du bekommst.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gets.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderRadius: "8px",
                  padding: "24px",
                }}
              >
                <span className="text-cream-muted block mb-3">{item.icon}</span>
                <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.05em" }}>{item.title}</h3>
                <p className="text-grey" style={{ fontSize: "13px", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ INVESTMENT ══════════ */}
      <section className="py-16 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="eyebrow mb-3">Investment</p>
              <h2 className="font-display font-black text-cream uppercase mb-6" style={{ fontSize: "clamp(26px, 3.5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
                Was es kostet.
              </h2>
              <p className="text-cream-muted mb-6" style={{ fontSize: "15px", lineHeight: 1.7 }}>
                Die genauen Investitionskosten hängen stark von Standort, Fläche und Ausbaustandard ab. Die folgenden Werte sind Richtwerte — die konkreten Zahlen besprechen wir im persönlichen Gespräch.
              </p>
              <div
                style={{
                  background: "rgba(255,0,200,0.06)",
                  border: "1px solid rgba(255,0,200,0.2)",
                  borderRadius: "8px",
                  padding: "16px 20px",
                  fontSize: "13px",
                  color: "#A8AAB2",
                  lineHeight: 1.65,
                }}
              >
                <strong style={{ color: "#FF00C8" }}>Hinweis:</strong> Alle Angaben sind unverbindliche Richtwerte und kein Angebot. Verbindliche Zahlen werden erst nach gemeinsamer Standort- und Businessplan-Analyse kommuniziert.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              {[
                { label: "Franchise-Eintrittsgebühr", value: "CHF 25'000 – 40'000", note: "Einmalig bei Vertragsunterzeichnung" },
                { label: "Gesamtinvestition (Aufbau)", value: "CHF 300'000 – 600'000", note: "Je nach Fläche, Lage und Ausbaustandard" },
                { label: "Empfohlenes Eigenkapital", value: "mind. CHF 150'000", note: "Restfinanzierung via Bank möglich" },
                { label: "Laufende Franchise-Gebühr", value: "% vom Umsatz", note: "Exakte Rate im Gespräch — marktüblich" },
                { label: "Fläche", value: "400 – 800 m²", note: "Nutzfläche inkl. Bar, Spielbereich, Lager" },
                { label: "Anlaufzeit bis Eröffnung", value: "ca. 6 – 12 Monate", note: "Je nach Verfügbarkeit der Lokalität" },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "16px",
                    padding: "14px 18px",
                    background: "#15161A",
                    border: "1px solid #26282E",
                    borderRadius: "6px",
                  }}
                >
                  <div>
                    <div className="text-cream font-display font-bold" style={{ fontSize: "13px" }}>{row.label}</div>
                    <div className="text-grey" style={{ fontSize: "11px", marginTop: "2px" }}>{row.note}</div>
                  </div>
                  <div className="font-display font-bold text-cream" style={{ fontSize: "13px", whiteSpace: "nowrap", textAlign: "right" }}>{row.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PROZESS ══════════ */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Der Weg zum eigenen Standort</p>
          <h2 className="font-display font-black text-cream uppercase mb-10" style={{ fontSize: "clamp(26px, 3.5vw, 40px)", letterSpacing: "-0.02em" }}>
            In 6 Schritten.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map((step) => (
              <div
                key={step.n}
                style={{
                  background: "#15161A",
                  border: "1px solid #26282E",
                  borderRadius: "8px",
                  padding: "24px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="font-display font-black"
                  style={{
                    position: "absolute", top: "16px", right: "20px",
                    fontSize: "42px", lineHeight: 1, color: "rgba(255,0,200,0.08)", letterSpacing: "-0.02em",
                  }}
                >
                  {step.n}
                </div>
                <div style={{ color: "#FF00C8", fontSize: "11px", letterSpacing: "0.2em", fontFamily: "var(--font-display)", textTransform: "uppercase", marginBottom: "10px" }}>
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "16px" }}>{step.title}</h3>
                <p className="text-grey" style={{ fontSize: "13px", lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-16 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow mb-3 text-center">Häufige Fragen</p>
          <h2 className="font-display font-black text-cream uppercase mb-10 text-center" style={{ fontSize: "clamp(26px, 3.5vw, 40px)", letterSpacing: "-0.02em" }}>
            FAQ.
          </h2>
          <FAQ />
        </div>
      </section>

      {/* ══════════ KONTAKT ══════════ */}
      <section
        id="kontakt"
        className="py-20 px-4 sm:px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #1a0a12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 30%, rgba(122,60,255,0.18), transparent 65%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="eyebrow mb-3 text-center">Franchise-Anfrage</p>
          <h2 className="font-display font-black text-cream uppercase mb-3 text-center" style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Lass uns reden.
          </h2>
          <p className="text-cream-muted mb-10 text-center" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Schreib uns deine Idee — wir melden uns innert 5 Arbeitstagen für ein erstes Gespräch.
          </p>
          <div
            style={{
              background: "#15161A",
              border: "1px solid #26282E",
              borderRadius: "12px",
              padding: "32px",
            }}
          >
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
