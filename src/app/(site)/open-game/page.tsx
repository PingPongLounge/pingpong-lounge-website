"use client";

// ── Open Game — Planyo API (direkt, kein iframe, kein book.pingponglounge.ch)
//
// Planyo-Setup (einmalig):
//   1. Neue Resource in Planyo anlegen: "Open Game – Oerlikon"
//      → Resource Settings → Sharing: "Always possible"
//      → Quantity (max Personen pro Session): z.B. 12
//      → Zeitmodell: z.B. Mi 18:00–20:00, recurring
//   2. Resource ID aus Planyo Admin kopieren
//   3. In .env.local eintragen: PLANYO_OG_OERLIKON_ID=DEINE_ID
//   4. Seite deployed → sessions werden live aus Planyo geladen

import { useState, useEffect } from "react";
import Link from "next/link";

interface OGSession {
  date: string;
  startTime: string;
  endTime: string;
  label: string;
  resourceId: string;
  maxPlayers: number;
  booked: number;
  spotsLeft: number;
}

const levels = [
  { name: "Locker",        color: "#3FA9FF", desc: "Keine Vorkenntnisse. Einfach Spass haben." },
  { name: "Hobby",         color: "#2FD08A", desc: "Regelmässige Spieler. Grundtechniken vorhanden." },
  { name: "Fortgeschritten", color: "#FF9F2E", desc: "Erfahrene Spieler mit Technik & Taktik." },
  { name: "Competitive",   color: "#FF00C8", desc: "Ambitionierte Wettkämpfer. ELO zählt." },
];

const S = {
  label: { fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 900,
    textTransform: "uppercase" as const, letterSpacing: "0.16em", color: "#A8AAB2", marginBottom: "8px" },
  h2: { fontFamily: "var(--font-display)", fontWeight: 900,
    fontSize: "clamp(22px, 3vw, 30px)", color: "#FFFFFF",
    textTransform: "uppercase" as const, letterSpacing: "-0.01em", marginBottom: "20px" },
  card: { background: "#15161A", border: "1px solid #26282E", borderRadius: "10px", padding: "20px" },
  input: { width: "100%", background: "#15161A", border: "1px solid #26282E",
    borderRadius: "8px", padding: "13px 16px", fontSize: "16px",
    color: "#FFFFFF", fontFamily: "var(--font-display)", fontWeight: 600,
    outline: "none", boxSizing: "border-box" as const, display: "block" as const },
  btnPink: { background: "#FF00C8", border: "none", borderRadius: "8px",
    padding: "14px 28px", color: "#0A0A0C",
    fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px",
    textTransform: "uppercase" as const, letterSpacing: "0.06em", cursor: "pointer" },
  btnGhost: { background: "transparent", border: "1px solid #26282E", borderRadius: "8px",
    padding: "12px 20px", color: "#FFFFFF",
    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px",
    textTransform: "uppercase" as const, letterSpacing: "0.06em", cursor: "pointer" },
};

type Step = "hero" | "sessions" | "form" | "done";

export default function OpenGamePage() {
  const [step, setStep]           = useState<Step>("hero");
  const [sessions, setSessions]   = useState<OGSession[]>([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [selected, setSelected]   = useState<OGSession | null>(null);
  const [form, setForm]           = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  async function loadSessions() {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/planyo?method=open_game_sessions");
      const data = await res.json();
      if (data.sessions) setSessions(data.sessions);
      else setError("Sessions konnten nicht geladen werden.");
    } catch {
      setError("Verbindungsfehler — bitte nochmals versuchen.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (step === "sessions") loadSessions();
  }, [step]);

  async function submitBooking() {
    if (!selected) return;
    setSubmitting(true); setSubmitError("");
    try {
      const res = await fetch("/api/planyo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method:      "make_reservation",
          resource_id: selected.resourceId,
          start_time:  selected.startTime,
          end_time:    selected.endTime,
          first_name:  form.firstName,
          last_name:   form.lastName,
          email:       form.email,
          mobile_phone: form.phone,
          quantity:    "1",
          comments:    "Open Game Anmeldung",
        }),
      });
      const data = await res.json();
      if (data?.response_code === 0 && data?.data?.reservation_id) {
        setBookingRef(String(data.data.reservation_id));
        setStep("done");
      } else {
        setSubmitError(data?.response_message || "Anmeldung fehlgeschlagen — bitte nochmals versuchen.");
      }
    } catch {
      setSubmitError("Verbindungsfehler — bitte nochmals versuchen.");
    } finally {
      setSubmitting(false);
    }
  }

  // ── HERO ──────────────────────────────────────────────────────────────────
  if (step === "hero") return (
    <>
      {/* Hero */}
      <section style={{ position: "relative", minHeight: "78vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "#080e10",
          backgroundImage: "url('/assets/open-game-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: `
          radial-gradient(ellipse 110% 52% at 50% 0%, rgba(31,209,196,0.55) 0%, rgba(122,60,255,0.22) 38%, transparent 68%),
          linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.6) 50%, rgba(10,10,12,0.97) 100%)` }} />
        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 pb-16 pt-24" style={{ zIndex: 2 }}>
          <p className="eyebrow mb-3">Community · Alle Levels</p>
          <h1 className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}>
            Niemanden<br />zum Spielen?<br />
            <span style={{ color: "#FF00C8" }}>Kein Problem.</span>
          </h1>
          <p className="text-cream-muted max-w-lg" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "28px" }}>
            Bei Open Game wirst du mit anderen Spielern auf deinem Level gematcht — einfach anmelden, vorbeikommen, losspielen. Kein Partner, kein Abo.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setStep("sessions")} className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Sessions ansehen →
            </button>
            <a href="#wie-es-funktioniert" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
              Mehr erfahren
            </a>
          </div>
        </div>
      </section>

      {/* Wie es funktioniert */}
      <section id="wie-es-funktioniert" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">So funktioniert&apos;s</p>
        <h2 className="font-display font-black text-cream uppercase mb-10"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}>
          In 3 Schritten spielen
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { n: "01", t: "Session wählen",        d: "Standort, Datum und Level auswählen — z.B. Hobby, Oerlikon, Mittwoch 18 Uhr." },
            { n: "02", t: "Anmelden & bezahlen",   d: "Platz sichern via TWINT oder Kreditkarte. Bestätigung per E-Mail." },
            { n: "03", t: "Einfach vorbeikommen",  d: "Wir stellen dich den anderen vor — der Rest läuft von selbst." },
          ].map(s => (
            <div key={s.n} className="p-6" style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}>
              <div className="font-display font-black text-grey mb-4" style={{ fontSize: "32px", letterSpacing: "-0.02em", lineHeight: 1 }}>{s.n}</div>
              <h3 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "14px" }}>{s.t}</h3>
              <p className="text-grey text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Levels */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Wähle dein Level</p>
          <h2 className="font-display font-black text-cream uppercase mb-8"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}>
            4 Levels — jeder findet seine Gruppe
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map(l => (
              <div key={l.name} className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderTop: `2px solid ${l.color}`, borderRadius: "8px" }}>
                <span className="font-display font-bold block mb-2"
                  style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", color: l.color }}>{l.name}</span>
                <p className="text-grey text-sm">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preise */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">Preise</p>
        <h2 className="font-display font-black text-cream uppercase mb-8"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}>Transparent & fair</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
          {[
            { label: "Open Game (2h)", note: "Pro Person", price: "CHF 18" },
            { label: "10er-Abo",       note: "Stammgast",  price: "CHF 150" },
            { label: "Erste Session",  note: "mit Player App", price: "Gratis", hot: true },
          ].map(p => (
            <div key={p.label} className="p-6"
              style={{ background: "#15161A", border: p.hot ? "1px solid rgba(255,0,200,0.3)" : "1px solid #26282E", borderRadius: "8px" }}>
              <div className="font-display font-black mb-1"
                style={{ fontSize: "24px", letterSpacing: "-0.02em", color: p.hot ? "#FF00C8" : "#F5F1E8" }}>{p.price}</div>
              <div className="font-display font-bold text-cream-muted uppercase mb-1" style={{ fontSize: "13px" }}>{p.label}</div>
              <div className="text-grey" style={{ fontSize: "12px" }}>{p.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #080e12, #0A0A0C)" }}>
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(31,209,196,0.18), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Bereit?</p>
          <h2 className="font-display font-black text-cream uppercase mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Jetzt anmelden.
          </h2>
          <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
            Erste Session kostenlos — einfach registrieren.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setStep("sessions")} className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 36px" }}>
              Sessions ansehen →
            </button>
            <Link href="https://playerapp.ch" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 36px" }}>
              Player App öffnen
            </Link>
          </div>
        </div>
      </section>
    </>
  );

  // ── SESSIONS ──────────────────────────────────────────────────────────────
  if (step === "sessions") return (
    <div style={{ minHeight: "100vh", background: "#0A0A0C", padding: "80px 24px 80px", maxWidth: "640px", margin: "0 auto" }}>
      <button onClick={() => setStep("hero")} style={{ ...S.btnGhost, marginBottom: "32px" }}>← Zurück</button>
      <p style={S.label}>Open Game — Verfügbare Sessions</p>
      <h1 style={{ ...S.h2, fontSize: "clamp(26px, 4vw, 38px)", marginBottom: "8px" }}>Nächste Sessions</h1>
      <p style={{ fontSize: "14px", color: "#A8AAB2", marginBottom: "28px" }}>
        Oerlikon · Mittwochs 18:00–20:00 · Max. 12 Spieler
      </p>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%",
            border: "3px solid #26282E", borderTopColor: "#FF00C8",
            margin: "0 auto 16px", animation: "spin 0.8s linear infinite" }} />
          <p style={{ color: "#555760", fontSize: "14px" }}>Sessions werden geladen…</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : error ? (
        <div style={{ background: "rgba(255,76,76,0.06)", border: "1px solid rgba(255,76,76,0.25)",
          borderRadius: "8px", padding: "20px", textAlign: "center" }}>
          <p style={{ color: "#FF4C4C", fontSize: "15px", marginBottom: "12px" }}>{error}</p>
          <button onClick={loadSessions} style={S.btnGhost}>Nochmals versuchen</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
          {sessions.map((s, i) => {
            const full = s.spotsLeft === 0;
            const sel  = selected?.date === s.date && selected?.startTime === s.startTime;
            const urgent = s.spotsLeft <= 3 && !full;
            return (
              <button key={i} onClick={() => !full && setSelected(s)} disabled={full}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: sel ? "rgba(255,0,200,0.08)" : "#15161A",
                  border: `1.5px solid ${sel ? "#FF00C8" : full ? "#1A1C22" : "#26282E"}`,
                  borderRadius: "10px", padding: "16px 20px",
                  cursor: full ? "not-allowed" : "pointer",
                  opacity: full ? 0.4 : 1, transition: "all 0.15s", textAlign: "left" }}>
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
                    color: sel ? "#FF00C8" : "#FFFFFF", textTransform: "uppercase", marginBottom: "4px" }}>
                    {s.label}
                  </p>
                  <p style={{ fontSize: "13px", color: "#A8AAB2" }}>
                    {s.startTime.split(" ")[1].slice(0, 5)}–{s.endTime.split(" ")[1].slice(0, 5)} Uhr · Oerlikon
                  </p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "16px" }}>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "18px",
                    color: full ? "#34373F" : urgent ? "#FF9F2E" : "#1FD1C4" }}>
                    {s.spotsLeft}/{s.maxPlayers}
                  </p>
                  <p style={{ fontSize: "11px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700 }}>
                    {full ? "VOLL" : urgent ? "FAST VOLL" : "FREI"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {selected && (
        <button onClick={() => setStep("form")} style={S.btnPink}>
          Anmelden für {selected.label.split(",")[0]} →
        </button>
      )}
    </div>
  );

  // ── FORMULAR ──────────────────────────────────────────────────────────────
  if (step === "form") return (
    <div style={{ minHeight: "100vh", background: "#0A0A0C", padding: "80px 24px 80px", maxWidth: "640px", margin: "0 auto" }}>
      <button onClick={() => setStep("sessions")} style={{ ...S.btnGhost, marginBottom: "32px" }}>← Zurück</button>
      <p style={S.label}>Anmeldung</p>
      <h1 style={{ ...S.h2, fontSize: "clamp(26px, 4vw, 38px)", marginBottom: "24px" }}>Deine Angaben</h1>

      {/* Session-Summary */}
      <div style={{ ...S.card, marginBottom: "24px" }}>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
          color: "#FFFFFF", textTransform: "uppercase", marginBottom: "4px" }}>{selected?.label}</p>
        <p style={{ fontSize: "14px", color: "#A8AAB2" }}>
          {selected?.startTime.split(" ")[1].slice(0, 5)}–{selected?.endTime.split(" ")[1].slice(0, 5)} Uhr · Oerlikon ·{" "}
          noch {selected?.spotsLeft} Plätze frei
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div>
            <p style={{ ...S.label, marginBottom: "6px" }}>Vorname *</p>
            <input style={S.input} value={form.firstName}
              onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} placeholder="Max" />
          </div>
          <div>
            <p style={{ ...S.label, marginBottom: "6px" }}>Nachname *</p>
            <input style={S.input} value={form.lastName}
              onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} placeholder="Muster" />
          </div>
        </div>
        <div>
          <p style={{ ...S.label, marginBottom: "6px" }}>E-Mail *</p>
          <input style={S.input} type="email" value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="max@example.ch" />
        </div>
        <div>
          <p style={{ ...S.label, marginBottom: "6px" }}>Telefon</p>
          <input style={S.input} type="tel" value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+41 79 000 00 00" />
        </div>
        <div style={{ background: "rgba(255,0,200,0.04)", border: "1px solid rgba(255,0,200,0.15)",
          borderRadius: "8px", padding: "12px 16px" }}>
          <p style={{ fontSize: "13px", color: "#A8AAB2", lineHeight: 1.6 }}>
            Bestätigung und Details kommen per E-Mail. Kostenlose Stornierung bis 24h vorher.
          </p>
        </div>
      </div>

      {submitError && (
        <p style={{ color: "#FF4C4C", fontSize: "14px", marginBottom: "12px" }}>{submitError}</p>
      )}
      <button onClick={submitBooking}
        disabled={submitting || !form.firstName || !form.lastName || !form.email}
        style={{ ...S.btnPink, opacity: (submitting || !form.firstName || !form.lastName || !form.email) ? 0.5 : 1 }}>
        {submitting ? "Anmeldung läuft…" : "Jetzt verbindlich anmelden →"}
      </button>
    </div>
  );

  // ── DONE ──────────────────────────────────────────────────────────────────
  if (step === "done") return (
    <div style={{ minHeight: "100vh", background: "#0A0A0C", padding: "80px 24px", maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
      <div style={{ width: "72px", height: "72px", borderRadius: "50%",
        background: "rgba(31,209,196,0.1)", border: "2px solid #1FD1C4",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 24px", fontSize: "32px" }}>🏓</div>
      <h1 style={{ ...S.h2, textAlign: "center", fontSize: "clamp(26px, 4vw, 38px)" }}>Anmeldung bestätigt!</h1>
      <p style={{ fontSize: "16px", color: "#A8AAB2", marginBottom: "8px" }}>
        Buchungsnummer: <strong style={{ color: "#FFFFFF" }}>#{bookingRef}</strong>
      </p>
      <p style={{ fontSize: "15px", color: "#A8AAB2", marginBottom: "32px" }}>
        Bestätigung wurde an <strong style={{ color: "#FFFFFF" }}>{form.email}</strong> gesendet.
      </p>
      <div style={{ ...S.card, textAlign: "left", marginBottom: "32px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { label: "Session",  value: selected?.label || "" },
          { label: "Uhrzeit",  value: `${selected?.startTime.split(" ")[1].slice(0, 5)}–${selected?.endTime.split(" ")[1].slice(0, 5)} Uhr` },
          { label: "Standort", value: "Oerlikon" },
          { label: "Name",     value: `${form.firstName} ${form.lastName}` },
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase" }}>{r.label}</span>
            <span style={{ fontSize: "15px", color: "#FFFFFF" }}>{r.value}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={() => { setStep("sessions"); setSelected(null); setBookingRef(""); }}
          style={S.btnGhost}>Weitere Session buchen</button>
        <Link href="/" className="btn btn-pink" style={{ fontSize: "14px", padding: "12px 24px" }}>Zur Startseite</Link>
      </div>
    </div>
  );

  return null;
}
