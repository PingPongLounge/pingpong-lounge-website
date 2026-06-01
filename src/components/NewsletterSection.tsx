"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("idle");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="py-16 px-4 sm:px-6 relative overflow-hidden"
      style={{ borderBottom: "1px solid #26282E", background: "#0D0D10" }}
    >
      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(122,60,255,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto text-center">
        <p className="eyebrow mb-3">Immer up to date</p>
        <h2
          className="font-display font-black text-cream uppercase mb-3"
          style={{ fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Newsletter
        </h2>
        <p className="text-cream-muted mb-8" style={{ fontSize: "14px", lineHeight: 1.65 }}>
          Neue Turniere, Liga-Updates, Events &amp; Angebote — direkt in dein Postfach.
        </p>

        {status === "success" ? (
          <div
            className="font-display font-bold text-cream"
            style={{
              fontSize: "14px",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              background: "rgba(31,209,196,0.1)",
              border: "1px solid rgba(31,209,196,0.35)",
              borderRadius: "8px",
              padding: "16px 24px",
              color: "#1FD1C4",
            }}
          >
            ✓ &nbsp;Angemeldet — willkommen an Bord!
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
            style={{ maxWidth: "480px", margin: "0 auto" }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="deine@email.ch"
              required
              className="flex-1 text-cream placeholder-grey"
              style={{
                background: "#15161A",
                border: "1px solid #34373F",
                borderRadius: "6px",
                padding: "12px 16px",
                fontSize: "14px",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                outline: "none",
                transition: "border-color 0.15s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.3)")}
              onBlur={(e) => (e.target.style.borderColor = "#34373F")}
            />
            <button
              type="submit"
              className="btn btn-pink"
              style={{ fontSize: "13px", padding: "12px 24px", flexShrink: 0, opacity: status === "loading" ? 0.6 : 1 }}
              disabled={status === "loading"}
            >
              {status === "loading" ? "…" : "Anmelden"}
            </button>
          </form>
        )}

        <p className="text-grey mt-4" style={{ fontSize: "11px" }}>
          Kein Spam. Jederzeit abmeldbar.
        </p>
      </div>
    </section>
  );
}
