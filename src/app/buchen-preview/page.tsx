"use client";

import { useState, useEffect, useCallback } from "react";

// ─── TYPEN ────────────────────────────────────────────────────────────────────
interface Slot { hour: number; start: string; end: string; available: boolean }
type BookingType = "none" | "opengame" | "tisch";
type Step = "type" | "location" | "date" | "slot" | "form" | "confirm" | "done"
          | "og-sessions" | "og-form" | "og-done";

// ─── LOCATION KALENDER CONFIG ─────────────────────────────────────────────────
// Öffnungstage pro Location (0=So,1=Mo,2=Di,3=Mi,4=Do,5=Fr,6=Sa)
const LOC_OPEN_DAYS: Record<string, number[]> = {
  oerlikon:    [2, 3, 4, 5, 6],
  langstrasse: [2, 3, 4, 5, 6],
  glattbrugg:  [0, 1, 2, 3, 4, 5, 6],
  basel:       [5, 6],
  luzern:      [4, 5, 6],
  stgallen:    [5, 6],
};
// Find a Match Wochentage pro Location (3 = Mittwoch)
const LOC_OPEN_GAME_DOW: Record<string, number[]> = {
  oerlikon: [3],
};
// Statische Events (später aus CMS/Supabase)
const STATIC_EVENTS: { locId: string; date: string; label: string }[] = [
  { locId: "oerlikon", date: "2026-06-13", label: "Firmen-Event" },
  { locId: "oerlikon", date: "2026-06-20", label: "Turnier" },
  { locId: "langstrasse", date: "2026-06-12", label: "Event Night" },
];

// ─── CALENDAR POPUP COMPONENT ────────────────────────────────────────────────
function LocationCalendar({ locId, onClose }: { locId: string; onClose: () => void }) {
  const [month, setMonth] = useState(() => {
    const d = new Date(); d.setDate(1); return d;
  });

  const openDays     = LOC_OPEN_DAYS[locId]     || [];
  const openGameDows = LOC_OPEN_GAME_DOW[locId] || [];

  const year  = month.getFullYear();
  const mon   = month.getMonth();
  const firstDow = new Date(year, mon, 1).getDay(); // 0=So
  // Adjust to Monday-first: So=6, Mo=0...
  const startOffset = (firstDow + 6) % 7;
  const daysInMonth = new Date(year, mon + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);

  const monthLabel = month.toLocaleDateString("de-CH", { month: "long", year: "numeric" });

  // Zellen bauen
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Auf 6 Wochen auffüllen
  while (cells.length % 7 !== 0) cells.push(null);

  function getStatus(day: number | null): "empty" | "closed" | "open" | "opengame" | "event" | "today" {
    if (!day) return "empty";
    const d = new Date(year, mon, day);
    const dow = d.getDay();
    const iso = d.toISOString().split("T")[0];
    const isToday = d.getTime() === today.getTime();

    if (STATIC_EVENTS.some(e => e.locId === locId && e.date === iso)) return "event";
    if (openGameDows.includes(dow) && openDays.includes(dow)) return "opengame";
    if (openDays.includes(dow)) return isToday ? "today" : "open";
    return "closed";
  }

  const STATUS_STYLE: Record<string, { bg: string; text: string; border: string }> = {
    empty:    { bg: "transparent",              text: "transparent",  border: "transparent" },
    closed:   { bg: "#12131580",                text: "#34373F",      border: "transparent" },
    open:     { bg: "#15161A",                  text: "#FFFFFF",      border: "#26282E" },
    opengame: { bg: "rgba(255,0,200,0.10)",     text: "#FF00C8",      border: "rgba(255,0,200,0.4)" },
    event:    { bg: "rgba(31,209,196,0.10)",    text: "#1FD1C4",      border: "rgba(31,209,196,0.4)" },
    today:    { bg: "#15161A",                  text: "#FFFFFF",      border: "#FF00C8" },
  };

  const DOW_LABELS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px",
    }} onClick={onClose}>
      <div style={{
        background: "#1A1B1F", border: "1px solid #26282E", borderRadius: "16px",
        padding: "28px", width: "100%", maxWidth: "440px",
        boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
      }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button onClick={() => setMonth(m => { const n = new Date(m); n.setMonth(n.getMonth()-1); return n; })}
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px",
                width: "32px", height: "32px", color: "#FFFFFF", cursor: "pointer", fontSize: "16px" }}>‹</button>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
              color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "140px", textAlign: "center" }}>
              {monthLabel}
            </span>
            <button onClick={() => setMonth(m => { const n = new Date(m); n.setMonth(n.getMonth()+1); return n; })}
              style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px",
                width: "32px", height: "32px", color: "#FFFFFF", cursor: "pointer", fontSize: "16px" }}>›</button>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none",
            color: "#555760", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}>✕</button>
        </div>

        {/* Wochentage */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "4px", marginBottom: "4px" }}>
          {DOW_LABELS.map(d => (
            <div key={d} style={{ textAlign: "center", fontSize: "10px",
              fontFamily: "var(--font-display)", fontWeight: 700,
              color: "#34373F", textTransform: "uppercase", padding: "4px 0" }}>{d}</div>
          ))}
        </div>

        {/* Tage */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "4px" }}>
          {cells.map((day, i) => {
            const status = getStatus(day);
            const st = STATUS_STYLE[status];
            const eventLabel = day ? STATIC_EVENTS.find(e => e.locId === locId &&
              e.date === new Date(year, mon, day).toISOString().split("T")[0])?.label : undefined;
            return (
              <div key={i} style={{
                background: st.bg, border: `1px solid ${st.border}`,
                borderRadius: "6px", padding: "6px 2px", textAlign: "center",
                minHeight: "42px", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: "2px",
              }}>
                {day && (
                  <>
                    <span style={{ fontSize: "13px", fontFamily: "var(--font-display)",
                      fontWeight: 700, color: st.text }}>{day}</span>
                    {status === "opengame" && (
                      <span style={{ fontSize: "7px", color: "#FF00C8",
                        fontFamily: "var(--font-display)", fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.06em", lineHeight: 1 }}>OG</span>
                    )}
                    {status === "event" && (
                      <span style={{ fontSize: "7px", color: "#1FD1C4",
                        fontFamily: "var(--font-display)", fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.04em", lineHeight: 1 }}>
                        {eventLabel?.substring(0, 4) || "EVT"}
                      </span>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Legende */}
        <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "10px", marginTop: "20px",
          paddingTop: "16px", borderTop: "1px solid #26282E" }}>
          {[
            { color: "#FFFFFF",  bg: "#15161A",               border: "#26282E",               label: "Geöffnet" },
            { color: "#FF00C8",  bg: "rgba(255,0,200,0.10)",  border: "rgba(255,0,200,0.4)",   label: "Find a Match" },
            { color: "#1FD1C4",  bg: "rgba(31,209,196,0.10)", border: "rgba(31,209,196,0.4)",  label: "Event" },
            { color: "#34373F",  bg: "#12131580",              border: "transparent",           label: "Geschlossen" },
          ].map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "3px",
                background: l.bg, border: `1px solid ${l.border}`, flexShrink: 0 }} />
              <span style={{ fontSize: "11px", color: "#A8AAB2",
                fontFamily: "var(--font-display)", fontWeight: 700 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── OPEN GAME SESSIONS ───────────────────────────────────────────────────────
// Später aus Supabase/Backend — jetzt statisch definiert
function getNextWednesdays(count: number): Date[] {
  const dates: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (dates.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 3) dates.push(new Date(d)); // 3 = Mittwoch
  }
  return dates;
}

interface FindAMatchSession {
  id: string;
  date: Date;
  location: string;
  timeStart: string;
  timeEnd: string;
  levelMin: number;
  levelMax: number;
  maxPlayers: number;
  registeredPlayers: number;
}

const LEVEL_LABELS: Record<number, string> = {
  1: "Beginner",
  2: "Hobby",
  3: "Fortgeschritten",
  4: "Competitive",
};

function generateSessions(): FindAMatchSession[] {
  return getNextWednesdays(4).map((date, i) => ({
    id: `og-${i}`,
    date,
    location: "Oerlikon",
    timeStart: "18:00",
    timeEnd: "20:00",
    levelMin: 1,
    levelMax: 2,
    maxPlayers: 8,
    registeredPlayers: [3, 5, 7, 1][i],
  }));
}

// ─── STANDORTE ────────────────────────────────────────────────────────────────
const LOCATIONS = [
  { id: "oerlikon",    resourceId: "142166", name: "Oerlikon",    city: "Zürich",     tables: 7, flagship: true },
  { id: "langstrasse", resourceId: "142166", name: "Langstrasse", city: "Zürich",     tables: 5 },
  { id: "glattbrugg",  resourceId: "142166", name: "Glattbrugg",  city: "Opfikon",    tables: 9, tag: "24/7" },
  { id: "basel",       resourceId: "142166", name: "Basel",       city: "Basel",      tables: 5 },
  { id: "luzern",      resourceId: "142166", name: "Luzern",      city: "Kriens",     tables: 6 },
  { id: "stgallen",    resourceId: "142166", name: "St. Gallen",  city: "St. Gallen", tables: 4 },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function formatDate(d: Date) {
  return d.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" });
}
function isoDate(d: Date) {
  return d.toISOString().split("T")[0];
}
function addDays(d: Date, n: number) {
  const r = new Date(d); r.setDate(r.getDate() + n); return r;
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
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

// ─── STEP INDICATOR ───────────────────────────────────────────────────────────
const STEPS: Step[] = ["location", "date", "slot", "form", "confirm", "done"];
const STEP_LABELS: Record<Step, string> = {
  type: "Typ", location: "Standort", date: "Datum", slot: "Zeit",
  form: "Angaben", confirm: "Bestätigen", done: "Fertig",
  "og-sessions": "Session", "og-form": "Anmelden", "og-done": "Fertig",
};

function StepBar({ current }: { current: Step }) {
  const idx = STEPS.indexOf(current);
  return (
    <div style={{ display: "flex", gap: "6px", alignItems: "center", marginBottom: "32px" }}>
      {STEPS.filter(s => s !== "done").map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{
            width: "24px", height: "24px", borderRadius: "50%",
            background: i < idx ? "#1FD1C4" : i === idx ? "#FF00C8" : "#1E2028",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            {i < idx
              ? <svg viewBox="0 0 10 8" style={{ width: "10px", height: "10px" }}><path d="M1 4l2.5 2.5L9 1" stroke="#0A0A0C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
              : <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 900, color: i === idx ? "#0A0A0C" : "#555760" }}>{i + 1}</span>
            }
          </div>
          <span style={{ fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.06em",
            color: i === idx ? "#FF00C8" : i < idx ? "#1FD1C4" : "#34373F",
          }}>{STEP_LABELS[s]}</span>
          {i < STEPS.filter(s => s !== "done").length - 1 && (
            <div style={{ width: "20px", height: "1px", background: i < idx ? "#1FD1C4" : "#26282E" }} />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BuchenPreviewPage() {
  const [step, setStep]               = useState<Step>("type");
  const [bookingType, setBookingType] = useState<BookingType>("none");
  const [ogSessions]                  = useState<FindAMatchSession[]>(generateSessions);
  const [selectedSession, setSelectedSession] = useState<FindAMatchSession | null>(null);
  const [ogForm, setOgForm]           = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [ogSubmitting, setOgSubmitting] = useState(false);
  const [ogError, setOgError]         = useState("");
  const [location, setLocation]       = useState<typeof LOCATIONS[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1));
  const [slots, setSlots]             = useState<Slot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError]   = useState("");
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [form, setForm]               = useState({ firstName: "", lastName: "", email: "", phone: "", comments: "" });
  const [submitting, setSubmitting]   = useState(false);
  const [bookingRef, setBookingRef]   = useState("");
  const [bookingError, setBookingError] = useState("");
  const [calendarLocId, setCalendarLocId] = useState<string | null>(null);

  // Slots laden wenn Datum / Location sich ändert
  const loadSlots = useCallback(async () => {
    if (!location) return;
    setSlotsLoading(true); setSlotsError(""); setSelectedSlot(null);
    try {
      const res = await fetch(
        `/api/planyo?method=get_slots&resource_id=${location.resourceId}&date=${isoDate(selectedDate)}`
      );
      const data = await res.json();
      if (data.slots) setSlots(data.slots);
      else setSlotsError("Slots konnten nicht geladen werden.");
    } catch {
      setSlotsError("Verbindungsfehler — bitte nochmals versuchen.");
    } finally {
      setSlotsLoading(false);
    }
  }, [location, selectedDate]);

  useEffect(() => {
    if (step === "slot") loadSlots();
  }, [step, loadSlots]);

  // Buchung absenden
  async function submitBooking() {
    if (!location || !selectedSlot) return;
    setSubmitting(true); setBookingError("");
    try {
      const res = await fetch("/api/planyo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method:      "make_reservation",
          resource_id: location.resourceId,
          start_time:  selectedSlot.start,
          end_time:    selectedSlot.end,
          first_name:  form.firstName,
          last_name:   form.lastName,
          email:       form.email,
          phone:       form.phone,
          comments:    form.comments,
        }),
      });
      const data = await res.json();
      if (data?.response_code === 0 && data?.data?.reservation_id) {
        setBookingRef(String(data.data.reservation_id));
        setStep("done");
      } else {
        setBookingError(data?.response_message || "Buchung fehlgeschlagen — bitte nochmals versuchen.");
      }
    } catch {
      setBookingError("Verbindungsfehler — bitte nochmals versuchen.");
    } finally {
      setSubmitting(false);
    }
  }

  const wrap = (children: React.ReactNode) => (
    <div style={{ minHeight: "100vh", background: "#1A1B1F", color: "#FFFFFF" }}>
      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,10,12,0.96)",
        backdropFilter: "blur(12px)", borderBottom: "1px solid #26282E",
        height: "56px", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-pingpong-lounge-white.svg" alt="PPL" style={{ height: "20px", width: "auto" }} />
        <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.14em",
          color: "#FF00C8", background: "rgba(255,0,200,0.1)",
          border: "1px solid rgba(255,0,200,0.25)", borderRadius: "4px", padding: "3px 10px" }}>
          Preview
        </span>
      </header>

      {calendarLocId && (
        <LocationCalendar locId={calendarLocId} onClose={() => setCalendarLocId(null)} />
      )}
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* Hero */}
        <div style={{ marginBottom: "40px" }}>
          <p style={{ fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.2em", color: "#FF00C8", marginBottom: "8px" }}>
            Online · Sofort verfügbar
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(36px, 6vw, 60px)", letterSpacing: "-0.02em", lineHeight: 0.92,
            color: "#FFFFFF", textTransform: "uppercase", marginBottom: "0" }}>
            Tisch<br />buchen.
          </h1>
        </div>

        {step !== "done" && <StepBar current={step} />}
        {children}
      </div>
    </div>
  );

  // ── Find a Match Submit ──────────────────────────────────────────────────────
  async function submitFindAMatch() {
    if (!selectedSession) return;
    setOgSubmitting(true); setOgError("");
    try {
      // Später: Supabase insert. Jetzt: simuliert
      await new Promise(r => setTimeout(r, 1200));
      setStep("og-done");
    } catch {
      setOgError("Anmeldung fehlgeschlagen — bitte nochmals versuchen.");
    } finally {
      setOgSubmitting(false);
    }
  }

  // ── STEP: TYP WÄHLEN ──────────────────────────────────────────────────────
  if (step === "type") return wrap(
    <>
      <h2 style={{ ...S.h2, fontSize: "clamp(26px, 4vw, 38px)", marginBottom: "28px" }}>Was möchtest du?</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>

        {/* Find a Match */}
        <button onClick={() => { setBookingType("opengame"); setStep("og-sessions"); }}
          style={{ background: "#15161A", border: "1.5px solid #26282E", borderRadius: "14px",
            padding: "36px 24px", cursor: "pointer", textAlign: "center",
            transition: "border-color 0.15s", display: "flex", flexDirection: "column",
            alignItems: "center", gap: "20px" }}>
          {/* Icon: Ping Pong Paddle */}
          <svg width="56" height="56" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="13" stroke="#F5F1E8" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="16" r="6" stroke="#FF00C8" strokeWidth="1.5" fill="none"/>
            <line x1="26" y1="26" x2="37" y2="37" stroke="#F5F1E8" strokeWidth="3" strokeLinecap="round"/>
            <line x1="29" y1="24" x2="34" y2="38" stroke="#F5F1E8" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
          </svg>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginBottom: "10px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "20px",
                color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.02em" }}>Find a Match</p>
              <span style={{ fontSize: "9px", fontFamily: "var(--font-display)", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.1em",
                color: "#FF00C8", background: "rgba(255,0,200,0.1)",
                border: "1px solid rgba(255,0,200,0.25)", borderRadius: "3px", padding: "2px 6px" }}>Neu</span>
            </div>
            <p style={{ fontSize: "14px", color: "#A8AAB2", lineHeight: 1.65 }}>
              Spiel mit anderen auf deinem Level. Wir matchen dich.
            </p>
          </div>
          <span style={{ fontSize: "13px", color: "#FF00C8", fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Sessions ansehen →
          </span>
        </button>

        {/* Tisch buchen */}
        <button onClick={() => { setBookingType("tisch"); setStep("location"); }}
          style={{ background: "#15161A", border: "1.5px solid #26282E", borderRadius: "14px",
            padding: "36px 24px", cursor: "pointer", textAlign: "center",
            transition: "border-color 0.15s", display: "flex", flexDirection: "column",
            alignItems: "center", gap: "20px" }}>
          {/* Icon: Kalender */}
          <svg width="56" height="56" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="8" width="32" height="28" rx="4" stroke="#F5F1E8" strokeWidth="2" fill="none"/>
            <line x1="4" y1="17" x2="36" y2="17" stroke="#F5F1E8" strokeWidth="2"/>
            <line x1="13" y1="4" x2="13" y2="12" stroke="#F5F1E8" strokeWidth="2" strokeLinecap="round"/>
            <line x1="27" y1="4" x2="27" y2="12" stroke="#F5F1E8" strokeWidth="2" strokeLinecap="round"/>
            <rect x="11" y="22" width="6" height="5" rx="1" fill="#FF00C8"/>
            <rect x="23" y="22" width="6" height="5" rx="1" fill="#F5F1E8" opacity="0.4"/>
          </svg>
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "20px",
              color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "10px" }}>
              Tisch buchen
            </p>
            <p style={{ fontSize: "14px", color: "#A8AAB2", lineHeight: 1.65 }}>
              Reserviere einen Tisch für deine Gruppe. Datum und Zeit frei wählen.
            </p>
          </div>
          <span style={{ fontSize: "13px", color: "#A8AAB2", fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Standort wählen →
          </span>
        </button>

      </div>
    </>
  );

  // ── STEP: OPEN GAME SESSIONS ──────────────────────────────────────────────
  if (step === "og-sessions") return wrap(
    <>
      <button onClick={() => setStep("type")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
      <p style={S.label}>Find a Match — Verfügbare Sessions</p>
      <h2 style={S.h2}>Wähle deine Session</h2>
      <div style={{ background: "rgba(255,0,200,0.06)", border: "1px solid rgba(255,0,200,0.2)",
        borderRadius: "8px", padding: "12px 16px", marginBottom: "24px",
        display: "flex", gap: "16px", flexWrap: "wrap" as const }}>
        <span style={{ fontSize: "13px", color: "#FF00C8", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          📍 Oerlikon
        </span>
        <span style={{ fontSize: "13px", color: "#A8AAB2" }}>Mittwoch · 18:00–20:00</span>
        <span style={{ fontSize: "13px", color: "#A8AAB2" }}>Level 1–2 (Beginner / Hobby)</span>
        <span style={{ fontSize: "13px", color: "#A8AAB2" }}>Max. 8 Spieler</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
        {ogSessions.map(session => {
          const free = session.maxPlayers - session.registeredPlayers;
          const full = free === 0;
          const sel  = selectedSession?.id === session.id;
          return (
            <button key={session.id} onClick={() => !full && setSelectedSession(session)}
              disabled={full}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                background: sel ? "rgba(255,0,200,0.08)" : "#15161A",
                border: `1.5px solid ${sel ? "#FF00C8" : full ? "#1A1C22" : "#26282E"}`,
                borderRadius: "10px", padding: "16px 20px",
                cursor: full ? "not-allowed" : "pointer",
                opacity: full ? 0.4 : 1, transition: "all 0.15s", textAlign: "left" }}>
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
                  color: sel ? "#FF00C8" : "#FFFFFF", textTransform: "uppercase", marginBottom: "4px" }}>
                  {session.date.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" })}
                </p>
                <p style={{ fontSize: "13px", color: "#A8AAB2" }}>
                  {session.timeStart}–{session.timeEnd} · {session.location}
                </p>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "16px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "18px",
                  color: full ? "#34373F" : free <= 2 ? "#FF9F2E" : "#1FD1C4" }}>
                  {free}/{session.maxPlayers}
                </p>
                <p style={{ fontSize: "11px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700 }}>
                  {full ? "VOLL" : "FREI"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
      {selectedSession && (
        <button onClick={() => setStep("og-form")} style={S.btnPink}>
          Anmelden für {selectedSession.date.toLocaleDateString("de-CH", { day: "numeric", month: "long" })} →
        </button>
      )}
    </>
  );

  // ── STEP: OPEN GAME FORMULAR ──────────────────────────────────────────────
  if (step === "og-form") return wrap(
    <>
      <button onClick={() => setStep("og-sessions")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
      <p style={S.label}>Find a Match — Anmeldung</p>
      <h2 style={S.h2}>Deine Angaben</h2>
      <div style={{ ...S.card, marginBottom: "24px" }}>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
          color: "#FFFFFF", textTransform: "uppercase", marginBottom: "4px" }}>
          {selectedSession?.date.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <p style={{ fontSize: "14px", color: "#A8AAB2" }}>
          {selectedSession?.timeStart}–{selectedSession?.timeEnd} · {selectedSession?.location} ·{" "}
          Level {selectedSession?.levelMin}–{selectedSession?.levelMax}{" "}
          ({LEVEL_LABELS[selectedSession?.levelMin || 1]} / {LEVEL_LABELS[selectedSession?.levelMax || 2]})
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div>
            <p style={{ ...S.label, marginBottom: "6px" }}>Vorname *</p>
            <input style={S.input} value={ogForm.firstName}
              onChange={e => setOgForm(f => ({ ...f, firstName: e.target.value }))} placeholder="Max" />
          </div>
          <div>
            <p style={{ ...S.label, marginBottom: "6px" }}>Nachname *</p>
            <input style={S.input} value={ogForm.lastName}
              onChange={e => setOgForm(f => ({ ...f, lastName: e.target.value }))} placeholder="Muster" />
          </div>
        </div>
        <div>
          <p style={{ ...S.label, marginBottom: "6px" }}>E-Mail *</p>
          <input style={S.input} type="email" value={ogForm.email}
            onChange={e => setOgForm(f => ({ ...f, email: e.target.value }))} placeholder="max@example.ch" />
        </div>
        <div>
          <p style={{ ...S.label, marginBottom: "6px" }}>Telefon</p>
          <input style={S.input} type="tel" value={ogForm.phone}
            onChange={e => setOgForm(f => ({ ...f, phone: e.target.value }))} placeholder="+41 79 000 00 00" />
        </div>
        <div style={{ background: "rgba(255,0,200,0.04)", border: "1px solid rgba(255,0,200,0.15)",
          borderRadius: "8px", padding: "12px 16px" }}>
          <p style={{ fontSize: "13px", color: "#A8AAB2", lineHeight: 1.6 }}>
            🏓 Du spielst mit Spielern auf Level{" "}
            <strong style={{ color: "#FFFFFF" }}>
              {LEVEL_LABELS[selectedSession?.levelMin || 1]} / {LEVEL_LABELS[selectedSession?.levelMax || 2]}
            </strong>.
            Wir kontaktieren dich mit allen Details kurz vor der Session.
          </p>
        </div>
      </div>
      {ogError && (
        <p style={{ color: "#FF4C4C", fontSize: "14px", marginBottom: "12px" }}>{ogError}</p>
      )}
      <button onClick={submitFindAMatch}
        disabled={ogSubmitting || !ogForm.firstName || !ogForm.lastName || !ogForm.email}
        style={{ ...S.btnPink, opacity: (ogSubmitting || !ogForm.firstName || !ogForm.lastName || !ogForm.email) ? 0.5 : 1 }}>
        {ogSubmitting ? "Anmeldung läuft…" : "Jetzt anmelden →"}
      </button>
    </>
  );

  // ── STEP: OPEN GAME DONE ──────────────────────────────────────────────────
  if (step === "og-done") return wrap(
    <div style={{ textAlign: "center", paddingTop: "40px" }}>
      <div style={{ width: "72px", height: "72px", borderRadius: "50%",
        background: "rgba(31,209,196,0.1)", border: "2px solid #1FD1C4",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 24px", fontSize: "32px" }}>🏓</div>
      <h2 style={{ ...S.h2, textAlign: "center" }}>Anmeldung bestätigt!</h2>
      <p style={{ fontSize: "16px", color: "#A8AAB2", marginBottom: "8px" }}>
        Wir freuen uns auf dich, <strong style={{ color: "#FFFFFF" }}>{ogForm.firstName}</strong>!
      </p>
      <p style={{ fontSize: "15px", color: "#A8AAB2", marginBottom: "32px" }}>
        Bestätigung an <strong style={{ color: "#FFFFFF" }}>{ogForm.email}</strong> gesendet.
      </p>
      <div style={{ ...S.card, textAlign: "left", marginBottom: "32px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { label: "Session",  value: selectedSession?.date.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" }) || "" },
          { label: "Zeit",     value: `${selectedSession?.timeStart}–${selectedSession?.timeEnd}` },
          { label: "Standort", value: selectedSession?.location || "" },
          { label: "Level",    value: `${LEVEL_LABELS[selectedSession?.levelMin || 1]} / ${LEVEL_LABELS[selectedSession?.levelMax || 2]}` },
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase" }}>{r.label}</span>
            <span style={{ fontSize: "15px", color: "#FFFFFF" }}>{r.value}</span>
          </div>
        ))}
      </div>
      <button onClick={() => { setStep("type"); setSelectedSession(null); setOgForm({ firstName: "", lastName: "", email: "", phone: "" }); }}
        style={S.btnGhost}>Zurück zur Übersicht</button>
    </div>
  );

  // ── STEP: LOCATION ────────────────────────────────────────────────────────
  if (step === "location") return wrap(
    <>
      <p style={S.label}>Schritt 1 — Standort wählen</p>
      <h2 style={S.h2}>Wo möchtest du spielen?</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "10px", marginBottom: "32px" }}>
        {LOCATIONS.map(loc => (
          <div key={loc.id} style={{ position: "relative" }}>
            <button onClick={() => { setLocation(loc); setStep("date"); }}
              style={{ width: "100%", background: "#15161A", border: "1.5px solid #26282E", borderRadius: "10px",
                padding: "16px 12px 44px", cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}>
              {loc.flagship && <span style={{ position: "absolute", top: "8px", right: "8px",
                fontSize: "8px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase",
                letterSpacing: "0.1em", color: "#FF00C8", background: "rgba(255,0,200,0.1)",
                border: "1px solid rgba(255,0,200,0.3)", borderRadius: "3px", padding: "1px 5px" }}>Flagship</span>}
              {loc.tag && <span style={{ position: "absolute", top: "8px", right: "8px",
                fontSize: "8px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase",
                color: "#39FF14", background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.3)",
                borderRadius: "3px", padding: "1px 5px" }}>{loc.tag}</span>}
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px",
                color: "#FFFFFF", textTransform: "uppercase", marginBottom: "2px", marginTop: "4px" }}>{loc.name}</p>
              <p style={{ fontSize: "12px", color: "#555760" }}>{loc.city}</p>
              <p style={{ fontSize: "11px", color: "#34373F", marginTop: "6px" }}>{loc.tables} Tische</p>
            </button>

            {/* Kalender-Button */}
            <button
              onClick={e => { e.stopPropagation(); setCalendarLocId(loc.id); }}
              style={{
                position: "absolute", bottom: "0", left: "0", right: "0",
                background: "rgba(255,255,255,0.03)",
                border: "none", borderTop: "1px solid #26282E",
                borderBottomLeftRadius: "9px", borderBottomRightRadius: "9px",
                padding: "8px 10px",
                display: "flex", alignItems: "center", gap: "6px",
                cursor: "pointer", transition: "background 0.15s",
              }}
            >
              {/* Kalender SVG Icon */}
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="2.5" width="12" height="10.5" rx="2" stroke="#A8AAB2" strokeWidth="1.2" fill="none"/>
                <line x1="1" y1="6" x2="13" y2="6" stroke="#A8AAB2" strokeWidth="1.2"/>
                <line x1="4.5" y1="1" x2="4.5" y2="4" stroke="#A8AAB2" strokeWidth="1.2" strokeLinecap="round"/>
                <line x1="9.5" y1="1" x2="9.5" y2="4" stroke="#A8AAB2" strokeWidth="1.2" strokeLinecap="round"/>
                <rect x="3.5" y="8" width="2.5" height="2" rx="0.5" fill="#FF00C8"/>
              </svg>
              <span style={{ fontSize: "10px", color: "#A8AAB2", fontFamily: "var(--font-display)",
                fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Kalender anzeigen
              </span>
            </button>
          </div>
        ))}
      </div>
    </>
  );

  // ── STEP: DATUM ───────────────────────────────────────────────────────────
  if (step === "date") {
    const today = new Date();
    const days = Array.from({ length: 14 }, (_, i) => addDays(today, i + 1));
    return wrap(
      <>
        <button onClick={() => setStep("location")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
        <p style={S.label}>Schritt 2 — Datum wählen</p>
        <h2 style={S.h2}>Wann kommst du?</h2>
        <div style={{ ...S.card, marginBottom: "24px" }}>
          <p style={{ fontSize: "13px", color: "#A8AAB2", marginBottom: "4px" }}>Standort</p>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "17px", color: "#FFFFFF", textTransform: "uppercase" }}>{location?.name}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "6px", marginBottom: "28px" }}>
          {days.map(d => {
            const sel = isoDate(d) === isoDate(selectedDate);
            const dow = d.toLocaleDateString("de-CH", { weekday: "short" });
            const dom = d.getDate();
            return (
              <button key={d.toISOString()} onClick={() => setSelectedDate(d)}
                style={{ background: sel ? "rgba(255,0,200,0.08)" : "#15161A",
                  border: `1.5px solid ${sel ? "#FF00C8" : "#26282E"}`,
                  borderRadius: "8px", padding: "10px 4px", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.06em",
                  color: sel ? "#FF00C8" : "#555760" }}>{dow}</span>
                <span style={{ fontSize: "18px", fontFamily: "var(--font-display)", fontWeight: 900,
                  color: sel ? "#FFFFFF" : "#A8AAB2" }}>{dom}</span>
              </button>
            );
          })}
        </div>
        <div style={{ background: "rgba(255,0,200,0.06)", border: "1px solid rgba(255,0,200,0.2)",
          borderRadius: "8px", padding: "14px 18px", marginBottom: "28px" }}>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "15px", color: "#FFFFFF" }}>
            {formatDate(selectedDate)}
          </p>
        </div>
        <button onClick={() => setStep("slot")} style={S.btnPink}>Zeitslot wählen →</button>
      </>
    );
  }

  // ── STEP: ZEITSLOT ────────────────────────────────────────────────────────
  if (step === "slot") return wrap(
    <>
      <button onClick={() => setStep("date")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
      <p style={S.label}>Schritt 3 — Zeit wählen</p>
      <h2 style={S.h2}>Wann spielst du?</h2>
      <div style={{ ...S.card, marginBottom: "24px" }}>
        <p style={{ fontSize: "13px", color: "#A8AAB2", marginBottom: "4px" }}>{location?.name} · {formatDate(selectedDate)}</p>
      </div>
      {slotsLoading ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%",
            border: "3px solid #26282E", borderTopColor: "#FF00C8",
            margin: "0 auto 16px", animation: "spin 0.8s linear infinite" }} />
          <p style={{ color: "#555760", fontSize: "14px" }}>Verfügbarkeit wird geprüft…</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : slotsError ? (
        <div style={{ background: "rgba(255,76,76,0.06)", border: "1px solid rgba(255,76,76,0.25)",
          borderRadius: "8px", padding: "20px", textAlign: "center" }}>
          <p style={{ color: "#FF4C4C", fontSize: "15px" }}>{slotsError}</p>
          <button onClick={loadSlots} style={{ ...S.btnGhost, marginTop: "12px" }}>Nochmals versuchen</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "28px" }}>
          {slots.map(slot => (
            <button key={slot.hour} onClick={() => slot.available && setSelectedSlot(slot)}
              disabled={!slot.available}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                background: selectedSlot?.hour === slot.hour ? "rgba(255,0,200,0.08)" : "#15161A",
                border: `1.5px solid ${selectedSlot?.hour === slot.hour ? "#FF00C8" : slot.available ? "#26282E" : "#1A1C22"}`,
                borderRadius: "8px", padding: "14px 18px", cursor: slot.available ? "pointer" : "not-allowed",
                opacity: slot.available ? 1 : 0.35, transition: "all 0.15s" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "17px",
                color: slot.available ? (selectedSlot?.hour === slot.hour ? "#FF00C8" : "#FFFFFF") : "#34373F",
                textTransform: "uppercase" }}>
                {String(slot.hour).padStart(2, "0")}:00 – {String(slot.hour + 1).padStart(2, "0")}:00
              </span>
              <span style={{ fontSize: "12px", fontFamily: "var(--font-display)", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.06em",
                color: slot.available ? "#1FD1C4" : "#34373F" }}>
                {slot.available ? "Verfügbar" : "Besetzt"}
              </span>
            </button>
          ))}
        </div>
      )}
      {selectedSlot && (
        <button onClick={() => setStep("form")} style={S.btnPink}>Weiter mit {String(selectedSlot.hour).padStart(2, "0")}:00 Uhr →</button>
      )}
    </>
  );

  // ── STEP: FORMULAR ────────────────────────────────────────────────────────
  if (step === "form") return wrap(
    <>
      <button onClick={() => setStep("slot")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
      <p style={S.label}>Schritt 4 — Deine Angaben</p>
      <h2 style={S.h2}>Buchung abschliessen</h2>
      <div style={{ ...S.card, marginBottom: "24px" }}>
        <p style={{ fontSize: "13px", color: "#A8AAB2", marginBottom: "2px" }}>{location?.name}</p>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px", color: "#FFFFFF" }}>
          {formatDate(selectedDate)} · {String(selectedSlot?.hour).padStart(2, "0")}:00 – {String((selectedSlot?.hour || 0) + 1).padStart(2, "0")}:00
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
        <div>
          <p style={{ ...S.label, marginBottom: "6px" }}>Bemerkungen</p>
          <textarea style={{ ...S.input, minHeight: "80px", resize: "vertical" as const }}
            value={form.comments}
            onChange={e => setForm(f => ({ ...f, comments: e.target.value }))}
            placeholder="Anzahl Spieler, besondere Wünsche…" />
        </div>
      </div>
      <button
        disabled={!form.firstName || !form.lastName || !form.email}
        onClick={() => setStep("confirm")}
        style={{ ...S.btnPink, opacity: (!form.firstName || !form.lastName || !form.email) ? 0.4 : 1 }}>
        Weiter zur Bestätigung →
      </button>
    </>
  );

  // ── STEP: BESTÄTIGEN ──────────────────────────────────────────────────────
  if (step === "confirm") return wrap(
    <>
      <button onClick={() => setStep("form")} style={{ ...S.btnGhost, marginBottom: "24px" }}>← Zurück</button>
      <p style={S.label}>Schritt 5 — Bestätigen</p>
      <h2 style={S.h2}>Alles korrekt?</h2>
      <div style={{ ...S.card, marginBottom: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
        {[
          { label: "Standort",  value: location?.name || "" },
          { label: "Datum",     value: formatDate(selectedDate) },
          { label: "Zeit",      value: `${String(selectedSlot?.hour).padStart(2, "0")}:00 – ${String((selectedSlot?.hour || 0) + 1).padStart(2, "0")}:00` },
          { label: "Name",      value: `${form.firstName} ${form.lastName}` },
          { label: "E-Mail",    value: form.email },
          ...(form.phone ? [{ label: "Telefon", value: form.phone }] : []),
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
            <span style={{ fontSize: "13px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", flexShrink: 0 }}>{r.label}</span>
            <span style={{ fontSize: "15px", color: "#FFFFFF", textAlign: "right" }}>{r.value}</span>
          </div>
        ))}
      </div>
      {bookingError && (
        <div style={{ background: "rgba(255,76,76,0.06)", border: "1px solid rgba(255,76,76,0.25)",
          borderRadius: "8px", padding: "14px 18px", marginBottom: "16px" }}>
          <p style={{ color: "#FF4C4C", fontSize: "14px" }}>{bookingError}</p>
        </div>
      )}
      <button onClick={submitBooking} disabled={submitting} style={{ ...S.btnPink, opacity: submitting ? 0.6 : 1 }}>
        {submitting ? "Buchung wird gespeichert…" : "Jetzt verbindlich buchen →"}
      </button>
    </>
  );

  // ── STEP: DONE ────────────────────────────────────────────────────────────
  if (step === "done") return wrap(
    <div style={{ textAlign: "center", paddingTop: "40px" }}>
      <div style={{ width: "72px", height: "72px", borderRadius: "50%",
        background: "rgba(31,209,196,0.1)", border: "2px solid #1FD1C4",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 24px", fontSize: "32px" }}>✓</div>
      <h2 style={{ ...S.h2, textAlign: "center" }}>Buchung bestätigt!</h2>
      <p style={{ fontSize: "16px", color: "#A8AAB2", marginBottom: "8px" }}>Buchungsnummer: <strong style={{ color: "#FFFFFF" }}>#{bookingRef}</strong></p>
      <p style={{ fontSize: "15px", color: "#A8AAB2", marginBottom: "32px" }}>
        Eine Bestätigung wurde an <strong style={{ color: "#FFFFFF" }}>{form.email}</strong> gesendet.
      </p>
      <div style={{ ...S.card, textAlign: "left", marginBottom: "32px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { label: "Standort", value: location?.name || "" },
          { label: "Datum",    value: formatDate(selectedDate) },
          { label: "Zeit",     value: `${String(selectedSlot?.hour).padStart(2, "0")}:00 – ${String((selectedSlot?.hour || 0) + 1).padStart(2, "0")}:00` },
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "13px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase" }}>{r.label}</span>
            <span style={{ fontSize: "15px", color: "#FFFFFF" }}>{r.value}</span>
          </div>
        ))}
      </div>
      <button onClick={() => { setStep("location"); setLocation(null); setSelectedSlot(null); setForm({ firstName: "", lastName: "", email: "", phone: "", comments: "" }); setBookingRef(""); }}
        style={S.btnGhost}>Neue Buchung</button>
    </div>
  );

  return null;
}
