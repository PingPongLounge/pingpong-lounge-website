"use client";

// EversportsWidget — Eversports Buchungs-Widget einbetten.
//
// Unterstützt zwei Modi:
// 1. Platzbuchungswidget (iframe) — widgetUrl: "https://www.eversports.ch/widget/w/5a5zxf"
//    → Glattbrugg aktuell, Court Booking Widget, bleibt laut Eversports dauerhaft verfügbar
// 2. Neues Widget (JS) — widgetId: "abc123"
//    → Eversports Manager → Settings → Widgets [NEU]
// 3. Fallback-Button — wenn nichts konfiguriert

import Script from "next/script";

interface EversportsWidgetProps {
  widgetUrl?: string;   // Platzbuchungswidget iframe URL
  widgetId?: string;    // Neues Widget ID
  bookingUrl?: string;  // Fallback-Button URL
  locationName?: string;
}

export default function EversportsWidget({
  widgetUrl,
  widgetId,
  bookingUrl,
  locationName,
}: EversportsWidgetProps) {

  // Modus 1: Platzbuchungswidget via iframe
  if (widgetUrl) {
    return (
      <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid #26282E" }}>
        <iframe
          src={widgetUrl}
          width="100%"
          height="680"
          frameBorder="0"
          scrolling="auto"
          title={`Online Buchung — Ping Pong Lounge ${locationName ?? ""}`}
          loading="lazy"
          allow="payment"
          style={{ display: "block", background: "#000" }}
        />
      </div>
    );
  }

  // Modus 2: Neues Eversports Widget (JS-basiert, kein iframe)
  if (widgetId) {
    return (
      <>
        <Script
          src="https://widget-static.eversports.io/loader.js"
          type="module"
          strategy="lazyOnload"
        />
        <div
          data-eversports-widget-id={widgetId}
          style={{ minHeight: "400px", borderRadius: "8px", overflow: "hidden" }}
        />
        {bookingUrl && (
          <p className="text-grey mt-3 text-center" style={{ fontSize: "12px" }}>
            Oder direkt auf{" "}
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer"
              className="text-cream-muted hover:text-cream transition-colors">
              Eversports buchen →
            </a>
          </p>
        )}
      </>
    );
  }

  // Modus 3: Fallback-Button (Widget noch nicht konfiguriert)
  return (
    <div style={{ background: "#15161A", border: "1px solid #26282E",
      borderRadius: "8px", padding: "28px 24px", textAlign: "center" }}>
      <p className="font-display font-bold text-cream uppercase mb-2"
        style={{ fontSize: "12px", letterSpacing: "0.1em" }}>
        Online-Buchung
      </p>
      <p className="text-grey mb-6" style={{ fontSize: "14px", lineHeight: 1.6 }}>
        {locationName ?? "Dieser Standort"} nutzt Eversports für die Online-Buchung.
      </p>
      <a href={bookingUrl ?? "https://www.eversports.ch"} target="_blank"
        rel="noopener noreferrer" className="btn btn-pink"
        style={{ fontSize: "14px", padding: "12px 24px" }}>
        Auf Eversports buchen →
      </a>
      <p className="text-grey mt-4" style={{ fontSize: "11px" }}>
        Zahlung via Kreditkarte & mehr
      </p>
    </div>
  );
}
