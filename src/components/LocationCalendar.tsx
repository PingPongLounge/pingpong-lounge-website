"use client";

// LocationCalendar — spiegelt Planyo live für einen Standort.
//
// Zeigt pro Tag:
//   🟢 Geöffnet       — basierend auf Öffnungstagen (openDays)
//   ⚫ Geschlossen     — kein Öffnungstag
//   🩷 Open Game       — Planyo Resource-Typ "open-game"
//   🟡 Privatanlass    — Planyo Resource-Typ "private"
//   🩵 Event / Turnier — Planyo Resource-Typ "event"
//
// Daten: GET /api/planyo?method=location_calendar&slug=...&year=...&month=...

import { useState, useEffect } from "react";

type EventType = "open-game" | "private" | "event";

interface CalendarData {
  days: Record<string, EventType[]>;
  openDays: number[];
}

const EVENT_CONFIG: Record<EventType, { label: string; color: string; bg: string; border: string }> = {
  "open-game": { label: "Open Game",    color: "#FF00C8", bg: "rgba(255,0,200,0.12)",  border: "rgba(255,0,200,0.45)" },
  "private":   { label: "Privatanlass", color: "#FFB800", bg: "rgba(255,184,0,0.12)",  border: "rgba(255,184,0,0.45)" },
  "event":     { label: "Event",        color: "#1FD1C4", bg: "rgba(31,209,196,0.12)", border: "rgba(31,209,196,0.45)" },
};

const DOW_LABELS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function LocationCalendar({ slug }: { slug: string }) {
  const now = new Date();
  const [year,  setYear]  = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1); // 1-based
  const [data,  setData]  = useState<CalendarData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`/api/planyo?method=location_calendar&slug=${slug}&year=${year}&month=${month}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) setError(d.error);
        else setData(d);
      })
      .catch(() => setError("Kalender konnte nicht geladen werden."))
      .finally(() => setLoading(false));
  }, [slug, year, month]);

  function prevMonth() {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  const monthLabel = new Date(year, month - 1, 1)
    .toLocaleDateString("de-CH", { month: "long", year: "numeric" });

  // Kalender-Grid bauen
  const firstDow = new Date(year, month - 1, 1).getDay(); // 0=So
  const startOffset = (firstDow + 6) % 7; // Mo-first
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const todayStr = now.toISOString().split("T")[0];

  function getDayStyle(day: number | null): {
    bg: string; border: string; textColor: string;
    events: EventType[]; isOpen: boolean; isToday: boolean; isPast: boolean;
  } {
    if (!day) return { bg: "transparent", border: "transparent", textColor: "transparent", events: [], isOpen: false, isToday: false, isPast: false };

    const dateStr = isoDate(year, month, day);
    const d = new Date(year, month - 1, day);
    const dow = d.getDay(); // 0=So...6=Sa
    const isToday = dateStr === todayStr;
    const isPast  = dateStr < todayStr;
    const isOpen  = data ? data.openDays.includes(dow) : false;
    const events  = (data?.days[dateStr] || []) as EventType[];

    // Priorität: private > event > open-game > open > closed
    if (events.includes("private")) {
      const cfg = EVENT_CONFIG["private"];
      return { bg: cfg.bg, border: cfg.border, textColor: cfg.color, events, isOpen, isToday, isPast };
    }
    if (events.includes("event")) {
      const cfg = EVENT_CONFIG["event"];
      return { bg: cfg.bg, border: cfg.border, textColor: cfg.color, events, isOpen, isToday, isPast };
    }
    if (events.includes("open-game")) {
      const cfg = EVENT_CONFIG["open-game"];
      return { bg: cfg.bg, border: cfg.border, textColor: cfg.color, events, isOpen, isToday, isPast };
    }
    if (isOpen) {
      return {
        bg: isToday ? "rgba(245,241,232,0.08)" : "#15161A",
        border: isToday ? "#F5F1E8" : "#26282E",
        textColor: "#F5F1E8",
        events, isOpen, isToday, isPast,
      };
    }
    // Geschlossen
    return { bg: "transparent", border: "transparent", textColor: "#34373F", events, isOpen, isToday, isPast };
  }

  return (
    <div style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px", padding: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "13px",
          textTransform: "uppercase", letterSpacing: "0.1em", color: "#A8AAB2", margin: 0 }}>
          Kalender
        </h3>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button onClick={prevMonth} aria-label="Vorheriger Monat"
            style={{ background: "#1C1E23", border: "1px solid #26282E", borderRadius: "6px",
              width: "28px", height: "28px", color: "#F5F1E8", cursor: "pointer", fontSize: "14px",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
            ‹
          </button>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px",
            color: "#F5F1E8", textTransform: "uppercase", minWidth: "130px", textAlign: "center" }}>
            {monthLabel}
          </span>
          <button onClick={nextMonth} aria-label="Nächster Monat"
            style={{ background: "#1C1E23", border: "1px solid #26282E", borderRadius: "6px",
              width: "28px", height: "28px", color: "#F5F1E8", cursor: "pointer", fontSize: "14px",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
            ›
          </button>
        </div>
      </div>

      {/* Wochentage */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "3px", marginBottom: "3px" }}>
        {DOW_LABELS.map(d => (
          <div key={d} style={{ textAlign: "center", fontSize: "10px", fontFamily: "var(--font-display)",
            fontWeight: 700, color: "#34373F", textTransform: "uppercase", padding: "4px 0" }}>
            {d}
          </div>
        ))}
      </div>

      {/* Loading / Error */}
      {loading && (
        <div style={{ textAlign: "center", padding: "32px 0", color: "#555760", fontSize: "13px" }}>
          <div style={{ width: "24px", height: "24px", borderRadius: "50%",
            border: "2px solid #26282E", borderTopColor: "#FF00C8",
            margin: "0 auto 8px", animation: "cal-spin 0.8s linear infinite" }} />
          <style>{`@keyframes cal-spin { to { transform: rotate(360deg); } }`}</style>
          Wird geladen…
        </div>
      )}

      {error && (
        <div style={{ textAlign: "center", padding: "24px 0", color: "#FF4C4C", fontSize: "13px" }}>
          {error}
        </div>
      )}

      {/* Grid */}
      {!loading && !error && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "3px" }}>
          {cells.map((day, i) => {
            const s = getDayStyle(day);
            return (
              <div key={i} style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                borderRadius: "6px",
                minHeight: "40px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "2px",
                opacity: s.isPast && day ? 0.45 : 1,
              }}>
                {day && (
                  <>
                    <span style={{ fontSize: "12px", fontFamily: "var(--font-display)",
                      fontWeight: 700, color: s.textColor, lineHeight: 1 }}>
                      {day}
                    </span>
                    {/* Event-Dots */}
                    {s.events.length > 0 && (
                      <div style={{ display: "flex", gap: "2px" }}>
                        {s.events.map(evt => (
                          <div key={evt} style={{
                            width: "4px", height: "4px", borderRadius: "50%",
                            background: EVENT_CONFIG[evt].color,
                          }} />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Legende */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px",
        paddingTop: "12px", borderTop: "1px solid #26282E" }}>
        {[
          { color: "#F5F1E8", bg: "#15161A",               border: "#26282E",               label: "Geöffnet" },
          { color: "#34373F", bg: "transparent",            border: "transparent",           label: "Geschlossen" },
          ...Object.entries(EVENT_CONFIG).map(([, cfg]) => ({
            color: cfg.color, bg: cfg.bg, border: cfg.border, label: cfg.label,
          })),
        ].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "3px",
              background: l.bg, border: `1px solid ${l.border}`, flexShrink: 0 }} />
            <span style={{ fontSize: "10px", color: "#A8AAB2",
              fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.06em" }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
