"use client";

import { useState } from "react";
import Link from "next/link";

const packages = [
  {
    id: "classic",
    name: "Classic",
    desc: "Tische, Schläger, Bälle — einfach spielen.",
    pricePerPerson: 25,
    includes: ["Tischmiete (2h)", "Schläger & Bälle", "Moderierter Einstieg"],
    minPersons: 10,
  },
  {
    id: "premium",
    name: "Premium",
    desc: "Mit Turnier, Apéro und Show-Match.",
    pricePerPerson: 45,
    includes: ["Tischmiete (3h)", "Schläger & Bälle", "Mini-Turnier", "Apéro-Buffet", "Getränke-Paket"],
    minPersons: 10,
  },
  {
    id: "vip",
    name: "VIP",
    desc: "Das Rundum-Sorglos-Paket für grosse Gruppen.",
    pricePerPerson: 75,
    includes: ["Tischmiete (4h)", "Schläger & Bälle", "Mini-Turnier", "Show-Match mit Profi", "Dinner-Buffet", "Getränke-Paket", "Branded Schläger"],
    minPersons: 20,
  },
];

export default function EventsPage() {
  const [persons, setPersons] = useState(20);
  const [selectedPkg, setSelectedPkg] = useState("premium");

  const pkg = packages.find((p) => p.id === selectedPkg)!;
  const total = Math.max(persons, pkg.minPersons) * pkg.pricePerPerson;

  return (
    <>
      {/* Hero */}
      <section
        className="pt-16 pb-12 px-4 sm:px-6 max-w-7xl mx-auto"
        style={{ borderBottom: "1px solid #26282E" }}
      >
        <p className="eyebrow mb-3">Für Teams & Firmen</p>
        <h1
          className="font-display font-black text-cream uppercase"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          Events &<br />
          Teamevents.
        </h1>
        <p className="text-cream-muted mt-4 max-w-lg" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          Firmenanlässe, Team-Building, Geburtstage, Turniere. 10–200 Personen.
          An allen 6 Standorten möglich.
        </p>
      </section>

      {/* Price Calculator */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <p className="eyebrow mb-3">Sofort-Kalkulation</p>
        <h2
          className="font-display font-black text-cream uppercase mb-10"
          style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
        >
          Preisrechner
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Controls */}
          <div className="flex flex-col gap-6">

            {/* Package select */}
            <div>
              <label
                className="font-display font-bold text-grey uppercase mb-3 block"
                style={{ fontSize: "10px", letterSpacing: "0.14em" }}
              >
                Paket wählen
              </label>
              <div className="flex flex-col gap-2">
                {packages.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPkg(p.id)}
                    className="text-left p-4 transition-all"
                    style={{
                      background: selectedPkg === p.id ? "#1C1E23" : "#15161A",
                      border: `1px solid ${selectedPkg === p.id ? "rgba(255,255,255,0.2)" : "#26282E"}`,
                      borderRadius: "8px",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-cream uppercase" style={{ fontSize: "14px" }}>
                        {p.name}
                      </span>
                      <span className="font-display font-bold text-cream-muted" style={{ fontSize: "13px" }}>
                        CHF {p.pricePerPerson} / Person
                      </span>
                    </div>
                    <p className="text-grey mt-1" style={{ fontSize: "12px" }}>{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Persons slider */}
            <div>
              <label
                className="font-display font-bold text-grey uppercase mb-3 flex justify-between"
                style={{ fontSize: "10px", letterSpacing: "0.14em" }}
              >
                <span>Anzahl Personen</span>
                <span className="text-cream">{persons} Personen</span>
              </label>
              <input
                type="range"
                min={10}
                max={200}
                step={5}
                value={persons}
                onChange={(e) => setPersons(Number(e.target.value))}
                className="w-full"
                style={{ accentColor: "#F5F1E8" }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-grey" style={{ fontSize: "11px" }}>10</span>
                <span className="text-grey" style={{ fontSize: "11px" }}>200</span>
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div
            className="p-8 flex flex-col justify-between"
            style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
          >
            <div>
              <p className="eyebrow mb-2">Dein Angebot</p>
              <div
                className="font-display font-black text-cream mb-1"
                style={{ fontSize: "48px", letterSpacing: "-0.03em", lineHeight: 1 }}
              >
                CHF {total.toLocaleString("de-CH")}
              </div>
              <p className="text-grey mb-6" style={{ fontSize: "13px" }}>
                {Math.max(persons, pkg.minPersons)} Personen × CHF {pkg.pricePerPerson} / {pkg.name}-Paket
              </p>

              <div className="flex flex-col gap-2 mb-8">
                {pkg.includes.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-cream-muted" style={{ fontSize: "14px" }}>—</span>
                    <span className="text-cream-muted text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/kontakt"
                className="btn btn-pink text-center"
                style={{ fontSize: "14px", padding: "14px 24px" }}
              >
                Anfrage senden →
              </Link>
              <p className="text-grey text-center" style={{ fontSize: "12px" }}>
                Wir melden uns innerhalb von 24h
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderTop: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Inklusive</p>
          <h2
            className="font-display font-black text-cream uppercase mb-10"
            style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
          >
            Was wir bieten
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "6 Standorte", desc: "Zürich, Basel, Luzern, St. Gallen — überall möglich." },
              { title: "10 – 200 Personen", desc: "Kleine Teams bis grosse Firmen-Anlässe." },
              { title: "Professionelle Moderation", desc: "Unser Team sorgt für reibungslosen Ablauf und gute Stimmung." },
              { title: "Turniere & Show-Match", desc: "Mini-Turnier für alle, oder Show-Match mit Ex-Schweizer Meister." },
              { title: "Catering", desc: "Apéro, Buffet, Getränke-Pakete — alles aus einer Hand." },
              { title: "Branded Equipment", desc: "Schläger und Bälle mit eurem Firmenlogo auf Anfrage." },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <h3
                  className="font-display font-bold text-cream uppercase mb-2"
                  style={{ fontSize: "14px", letterSpacing: "0.02em" }}
                >
                  {item.title}
                </h3>
                <p className="text-grey text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 text-center">
        <div className="max-w-lg mx-auto">
          <p className="eyebrow mb-4 flex justify-center">Bereit?</p>
          <h2
            className="font-display font-black text-cream uppercase mb-6"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Euer Event wartet.
          </h2>
          <p className="text-grey mb-8" style={{ fontSize: "15px" }}>
            Sende uns eine Anfrage — wir melden uns innerhalb von 24 Stunden.
          </p>
          <Link
            href="/kontakt"
            className="btn btn-pink"
            style={{ fontSize: "15px", padding: "16px 36px" }}
          >
            Anfrage senden
          </Link>
        </div>
      </section>
    </>
  );
}
