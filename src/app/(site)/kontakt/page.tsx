"use client";

import { useState } from "react";
import { locations } from "@/data/locations";

export default function KontaktPage() {
  const [topic, setTopic] = useState("general");
  const [sent, setSent] = useState(false);

  const topics = [
    { id: "general", label: "Allgemeine Anfrage" },
    { id: "event", label: "Teamevent / Firmenanlass" },
    { id: "liga", label: "Liga Warteliste" },
    { id: "opengame", label: "Find a Match Warteliste" },
    { id: "other", label: "Anderes" },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto" style={{ borderBottom: "1px solid #26282E" }}>
        <p className="eyebrow mb-3">Meld dich</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Kontakt.
        </h1>
        <p className="text-cream-muted mt-4 max-w-md" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          Fragen, Teamevents, Liga, Find a Match — wir melden uns innerhalb von 24 Stunden.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div
                className="p-10 text-center"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <div className="font-display font-black text-cream uppercase mb-3" style={{ fontSize: "24px" }}>
                  Danke!
                </div>
                <p className="text-cream-muted">Wir haben deine Nachricht erhalten und melden uns innerhalb von 24 Stunden.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Topic */}
                <div>
                  <label className="font-display font-bold text-grey uppercase mb-3 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                    Betreff
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTopic(t.id)}
                        className="font-display font-bold transition-colors"
                        style={{
                          fontSize: "11px",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          padding: "7px 14px",
                          borderRadius: "6px",
                          border: `1px solid ${topic === t.id ? "rgba(255,255,255,0.3)" : "#26282E"}`,
                          background: topic === t.id ? "#1C1E23" : "transparent",
                          color: topic === t.id ? "#F5F1E8" : "#7E8088",
                        }}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-display font-bold text-grey uppercase mb-2 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Dein Name"
                      className="w-full text-cream placeholder:text-grey outline-none"
                      style={{
                        background: "#15161A",
                        border: "1px solid #26282E",
                        borderRadius: "6px",
                        padding: "12px 14px",
                        fontSize: "14px",
                      }}
                    />
                  </div>
                  <div>
                    <label className="font-display font-bold text-grey uppercase mb-2 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                      E-Mail *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="deine@email.ch"
                      className="w-full text-cream placeholder:text-grey outline-none"
                      style={{
                        background: "#15161A",
                        border: "1px solid #26282E",
                        borderRadius: "6px",
                        padding: "12px 14px",
                        fontSize: "14px",
                      }}
                    />
                  </div>
                </div>

                {/* Company (if event) */}
                {topic === "event" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-display font-bold text-grey uppercase mb-2 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                        Firma
                      </label>
                      <input
                        type="text"
                        placeholder="Firmenname"
                        className="w-full text-cream placeholder:text-grey outline-none"
                        style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px", padding: "12px 14px", fontSize: "14px" }}
                      />
                    </div>
                    <div>
                      <label className="font-display font-bold text-grey uppercase mb-2 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                        Anzahl Personen
                      </label>
                      <input
                        type="number"
                        placeholder="z.B. 30"
                        min={10}
                        className="w-full text-cream placeholder:text-grey outline-none"
                        style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "6px", padding: "12px 14px", fontSize: "14px" }}
                      />
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="font-display font-bold text-grey uppercase mb-2 block" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                    Nachricht *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Deine Nachricht..."
                    className="w-full text-cream placeholder:text-grey outline-none resize-none"
                    style={{
                      background: "#15161A",
                      border: "1px solid #26282E",
                      borderRadius: "6px",
                      padding: "12px 14px",
                      fontSize: "14px",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-pink self-start"
                  style={{ fontSize: "14px", padding: "14px 32px" }}
                >
                  Absenden →
                </button>
              </form>
            )}
          </div>

          {/* Right: Info */}
          <div className="flex flex-col gap-4">
            <div className="p-5" style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}>
              <h3 className="font-display font-bold text-grey uppercase mb-3" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                E-Mail
              </h3>
              <a href="mailto:info@pingponglounge.ch" className="text-cream-muted hover:text-cream transition-colors text-sm">
                info@pingponglounge.ch
              </a>
            </div>

            <div className="p-5" style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}>
              <h3 className="font-display font-bold text-grey uppercase mb-3" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                WhatsApp
              </h3>
              <a href="https://wa.me/41795505456" className="text-cream-muted hover:text-cream transition-colors text-sm">
                +41 79 550 54 56
              </a>
            </div>

            <div className="p-5" style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}>
              <h3 className="font-display font-bold text-grey uppercase mb-3" style={{ fontSize: "10px", letterSpacing: "0.14em" }}>
                Standorte
              </h3>
              <div className="flex flex-col gap-2">
                {locations.map((loc) => (
                  <div key={loc.slug} className="flex justify-between text-sm">
                    <span className="text-cream-muted">{loc.name}</span>
                    <span className="text-grey">{loc.city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
