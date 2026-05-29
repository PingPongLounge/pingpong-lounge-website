"use client";

import { useState } from "react";

// ─── PLANYO RESOURCE IDs PRO STANDORT ────────────────────────────────────────
// Trage hier die Planyo Resource-IDs ein sobald verfügbar.
// Zu finden im Planyo-Dashboard unter "Meine Ressourcen" → ID-Spalte.
const PLANYO_IDS: Record<string, string> = {
  oerlikon:    "142166", // Aktive Ressource — weitere IDs pro Standort noch zu ergänzen
  langstrasse: "142166", // Temporär gleiche ID bis separate Ressourcen angelegt
  glattbrugg:  "142166",
  basel:       "142166",
  luzern:      "142166",
  stgallen:    "142166",
};

// Planyo Account-ID (gemeinsam für alle Standorte, falls gleicher Account)
const PLANYO_ACCOUNT_ID = ""; // z.B. "ppl-schweiz"

// ─── STANDORTE ───────────────────────────────────────────────────────────────
const locations = [
  { id: "oerlikon",    name: "Oerlikon",    city: "Zürich",     tables: 7, flagship: true },
  { id: "langstrasse", name: "Langstrasse", city: "Zürich",     tables: 5 },
  { id: "glattbrugg",  name: "Glattbrugg",  city: "Opfikon",    tables: 9, tag: "24/7" },
  { id: "basel",       name: "Basel",       city: "Basel",      tables: 5 },
  { id: "luzern",      name: "Luzern",      city: "Kriens",     tables: 6 },
  { id: "stgallen",    name: "St. Gallen",  city: "St. Gallen", tables: 4 },
];

const pricing = [
  { label: "30 Minuten", price: "CHF 15", note: "Pro Tisch" },
  { label: "1 Stunde",   price: "CHF 25", note: "Pro Tisch" },
  { label: "Happy Hour", price: "CHF 15", note: "17–18 Uhr, 1h" },
  { label: "Ganzer Abend", price: "CHF 150", note: "Ab Öffnung bis Schluss" },
];

// ─── PLANYO WIDGET COMPONENT ─────────────────────────────────────────────────
function PlanyoWidget({ locationId }: { locationId: string }) {
  const resourceId = PLANYO_IDS[locationId];
  const loc = locations.find(l => l.id === locationId);

  // Noch keine ID konfiguriert → Placeholder
  if (!resourceId) {
    return (
      <div style={{
        background: "#15161A",
        border: "1px solid #26282E",
        borderRadius: "12px",
        padding: "48px 32px",
        textAlign: "center",
        minHeight: "420px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}>
        <div style={{
          width: "56px", height: "56px", borderRadius: "50%",
          background: "rgba(255,0,200,0.1)",
          border: "1px solid rgba(255,0,200,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "24px",
        }}>🏓</div>
        <p style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "20px", color: "#FFFFFF",
          textTransform: "uppercase", letterSpacing: "-0.01em",
        }}>
          {loc?.name} — Buchung
        </p>
        <p style={{ fontSize: "15px", color: "#A8AAB2", maxWidth: "380px", lineHeight: 1.6 }}>
          Planyo Resource-ID für <strong style={{ color: "#FFFFFF" }}>{loc?.name}</strong> noch nicht konfiguriert.
          Trage die ID in <code style={{ background: "#26282E", padding: "2px 8px", borderRadius: "4px", fontSize: "13px" }}>PLANYO_IDS</code> ein.
        </p>
        <div style={{
          background: "#0A0A0C",
          border: "1px solid #26282E",
          borderRadius: "8px",
          padding: "14px 20px",
          marginTop: "8px",
        }}>
          <p style={{ fontSize: "13px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Planyo-ID eintragen</p>
          <code style={{ fontSize: "13px", color: "#FF00C8" }}>
            {locationId}: &quot;DEINE_RESOURCE_ID&quot;
          </code>
        </div>
      </div>
    );
  }

  // Planyo iFrame mit Resource-ID
  const planyoUrl = PLANYO_ACCOUNT_ID
    ? `https://www.planyo.com/booking.php?resource_id=${resourceId}&mode=2&account=${PLANYO_ACCOUNT_ID}&lang=de`
    : `https://www.planyo.com/booking.php?resource_id=${resourceId}&mode=2&lang=de`;

  return (
    <div style={{
      borderRadius: "12px",
      overflow: "hidden",
      border: "1px solid #26282E",
      background: "#15161A",
      minHeight: "600px",
    }}>
      <iframe
        src={planyoUrl}
        style={{
          width: "100%",
          minHeight: "600px",
          border: "none",
          display: "block",
        }}
        title={`Tisch buchen — ${loc?.name}`}
        loading="lazy"
      />
    </div>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function BuchenPreviewPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedLoc = locations.find(l => l.id === selected);

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0C", color: "#FFFFFF" }}>

      {/* ── HEADER ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(10,10,12,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #26282E",
        padding: "0 24px",
        height: "56px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-pingpong-lounge-white.svg" alt="PPL" style={{ height: "22px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{
            fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.14em",
            color: "#FF00C8", background: "rgba(255,0,200,0.1)",
            border: "1px solid rgba(255,0,200,0.3)",
            borderRadius: "4px", padding: "3px 10px",
          }}>Preview</span>
          <span style={{ fontSize: "12px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Nicht öffentlich
          </span>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{
        padding: "64px 24px 48px",
        maxWidth: "900px", margin: "0 auto",
        borderBottom: "1px solid #26282E",
      }}>
        <p style={{
          fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.2em",
          color: "#FF00C8", marginBottom: "12px",
        }}>Online · Sofort verfügbar</p>
        <h1 style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "clamp(40px, 7vw, 72px)",
          letterSpacing: "-0.02em", lineHeight: 0.92,
          color: "#FFFFFF", textTransform: "uppercase",
          marginBottom: "20px",
        }}>
          Tisch<br />buchen.
        </h1>
        <p style={{ fontSize: "17px", color: "#A8AAB2", lineHeight: 1.65, maxWidth: "480px" }}>
          6 Standorte, sofortige Bestätigung per E-Mail — in unter einer Minute.
        </p>
      </section>

      {/* ── PREISE ── */}
      <section style={{ padding: "48px 24px", maxWidth: "900px", margin: "0 auto", borderBottom: "1px solid #26282E" }}>
        <p style={{
          fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.16em",
          color: "#A8AAB2", marginBottom: "20px",
        }}>Preise</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px" }}>
          {pricing.map(p => (
            <div key={p.label} style={{
              background: "#15161A", border: "1px solid #26282E",
              borderRadius: "10px", padding: "20px",
            }}>
              <p style={{
                fontFamily: "var(--font-display)", fontWeight: 900,
                fontSize: "26px", color: "#FF00C8",
                letterSpacing: "-0.02em", marginBottom: "4px",
              }}>{p.price}</p>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px", color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>{p.label}</p>
              <p style={{ fontSize: "13px", color: "#555760" }}>{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── STANDORT WÄHLEN ── */}
      <section style={{ padding: "48px 24px", maxWidth: "900px", margin: "0 auto" }}>
        <p style={{
          fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.16em",
          color: "#A8AAB2", marginBottom: "8px",
        }}>Schritt 1</p>
        <h2 style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "clamp(22px, 3vw, 32px)", color: "#FFFFFF",
          textTransform: "uppercase", letterSpacing: "-0.01em",
          marginBottom: "24px",
        }}>Standort wählen</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "10px", marginBottom: "48px" }}>
          {locations.map(loc => (
            <button
              key={loc.id}
              onClick={() => setSelected(loc.id === selected ? null : loc.id)}
              style={{
                background: selected === loc.id ? "rgba(255,0,200,0.08)" : "#15161A",
                border: `1.5px solid ${selected === loc.id ? "#FF00C8" : "#26282E"}`,
                borderRadius: "10px",
                padding: "16px 12px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
                position: "relative",
              }}
            >
              {loc.flagship && (
                <span style={{
                  position: "absolute", top: "8px", right: "8px",
                  fontSize: "8px", fontFamily: "var(--font-display)", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.1em",
                  color: "#FF00C8", background: "rgba(255,0,200,0.12)",
                  border: "1px solid rgba(255,0,200,0.3)",
                  borderRadius: "3px", padding: "1px 5px",
                }}>Flagship</span>
              )}
              {loc.tag && (
                <span style={{
                  position: "absolute", top: "8px", right: "8px",
                  fontSize: "8px", fontFamily: "var(--font-display)", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.1em",
                  color: "#39FF14", background: "rgba(57,255,20,0.08)",
                  border: "1px solid rgba(57,255,20,0.3)",
                  borderRadius: "3px", padding: "1px 5px",
                }}>{loc.tag}</span>
              )}
              <p style={{
                fontFamily: "var(--font-display)", fontWeight: 900,
                fontSize: "14px", color: selected === loc.id ? "#FF00C8" : "#FFFFFF",
                textTransform: "uppercase", letterSpacing: "0.02em",
                marginBottom: "2px", marginTop: "4px",
              }}>{loc.name}</p>
              <p style={{ fontSize: "12px", color: "#555760" }}>{loc.city}</p>
              <p style={{ fontSize: "11px", color: "#34373F", marginTop: "8px" }}>{loc.tables} Tische</p>
            </button>
          ))}
        </div>

        {/* ── BOOKING WIDGET ── */}
        {selected ? (
          <div>
            <p style={{
              fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.16em",
              color: "#A8AAB2", marginBottom: "8px",
            }}>Schritt 2</p>
            <h2 style={{
              fontFamily: "var(--font-display)", fontWeight: 900,
              fontSize: "clamp(22px, 3vw, 32px)", color: "#FFFFFF",
              textTransform: "uppercase", letterSpacing: "-0.01em",
              marginBottom: "24px",
            }}>Datum & Zeit — {selectedLoc?.name}</h2>
            <PlanyoWidget locationId={selected} />
          </div>
        ) : (
          <div style={{
            background: "#15161A",
            border: "1px dashed #26282E",
            borderRadius: "12px",
            padding: "48px 32px",
            textAlign: "center",
            minHeight: "200px",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: "12px",
          }}>
            <p style={{ fontSize: "32px" }}>👆</p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "18px", color: "#FFFFFF", textTransform: "uppercase" }}>
              Standort auswählen
            </p>
            <p style={{ fontSize: "15px", color: "#555760" }}>
              Wähle oben einen Standort um die Buchungsmaske zu öffnen.
            </p>
          </div>
        )}
      </section>

      {/* ── FOOTER NOTE ── */}
      <div style={{
        padding: "32px 24px",
        borderTop: "1px solid #26282E",
        textAlign: "center",
        maxWidth: "900px", margin: "0 auto",
      }}>
        <p style={{ fontSize: "13px", color: "#34373F", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          PREVIEW — Nicht öffentlich · pingponglounge.ch
        </p>
      </div>
    </div>
  );
}
