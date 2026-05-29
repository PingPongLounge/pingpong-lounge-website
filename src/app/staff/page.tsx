"use client";

import { useState, useEffect } from "react";

const STAFF_PIN = "PPL2025";

// ─── EMAILJS CONFIG ──────────────────────────────────────────────────────────
// Fülle diese Werte aus nachdem du EmailJS eingerichtet hast (emailjs.com)
const EMAILJS_SERVICE_ID  = "service_1j096zp";
const EMAILJS_TEMPLATE_ID = "template_luvxw6h";
const EMAILJS_PUBLIC_KEY  = "0hyA3ptSbpVbR96AU";

async function sendLoginNotification(name: string) {
  try {
    await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id:      EMAILJS_SERVICE_ID,
        template_id:     EMAILJS_TEMPLATE_ID,
        user_id:         EMAILJS_PUBLIC_KEY,
        template_params: {
          staff_name: name,
          name:       name,
          email:      "noreply@pingponglounge.ch",
          login_date: new Date().toLocaleDateString("de-CH", { day: "2-digit", month: "2-digit", year: "numeric" }),
          login_time: new Date().toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" }),
        },
      }),
    });
  } catch {
    // Stilles Fehlschlagen — Login wird trotzdem gewährt
  }
}

// ─── NAV STRUCTURE ──────────────────────────────────────────────────────────
const nav = [
  {
    group: "Start",
    items: [
      { id: "onboarding", label: "Onboarding" },
    ],
  },
  {
    group: "Grundlagen",
    items: [
      { id: "locations", label: "Locations" },
      { id: "eat",       label: "Eat" },
      { id: "drink",     label: "Drink" },
      { id: "play",      label: "Play" },
    ],
  },
  {
    group: "Rollen",
    items: [
      { id: "filialleiter",  label: "Filialleiter" },
      { id: "entertainer",   label: "Entertainer" },
      { id: "trainer",       label: "Trainer" },
      { id: "barmitarbeiter",label: "Barmitarbeiter" },
    ],
  },
  {
    group: "Formate",
    items: [
      { id: "trainings", label: "Trainings" },
      { id: "turnier",   label: "Turnier" },
    ],
  },
  {
    group: "Wichtiges",
    items: [
      { id: "kommunikation", label: "Kommunikation" },
      { id: "socialmedia",   label: "Social Media" },
      { id: "notfall",       label: "Notfall" },
    ],
  },
];

// ─── ONBOARDING CONFIG ──────────────────────────────────────────────────────
const ONBOARDING_ROLES = [
  {
    id: "barmitarbeiter",
    label: "Barmitarbeiter",
    emoji: "🍹",
    desc: "Bar, Service & Getränke",
    color: "#1FD1C4",
    steps: ["locations", "eat", "drink", "play", "barmitarbeiter"],
  },
  {
    id: "entertainer",
    label: "Entertainer",
    emoji: "🎤",
    desc: "Events, Moderation & Turniere",
    color: "#FF00C8",
    steps: ["locations", "eat", "drink", "play", "entertainer", "turnier"],
  },
  {
    id: "trainer",
    label: "Trainer",
    emoji: "🏓",
    desc: "Coaching & Gruppentraining",
    color: "#FF9F2E",
    steps: ["locations", "play", "trainings", "trainer"],
  },
  {
    id: "filialleiter",
    label: "Filialleiter",
    emoji: "📋",
    desc: "Operations, Team & Events",
    color: "#3FA9FF",
    steps: ["locations", "eat", "drink", "play", "filialleiter", "entertainer", "trainer", "barmitarbeiter", "trainings", "turnier"],
  },
] as const;

type OnboardingRoleId = typeof ONBOARDING_ROLES[number]["id"];

const STEP_LABELS: Record<string, string> = {
  "oerlikon-ops": "Oerlikon",
  locations: "Locations",
  eat: "Eat",
  drink: "Drink",
  play: "Play",
  barmitarbeiter: "Barmitarbeiter",
  entertainer: "Entertainer",
  trainer: "Trainer",
  filialleiter: "Filialleiter",
  trainings: "Trainings",
  turnier: "Turnier",
  kommunikation: "Kommunikation",
  socialmedia: "Social Media",
  notfall: "Notfall",
};

// allItems excludes onboarding from prev/next flow (it's the entry point, not a content step)
const allItems = nav.flatMap(g => g.items).filter(i => i.id !== "onboarding");

const styles = {
  body: { fontSize: "17px", lineHeight: 1.65, color: "#FFFFFF", marginBottom: "4px" } as React.CSSProperties,
};

// ─── LOCATIONS COMPONENTS ───────────────────────────────────────────────────

// ─── OERLIKON TO-DOs ────────────────────────────────────────────────────────
function OerlikonTodos() {
  const [open, setOpen] = useState<string | null>(null);
  const sections = [
    { id: "zugang", label: "Öffnen & Zugang", items: [
      "Zur Schlüsselbox links bei den Treppen gehen",
      "Code eingeben: 8050",
      "Schlüssel entnehmen",
      "Erste Tür öffnen — Zweite Tür öffnen",
      "Schlüssel wieder zurück in die Schlüsselbox legen",
    ]},
    { id: "licht", label: "Licht & Club", items: [
      "Beim ersten Eingang rechts: Ping Pong Lounge Schild einschalten",
      "Licht beim Computer neben dem DJ-Stand einschalten",
      "In der Fader-Unit: Master-Regler auf 100% stellen",
      "Pingpong-Lichter + Hauptschalter Spielfeldbeleuchtung einschalten",
      "WC-Lampe einschalten",
      "Cocktail-Schild einschalten",
      "Bar-Schilder und Barbeleuchtung einschalten",
    ]},
    { id: "automaten", label: "Automaten", items: [
      "Dart: hinten einschalten",
      "Dart: zusätzlich Steckdose aktivieren",
      "Flipperautomat 1: Schalter unten rechts Mitte hochstellen",
      "Flipperautomat 2: Schalter ganz unten rechts unter Spielfeld einschalten",
    ]},
    { id: "musik", label: "Musik", items: [
      "Handy beim DJ-Stand einschalten — Code: 8050",
      "Hinter dem DJ-Pult: Hauptschalter einschalten",
      "Musiksystem prüfen — Ton läuft?",
    ]},
    { id: "pingpong", label: "Ping-Pong Aufbau", items: [
      "Pingpong-Tische aus dem kleinen Raum beim Dart holen",
      "Tische aufstellen + Netze montieren",
      "Pingpong-Bälle aus dem Schrank im gleichen Raum holen",
      "Zwischen den Tischen: Hochtische platzieren",
      "Ballschalen auf den Hochtischen aufstellen",
      "Beim Eingangsbereich unter der grossen Lampe: Beerpong-Tisch aufstellen",
    ]},
    { id: "bar", label: "Bar & Küche", items: [
      "Bar vorbereiten (Speedrack, Eis, Früchte)",
      "Getränke kontrollieren und auffüllen",
      "Geschirrspüler einschalten",
      "Ofen einschalten",
      "Kasse starten — Wechselgeld prüfen",
    ]},
    { id: "closing", label: "Schichtende Standard", items: [
      "Bar aufräumen und reinigen",
      "Pingpong-Bälle einsammeln",
      "Tagesabschluss bei der Kasse (Code: 70 / 7070)",
      "Kasse abmelden + App aktualisieren (Trinkgeld)",
      "Alle Lichter ausschalten",
      "Automaten ausschalten",
      "Location abschliessen",
    ]},
    { id: "closing-fri", label: "Schichtende Freitag / Spezial", items: [
      "Alle Pingpong-Tische abbauen",
      "Netze und Zubehör versorgen",
      "Material in den Schrank räumen",
      "Tische und Schrank zurück in den Raum stellen",
      "Zwei Tische mit schwarzer Seite stehen lassen",
      "Bar komplett reinigen und aufräumen",
      "Location abschliessen",
    ]},
    { id: "extra", label: "Leergut & Kontakte", items: [
      "Leergut: dienstags rausstellen (nächste Tür nach Männer-WC) — Ansprechpartnerin Linda",
      "Karton: jede 2. Mittwoch bündeln + rausstellen (Abholung Do.)",
      "Oli: +41 79 209 05 03",
      "Elia: +41 78 907 89 04",
      "Linda: +41 79 877 44 41",
    ]},
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "12px" }}>
      {sections.map(s => (
        <div key={s.id}>
          <button
            onClick={() => setOpen(o => o === s.id ? null : s.id)}
            style={{
              width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
              background: open === s.id ? "rgba(255,0,200,0.06)" : "#0D0D10",
              border: `1px solid ${open === s.id ? "rgba(255,0,200,0.3)" : "#26282E"}`,
              borderRadius: open === s.id ? "8px 8px 0 0" : "8px",
              padding: "12px 16px", cursor: "pointer", transition: "all 0.15s",
            }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 900,
              fontSize: "13px", color: open === s.id ? "#FF00C8" : "#FFFFFF",
              textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>
              {s.label}
            </span>
            <span style={{ fontSize: "16px", color: open === s.id ? "#FF00C8" : "#555760", lineHeight: 1 }}>
              {open === s.id ? "−" : "+"}
            </span>
          </button>
          {open === s.id && (
            <div style={{ background: "#0D0D10", border: "1px solid rgba(255,0,200,0.3)",
              borderTop: "none", borderRadius: "0 0 8px 8px", padding: "12px" }}>
              <ChecklistBlock id={`oe-${s.id}`} items={s.items} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function LocationsContent() {
  const locs = [
    { name: "Oerlikon",    address: "Siewerdtstrasse 71, 8050 Zürich",  tables: 7, note: "Flagship-Store, grösste Location",    hasOps: true },
    { name: "Langstrasse", address: "Langstrasse 84, 8004 Zürich",      tables: 5, note: "Nightlife-Fokus, lebhafte Atmosphäre", hasOps: false },
    { name: "Glattbrugg",  address: "Sägereistrasse 21, 8152 Opfikon",  tables: 9, note: "24/7 geöffnet — Self-Service via QR",  hasOps: false },
    { name: "Basel",       address: "Clarastrasse 2, 4058 Basel",       tables: 5, note: "Zentrallage, starke Firmen-Events",    hasOps: false },
    { name: "Luzern",      address: "Industriestrasse 9, 6010 Kriens",  tables: 6, note: "Touristik-Hotspot, Zentralschweiz",    hasOps: false },
    { name: "St. Gallen",  address: "St. Gallen",                       tables: 4, note: "Wachstumsstandort Ostschweiz",         hasOps: false },
  ];
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {locs.map(loc => (
        <div key={loc.name}>
          {/* Location Card */}
          <div style={{ background: "#15161A", border: `1px solid ${expanded === loc.name ? "#FF00C8" : "#26282E"}`,
            borderRadius: expanded === loc.name ? "10px 10px 0 0" : "10px", padding: "14px 16px",
            transition: "border-color 0.15s" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
                  <span className="font-display font-black text-cream uppercase" style={{ fontSize: "16px" }}>{loc.name}</span>
                  <span className="font-display font-bold" style={{ fontSize: "11px", color: "#1FD1C4", letterSpacing: "0.08em" }}>{loc.tables} Tische</span>
                </div>
                <p style={{ fontSize: "13px", color: "#A8AAB2", marginBottom: "2px" }}>{loc.address}</p>
                <p style={{ fontSize: "15px", color: "#FFFFFF" }}>{loc.note}</p>
              </div>
              {/* To-Dos Button */}
              <button
                onClick={() => setExpanded(e => e === loc.name ? null : loc.name)}
                style={{ background: expanded === loc.name ? "rgba(255,0,200,0.1)" : "#0D0D10",
                  border: `1px solid ${expanded === loc.name ? "rgba(255,0,200,0.4)" : "#26282E"}`,
                  borderRadius: "8px", padding: "8px 14px", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "6px",
                  marginLeft: "12px", flexShrink: 0, transition: "all 0.15s" }}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="12" height="12" rx="2" stroke={expanded === loc.name ? "#FF00C8" : "#A8AAB2"} strokeWidth="1.3" fill="none"/>
                  <line x1="4" y1="5" x2="10" y2="5" stroke={expanded === loc.name ? "#FF00C8" : "#A8AAB2"} strokeWidth="1.2" strokeLinecap="round"/>
                  <line x1="4" y1="7.5" x2="10" y2="7.5" stroke={expanded === loc.name ? "#FF00C8" : "#A8AAB2"} strokeWidth="1.2" strokeLinecap="round"/>
                  <line x1="4" y1="10" x2="7" y2="10" stroke={expanded === loc.name ? "#FF00C8" : "#A8AAB2"} strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "11px",
                  textTransform: "uppercase" as const, letterSpacing: "0.08em",
                  color: expanded === loc.name ? "#FF00C8" : "#A8AAB2" }}>
                  To-Dos {expanded === loc.name ? "▲" : "▼"}
                </span>
              </button>
            </div>
          </div>

          {/* Expandable To-Dos */}
          {expanded === loc.name && (
            <div style={{ background: "#15161A", border: "1px solid #FF00C8", borderTop: "none",
              borderRadius: "0 0 10px 10px", padding: "16px" }}>
              {loc.hasOps ? (
                <OerlikonTodos />
              ) : (
                <div style={{ padding: "20px", textAlign: "center" }}>
                  <p style={{ fontSize: "15px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700 }}>
                    Checkliste für {loc.name} folgt
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      <Highlight>Bei Fragen: direkt Filialleiter kontaktieren.</Highlight>
    </div>
  );
}

function LocationSetupContent() {
  return (
    <>
      <p style={styles.body}>Alles was du beim Öffnen einer Location wissen und prüfen musst — Schritt für Schritt.</p>

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Aufschliessen</p>
      <ChecklistBlock id="loc-aufschliessen" items={[
        "Haupteingang aufschliessen",
        "Alarmanlage deaktivieren (Code beim Filialleiter)",
        "Hintereingang / Notausgang prüfen",
        "Alle Räume kurz kontrollieren bevor Gäste eingelassen werden",
      ]} />

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Licht</p>
      <ChecklistBlock id="loc-licht" items={[
        "Hauptlicht einschalten (Schalter beim Eingang)",
        "Ambientelicht / Stimmungslicht aktivieren",
        "Tischbeleuchtung prüfen — alle Spots funktionsfähig?",
        "Aussenbeleuchtung / Schild einschalten",
      ]} />

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Musik — Smartphone & Spotify</p>
      <ChecklistBlock id="loc-musik" items={[
        "Lautsprecher / Soundsystem einschalten",
        "Smartphone via Bluetooth oder Aux anschliessen",
        "Spotify öffnen — PPL Playlist auswählen",
        "Lautstärke: moderat beim Opening, steigern mit Gästeanzahl",
        "Bei Events: Lautstärke mit Entertainer/Filialleiter absprechen",
      ]} />

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Tische aufstellen</p>
      <ChecklistBlock id="loc-tische" items={[
        "Tischtennistische aus Lager / Stellfläche holen",
        "Tische in korrekter Position aufstellen (Lageplan beachten)",
        "Netze montieren und Spannung prüfen",
        "Schläger und Bälle auf jeden Tisch legen",
        "Tischangaben prüfen — Tisch 1 bis X korrekt nummeriert?",
      ]} />

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Einrichtung allgemein</p>
      <ChecklistBlock id="loc-einrichtung" items={[
        "Hochtische in Position bringen",
        "Aufsteller / Rollups aufstellen (Eingang & Bar)",
        "Bierpong-Tisch aufbauen falls geplant",
        "Pflanzen & Deko prüfen — alles an Ort?",
        "Stühle & Sitzmöglichkeiten bereitstellen",
        "Mülleimer leeren und frische Säcke einlegen",
        "WCs kontrollieren — Papier, Seife, Handtücher",
      ]} />

      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "24px", marginBottom: "10px" }}>Essen & Trinken — Wo ist was</p>
      <ChecklistBlock id="loc-food" items={[
        "Kühlschrank prüfen — Getränke aufgefüllt und kalt?",
        "Bierhahn anschliessen und testen",
        "Spirituosen-Lager: Flaschenpegel kontrollieren",
        "Lebensmittel: Verfallsdaten checken",
        "Eismaschine / Eiswürfel auffüllen",
        "Früchte frisch schneiden (Zitronen, Limetten, Orange)",
        "Snacks und Chips auffüllen",
        "Kaffee-/Teemaschine startbereit machen",
        "Speisekarte / Getränkekarte auf Tischen / an Bar",
      ]} />

      <Highlight>Alles bereit? Dann kann der Abend beginnen. Qualität beginnt vor dem ersten Gast — nicht danach.</Highlight>
    </>
  );
}

// ─── CONTENT ────────────────────────────────────────────────────────────────

type StepDef = { label: string; content: React.ReactNode };

function SectionWithSteps({ title, eyebrow, intro, steps }: {
  title: string; eyebrow: string; intro?: string; steps: StepDef[];
}) {
  const [step, setStep] = useState(0);
  const cur = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div>
      {/* Header */}
      <p className="eyebrow" style={{ fontSize: "11px", marginBottom: "6px" }}>{eyebrow}</p>
      <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "8px" }}>
        {title}
      </h2>
      <div style={{ height: "3px", width: "32px", background: "#FF00C8", borderRadius: "2px", marginBottom: "20px" }} />

      {/* Step dots */}
      <div style={{ display: "flex", gap: "6px", alignItems: "center", marginBottom: "28px" }}>
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            title={s.label}
            style={{
              height: "4px", borderRadius: "2px",
              width: i === step ? "28px" : "10px",
              background: i === step ? "#FF00C8" : i < step ? "rgba(255,0,200,0.35)" : "#26282E",
              border: "none", cursor: "pointer", padding: 0,
              transition: "all 0.2s ease",
            }}
          />
        ))}
        <span style={{ fontSize: "12px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 700, marginLeft: "8px" }}>
          {step + 1} / {steps.length}
        </span>
      </div>

      {/* Intro */}
      {intro && step === 0 && <p style={{ ...styles.body, marginBottom: "20px" }}>{intro}</p>}

      {/* Current step label */}
      <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginBottom: "16px" }}>
        {cur.label}
      </p>

      {/* Content */}
      {cur.content}

      {/* Navigation */}
      <div style={{ display: "flex", gap: "10px", marginTop: "36px" }}>
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "12px 20px", color: "#FFFFFF", fontSize: "13px", fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: "0.06em", cursor: "pointer" }}
          >
            ← Zurück
          </button>
        )}
        {!isLast ? (
          <button
            onClick={() => setStep(s => s + 1)}
            style={{ background: "#FF00C8", border: "none", borderRadius: "8px", padding: "12px 24px", color: "#0A0A0C", fontSize: "13px", fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: "0.06em", cursor: "pointer", marginLeft: "auto" }}
          >
            Weiter →
          </button>
        ) : (
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "#1FD1C4", fontFamily: "var(--font-display)", fontWeight: 900 }}>✓ Fertig</span>
          </div>
        )}
      </div>
    </div>
  );
}

const content: Record<string, React.ReactNode> = {

  locations: (
    <SectionWithSteps title="Locations" eyebrow="6 Standorte"
      intro="Unsere 6 Locations — jeder Standort hat seine eigene Atmosphäre. Als Mitarbeiter kennst du deinen Standort in- und auswendig."
      steps={[
        { label: "Unsere Standorte", content: <LocationsContent /> },
        { label: "Standort-Setup", content: <LocationSetupContent /> },
      ]}
    />
  ),

  eat: (
    <SectionWithSteps title="Eat" eyebrow="Food & Kitchen"
      intro="Essen ist Teil des Erlebnisses. Gäste sollen nicht nur spielen — sie sollen auch gut essen."
      steps={[
        { label: "Was wir anbieten", content: <>
          <BulletList items={["Pinsa (verschiedene Sorten — Teig von Ale Della BIANCHI)", "Apéroplatten & Fingerfood", "Snacks & Nachos", "Buffet für grössere Events", "Saisonale Specials"]} />
          <InfoCard title="Pinsa bestellen" note="Teig bestellen bei: Ale Della – BIANCHI · +41 76 764 44 35. Zutaten: Prosciutto, Salami, Putenbrust, Zucchini, Peperoni, Champignons, Rucola, Parmesan, Mozzarella, Tomatensauce, Olivenöl." />
          <InfoCard title="Apéroplatten (für 2 Platten)" note="Käse: Parmesan, Camembert, Gouda · Fleisch: Salametti, Poulet-Aufschnitt, Bündnerfleisch · Gemüse: Oliven, Peperoni, Gurke, Trauben. Immer hochwertig und schön anrichten." />
        </> },
        { label: "Service-Standard", content: <>
          <BulletList items={["Bestellungen zeitnah aufnehmen", "Essen warm servieren", "Bei Gruppen gemeinsam servieren", "Aktiv nachfragen ob alles passt", "Allergie-Infos kennen und kommunizieren"]} />
          <InfoCard title="Allergene — Die 14 Hauptallergene" note="Gluten · Krebstiere · Eier · Fisch · Erdnüsse · Soja · Milch/Laktose · Schalenfrüchte (Nüsse) · Sellerie · Senf · Sesam · Sulfite · Lupinen · Weichtiere" />
          <Highlight>Gast fragt nach Allergenen: immer ehrlich sein, lieber nachfragen als falsche Infos geben. Im Zweifel: Filialleiter beiziehen.</Highlight>
        </> },
        { label: "Küche — Opening", content: <ChecklistBlock id="eat-opening" items={[
          "Backofen einschalten und auf Temperatur bringen",
          "Mise en Place vorbereiten (Zutaten portionieren, Saucen bereitstellen)",
          "Verfallsdaten aller Lebensmittel prüfen",
          "Arbeitsflächen reinigen und desinfizieren",
          "Pinsa-Teig aus Kühlschrank nehmen (Temperierung)",
          "Apéro-Zutaten kontrollieren — genug für heute?",
          "Snacks & Nachos auffüllen",
        ]} /> },
        { label: "Küche — Closing", content: <>
          <ChecklistBlock id="eat-closing" items={[
            "Backofen ausschalten",
            "Alle Lebensmittel korrekt verpacken und kühlen",
            "Arbeitsflächen reinigen",
            "Schneidbretter reinigen und desinfizieren",
            "Boden fegen und wischen",
            "Müll entsorgen",
            "Küche abschliessen / Licht aus",
          ]} />
          <Highlight>Küche sauber hinterlassen wie du sie vorgefunden hast — oder besser.</Highlight>
        </> },
      ]}
    />
  ),

  drink: (
    <SectionWithSteps title="Drink" eyebrow="Bar & Getränke"
      intro="Die Bar ist das Herzstück. Gute Drinks, schneller Service und aktives Anbieten machen den Unterschied."
      steps={[
        { label: "Sortiment", content: <>
          <BulletList items={["Bier vom Fass & Flaschen", "Weine (Rot, Weiss, Rosé)", "Cocktails & Longdrinks", "Shots & Specials", "Softdrinks, Wasser, Säfte", "Alkoholfreie Alternativen"]} />
          <InfoCard title="Top-Seller" note="Bier vom Fass · Gin Tonic · Aperol Spritz · Vodka Red Bull · Jägermeister Shot · Weisswein · Prosecco · Mineralwasser. Diese immer zuerst aktiv anbieten." />
        </> },
        { label: "Bar Opening — Checkliste", content: <ChecklistBlock id="drink-opening" items={[
          "Bierhahn anschliessen und testen (Schaumanteil kontrollieren)",
          "Speedrack auffüllen (Stamm-Spirits immer griffbereit)",
          "Eis auffüllen — Eiswürfel & Crushed Ice",
          "Früchte frisch schneiden (Zitronen, Limetten, Orangen)",
          "Kühlschränke prüfen — Temperatur + Füllstand",
          "Gläser polieren und bereitstellen",
          "Menükarten an Bar und Tischen platzieren",
          "Kasse starten / Twint / Karte testen",
          "Genügend Wechselgeld prüfen (falls nicht cashless)",
        ]} /> },
        { label: "Aktiver Verkauf", content: <>
          <BulletList items={["Gäste nach Getränken fragen ohne Aufforderung abwarten", "Runden aktiv ansagen — «Noch eine Runde?»", "Leere Gläser sofort abräumen und Nachbestellung anbieten", "Bei Events: Getränkepakete und Shots aktiv empfehlen", "Upselling: Flasche Wein statt Glas, Premium-Spirit statt Standard"]} />
          <Highlight>Aktiver Verkauf = mehr Umsatz + mehr Trinkgeld. Nicht warten — aktiv anbieten. Jedes Mal.</Highlight>
        </> },
        { label: "Kasse & Abrechnung", content: <BulletList items={["Jede Bestellung sofort korrekt erfassen", "Bei Gruppenbestellungen: Bon aufmachen", "Trinkgeld separat vermerken", "Bei Unklarheiten sofort Filialleiter informieren", "Tagesabschluss: Kassenstand mit Filialleiter abgleichen"]} /> },
        { label: "Umgang mit betrunkenen Gästen", content: <>
          <InfoCard title="Goldene Regel" note="Sicherheit geht vor Umsatz. Wer erkennbar zu viel getrunken hat, bekommt keinen weiteren Alkohol — unabhängig davon was der Gast sagt." />
          {[
            { do: "Ruhig, diskret und respektvoll ansprechen", dont: "Laut vor anderen Gästen konfrontieren" },
            { do: "Wasser und Snacks anbieten als Alternative", dont: "Einfach ignorieren und weiter ausschenken" },
            { do: "Filialleiter sofort informieren", dont: "Alleine entscheiden wenn unsicher" },
            { do: "Bei Eskalation: Filialleiter holt Unterstützung", dont: "Körperlichen Konflikt riskieren" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
          <Highlight>Im Zweifel immer den Filialleiter beiziehen. Du trägst keine Allein­verantwortung.</Highlight>
        </> },
      ]}
    />
  ),

  play: (
    <SectionWithSteps title="Play" eyebrow="Ping Pong & Games"
      intro="Du kennst die Regeln und Formate in- und auswendig — und kannst sie in 60 Sekunden erklären."
      steps={[
        { label: "Basis-Regeln", content: <BulletList items={["Spiel geht bis 11 Punkte", "2 Aufschläge pro Spieler (wechseln nach 2)", "Ball muss auf eigener Seite aufspringen, dann über Netz", "Bei 10:10 wechseln Aufschläge nach jedem Punkt", "Best of 3 oder Best of 5 — je nach Format"]} /> },
        { label: "Gästen erklären", content: <BulletList items={["Kurz & knapp — max. 2 Minuten", "Schlägerhaltung zeigen (Shakehand vs. Penhold)", "Einen Probeball spielen lassen", "Nicht zu viel erklären — ins Spielen kommen"]} /> },
        { label: "Fun Games", content: <>
          {[
            { title: "Rundlauf", desc: "Alle stehen im Kreis, nach jedem Schlag weiterrennen. Wer den Ball verfehlt: raus." },
            { title: "Falsche Hand", desc: "Jeder spielt mit der nicht-dominanten Hand." },
            { title: "2 Bälle", desc: "Zwei Bälle gleichzeitig im Spiel — Chaos garantiert." },
            { title: "Ball tippen", desc: "Ball mit Schläger tippen und an Nächsten weitergeben." },
            { title: "Team Games", desc: "Teams gegeneinander, wer zuerst X Punkte hat gewinnt." },
          ].map(g => <GameCard key={g.title} title={g.title} desc={g.desc} />)}
          <Highlight>Ziel bei Fun Games: Lockerheit, Lachen und Energie — nicht Technik.</Highlight>
        </> },
      ]}
    />
  ),

  filialleiter: (
    <SectionWithSteps title="Filialleitung" eyebrow="Leadership Manual"
      intro="Die Filialleitung trägt Gesamtverantwortung für Betrieb, Events, Team und Umsatz. Probleme früh erkennen und aktiv lösen. Nicht warten."
      steps={[
        { label: "Verantwortungsbereiche", content: <>
          {[
            { title: "Betrieb & Organisation", note: "Reibungsloser Ablauf, Ordnung & Sauberkeit, Standards, Materialkontrolle, Technik & Infrastruktur" },
            { title: "Events", note: "Eventplanung, Qualität, Abläufe koordinieren, Gästeerlebnis sicherstellen" },
            { title: "Team", note: "Koordinieren, Rollen verteilen, neue Mitarbeiter onboarden, Motivation & Leadership" },
            { title: "Umsatz & Einkauf", note: "Getränkeverkauf fördern, Einkäufe organisieren, Lager & Inventar kontrollieren" },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
        </> },
        { label: "Opening — Checkliste", content: <>
          <ChecklistBlock id="fl-opening" items={[
            "Location aufschliessen und Alarm deaktivieren",
            "Licht einschalten (Haupt- & Ambientelicht)",
            "Musik starten — Spotify PPL Playlist",
            "Tische aufstellen und Netze prüfen",
            "Bar Opening durchführen (Bierhahn, Eis, Früchte, Kasse)",
            "Küche Opening durchführen (Backofen, Mise en Place)",
            "Einrichtung kontrollieren: Hochtische, Deko, WCs",
            "Google Kalender prüfen — was steht heute an?",
            "Mitarbeiter briefen — Rollen und Aufgaben verteilen",
            "Willkommensschild aufstellen falls Event",
          ]} />
        </> },
        { label: "Wochenstart", content: <>
          <ChecklistBlock id="fl-wochenstart" items={[
            "Google Kalender prüfen — Reservierungen & Events kontrollieren",
            "Weekly Call mit Geschäftsleitung am Montag",
            "Eventübersicht prüfen, Sperrungen min. 1 Monat im Voraus setzen",
            "Inventar, Zutaten, Apéro-Bestand & Getränke kontrollieren",
            "Einkauf organisieren (Aldi oder Aldi Now Online)",
            "Mitarbeiterplanung prüfen & Verfügbarkeiten kontrollieren",
          ]} />
          <Highlight>Einkauf via Aldi Now: Lieferung täglich 17:00–19:00 Uhr — jemand muss vor Ort sein. PPL Kreditkarte verwenden. Quittungen immer aufbewahren.</Highlight>
        </> },
        { label: "Vor jedem Event", content: <ChecklistBlock id="fl-vor-event" items={[
          "Offerte im Google Kalender & Eventdetails prüfen",
          "Spezialwünsche kontrollieren",
          "Ansprechpartner der Firma begrüssen & vorstellen",
          "Eventdetails gemeinsam durchgehen",
          "Mikrofon testen",
          "Fernseher & Turnierbaum testen",
          "Musik & Licht testen",
          "Mitarbeiter briefen — Rollen klar verteilen",
          "Willkommensschild vorbereiten (falls passend)",
        ]} /> },
        { label: "Turniermodus — Doppel K.O.", content: <>
          <p style={styles.body}>Standard bei allen PPL Events. Jeder darf einmal verlieren — nach erster Niederlage in den Loser Bracket, erst nach der zweiten scheidet man aus.</p>
          <BulletList items={["Gewinner spielen im Hauptturnier weiter", "Verlierer direkt in zweiten Turnierbaum eintragen", "Beide Turnierbäume sauber führen", "Finale klar kommunizieren", "Mehr Spiele, fairer Wettbewerb, bessere Stimmung ✓"]} />
        </> },
        { label: "Während der Schicht", content: <>
          <ChecklistBlock id="fl-waehrend" items={[
            "Gäste aktiv betreuen & auf Stimmung achten",
            "Mitarbeiter koordinieren & Eventablauf überwachen",
            "Ping-Pong-Bälle regelmässig auffüllen & einsammeln",
            "Getränkeverkauf aktiv fördern",
            "Probleme sofort & ruhig lösen",
          ]} />
          <BulletList items={["Ruhig bleiben & Verantwortung übernehmen", "Gäste ernst nehmen & Lösungen anbieten", "Eskalation zu Oli oder Elia falls nötig"]} />
          {[
            { do: "Sofort handeln und Lösung anbieten", dont: "Warten oder das Problem ignorieren" },
            { do: "Ruhig & professionell kommunizieren", dont: "Diskutieren oder Fehler auf andere schieben" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
        </> },
        { label: "Closing", content: <>
          <ChecklistBlock id="fl-closing" items={[
            "Bar aufräumen & Lounge kontrollieren",
            "Küche abschliessen (sauber, Licht aus)",
            "Material reinigen & verstauen",
            "Ping-Pong-Bälle einsammeln",
            "Technik ausschalten (Bildschirm, Mikrofon, Lautsprecher)",
            "Musik ausschalten",
            "Aussenbereich kontrollieren & Aschenbecher leeren",
            "WCs kontrollieren",
            "Licht ausschalten",
            "Alarm aktivieren und Location abschliessen",
            "Kalender für nächsten Tag prüfen",
            "Wichtige Vorkommnisse dokumentieren",
          ]} />
        </> },
        { label: "Rechnung & Kontakte", content: <>
          <InfoCard title="Rechnung nach Event" note="Rechnung direkt nach Event erstellen und in die WhatsApp-Gruppe «Abrechnung Teamevents PPL» senden. Inhalt: Eventdatum, Firmenname, Leistungen (Event-Pauschale, Konsumation, Apéro), Total CHF." />
          <InfoCard title="Einkauf & Belege" note="PPL Kreditkarte für alle Einkäufe verwenden. Quittungen fotografieren und in Gruppe senden. Aldi Now: Bestellung bis 14:00 Uhr für Lieferung 17:00–19:00 Uhr." />
          {[
            { title: "Oliver Hinnen", note: "Founder & Geschäftsleitung · info@pingponglounge.ch · Bei strategischen Entscheidungen, Beschwerden, grösseren Problemen" },
            { title: "Elia", note: "Operations · Bei operativen Fragen, Eskalationen während Events, Mitarbeiter-Themen" },
          ].map(c => <InfoCard key={c.title} title={c.title} note={c.note} />)}
          <Highlight>Kurze Nachricht reicht — aber immer kommunizieren. Nicht warten bis es zu gross wird.</Highlight>
        </> },
        { label: "Apéro & Pinsa", content: <>
          <BulletList items={["Käse: Parmesan, Camembert (1x pro Platte), Gouda", "Fleisch: Salametti, Poulet-Aufschnitt, Bündnerfleisch", "Gemüse & Extras: Oliven, Peperoni 3er-Pack, Gurke, Trauben"]} />
          <Highlight>Apéroplatten immer hochwertig, sauber und schön anrichten.</Highlight>
          <p style={{ ...styles.body, marginTop: "20px" }}>Pinsa-Teig bestellen bei: <strong style={{ color: "#F5F1E8" }}>Ale Della – BIANCHI</strong> · +41 76 764 44 35</p>
          <BulletList items={["Fleisch: Prosciutto, Salami, Putenbrust", "Gemüse: Zucchini, Peperoni, Champignons, Rucola", "Käse: Parmesan, Mozzarella", "Basis: Tomatensauce, Olivenöl, Knoblauch, Pfeffer, Salz, Oregano"]} />
          <Highlight>Der Filialleiter setzt den Ton. Qualität entsteht durch Organisation · Kommunikation · Eigeninitiative · Leadership.</Highlight>
        </> },
      ]}
    />
  ),

  entertainer: (
    <SectionWithSteps title="Entertainer" eyebrow="Energie · Moderation · Coaching"
      intro="Eine Mischung aus Coach, Moderator und Eventleiter. Deine Aufgabe: dem Event Energie, Struktur und Dynamik geben."
      steps={[
        { label: "Ziel & Zielgruppe", content: <>
          <BulletList items={["Teilnehmer aktiv einbinden", "Spass haben & gemeinsam lachen", "Tischtennis erleben & Basics verstehen", "Als Gruppe interagieren"]} />
          <BulletList items={["Firmenkunden, 15–250 Personen", "Viele Anfänger, teilweise Fortgeschrittene", "Eventdauer 1–4 Stunden", "Alle PPL Standorte schweizweit"]} />
        </> },
        { label: "Begrüssung & Einführung", content: <>
          <p style={styles.body}>Stil: locker, humorvoll, interaktiv, selbstbewusst, positiv. Gruppe direkt aktivieren.</p>
          <BulletList items={["PingPong vs. Tischtennis erklären", "Gespielt wird auf 11 Punkte, immer 2 Punkte Unterschied nötig", "Smashes erreichen bis zu 120 km/h", "Reaktionszeit: 0.1–0.3 Sekunden — eine der schnellsten Sportarten"]} />
        </> },
        { label: "Interaktive Fragen", content: <BulletList items={["Auf wie viele Punkte spielt man?", "Wer kennt den Unterschied PingPong & Tischtennis?", "Wie gross & schwer ist ein Tischtennisball?", "Wie schnell ist ein Smash?", "Wie oft darf man im Doppel den Ball schlagen?"]} /> },
        { label: "Aktivierung & Aufwärmen", content: <ChecklistBlock id="entertainer-warmup" items={["Vorhand-Jonglage zeigen & alle mitmachen lassen", "Rückhand-Jonglage zeigen & alle mitmachen lassen", "Riesenrundlauf über 2–4 Tische (je nach Gruppengrösse)"]} /> },
        { label: "Teamübungen", content: <>
          {[
            { title: "Übung 1 — Vorhand", desc: "Ball mit Vorhand-Schlägen kontrolliert um den Tisch spielen." },
            { title: "Übung 2 — Rückhand", desc: "Gleiches Prinzip mit Rückhand-Schlägen." },
            { title: "Übung 3 — Vorhand/Rückhand", desc: "Abwechselnd. Erste Gruppe die es schafft: 🥃 Gratis-Shot an der Bar." },
          ].map(g => <GameCard key={g.title} title={g.title} desc={g.desc} />)}
          <Highlight>Ziel: Ballgefühl · Kontrolle · Teamwork · Kommunikation · Energie</Highlight>
        </> },
        { label: "Fun Games & Doppelregeln", content: <>
          {[
            { title: "Tische mit Abstand", desc: "Mehr Bewegung & schwierigere Winkel." },
            { title: "Schräge Tische", desc: "Mehr Chaos & Unterhaltung." },
            { title: "Zielschiessen auf Becher", desc: "Treffsicherheit & Competition." },
          ].map(g => <GameCard key={g.title} title={g.title} desc={g.desc} />)}
          <BulletList items={["Aufschlag immer diagonal — von rechts nach links", "2 Aufschläge pro Spieler, dann Wechsel", "Jeder Spieler schlägt abwechselnd", "Gespielt auf 11 Punkte, bei 10:10 braucht es 2 Punkte Vorsprung"]} />
        </> },
        { label: "Koordination Bar", content: <ChecklistBlock id="entertainer-koordination" items={["Mit Eventteam & Firmenansprechperson abstimmen", "Wann wird Apéro serviert?", "Wann kommen Pinsas?", "Wann werden Shots serviert?", "Pausen zeitlich einplanen", "Turnierablauf mit Bar-Timing koordinieren"]} /> },
        { label: "Zeitplan — 2h Event", content: <>
          {[
            { title: "0:00–0:15 · Begrüssung & Einführung", note: "Gruppe empfangen, Regeln erklären, interaktive Fragen, Energie aufbauen." },
            { title: "0:15–0:30 · Aufwärmen", note: "Jonglage, Vorhand/Rückhand zeigen, Riesenrundlauf — alle in Bewegung bringen." },
            { title: "0:30–1:00 · Teamübungen & Spiele", note: "Geführte Übungen, Fun Games, erste Turnierrunden. Apéro-Timing mit Bar abgleichen." },
            { title: "1:00–1:15 · Pause", note: "Getränke, Apéro, Pinsas — aktiv koordinieren mit Bar & Küche." },
            { title: "1:15–1:45 · Turnier-Finale", note: "KO-Runden, Spannung aufbauen, Publikum aktivieren, Moderation auf Maximum." },
            { title: "1:45–2:00 · Siegerehrung & Abschluss", note: "Champion krönen, Applaus, Fotos, Stimmung ausklingen lassen. Gäste zu Bar führen." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
          <Highlight>Zeitplan ist ein Richtwert — Stimmung entscheidet. Wenn alle Feuer fangen: weitermachen. Wenn Energie sinkt: Pause vorziehen.</Highlight>
        </> },
        { label: "Do's & Don'ts", content: <>
          {[
            { do: "Immer Energie und Lächeln ausstrahlen", dont: "Müde oder gelangweilt wirken" },
            { do: "Kurz erklären, schnell spielen lassen", dont: "Ewig erklären und Schwung verlieren" },
            { do: "Programm flexibel an Stimmung anpassen", dont: "Stur am Plan festhalten wenn Energie fehlt" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
          <InfoCard title="Wenn die Technik versagt" note="Mikrofon weg: laut sprechen, näher zur Gruppe. Musik aus: Stille kurz thematisieren («Jetzt hört ihr euch besser!»), Filialleiter rufen. Screen defekt: Turnierbaum auf Papier. Nie in Panik — Gruppe merkt es nur wenn du es zeigst." />
          <Highlight>Das Ziel: „Das war viel lustiger als erwartet." · „Mega Stimmung." · „Ich will nochmals spielen."</Highlight>
        </> },
      ]}
    />
  ),

  trainer: (
    <SectionWithSteps title="Trainer" eyebrow="Gruppentraining Playbook"
      intro="Als PPL-Trainer leitest du Gruppentrainings — strukturiert, motivierend und spielerisch. Technik, Taktik und Freude für alle Level."
      steps={[
        { label: "AVIVA-Modell", content: <>
          {[
            { title: "A — Ankommen & Einstimmen", note: "Gruppe ankommen lassen, Warm-up, Ziel der Einheit kommunizieren." },
            { title: "V — Vorwissen aktivieren", note: "Was wissen die Teilnehmer bereits? Kurze Runde: Was kennen sie schon, was wollen sie lernen?" },
            { title: "I — Informieren", note: "Neue Technik erklären — kurz, klar, mit Demo. Max. 5 Minuten, dann sofort ausprobieren lassen." },
            { title: "V — Verarbeiten", note: "Teilnehmer üben die neue Technik in Übungen und Spielformen. Trainer gibt individuelles Feedback." },
            { title: "A — Auswerten & Abschluss", note: "Was haben wir heute gelernt? Kurzes Feedback, Reflexion, Ausblick auf nächste Session." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
        </> },
        { label: "Trainingsbereiche", content: <>
          {[
            { title: "Technik", badge: "T1", note: "Schlägerhaltung, Grundstellung & Footwork, Vorhand-Topspin, Rückhand-Block, Aufschlagvarianten" },
            { title: "Taktik", badge: "T2", note: "Spieleröffnung, Aufschlag-Return-Strategie, Schwächen nutzen, Doppel-Koordination" },
            { title: "Physis", badge: "T3", note: "Reaktionszeit trainieren, Beinarbeit & Schnelligkeit, Ausdauer, Koordination verbessern" },
            { title: "Psyche", badge: "T4", note: "Mentale Stärke, Umgang mit Fehlern, Fokus & Konzentration, Matchmentalität" },
          ].map(t => <InfoCard key={t.title} title={t.title} badge={t.badge} note={t.note} />)}
        </> },
        { label: "Level einschätzen", content: <>
          {[
            { level: "Locker",          color: "#3FA9FF", desc: "Unregelmässige Ballkontrolle, kein fixer Schlag — Spass im Vordergrund" },
            { level: "Hobby",           color: "#2FD08A", desc: "Stabile Ballwechsel, erste Topspin-Ansätze — Technikgrundlagen aufbauen" },
            { level: "Fortgeschritten", color: "#FF9F2E", desc: "Technik vorhanden, arbeitet an Konstanz & Taktik — Spielformen vertiefen" },
            { level: "Competitive",     color: "#FF00C8", desc: "Turnierspieler, arbeitet an Detailtechnik & Matchvorbereitung" },
          ].map(l => <LevelBadge key={l.level} {...l} />)}
        </> },
        { label: "Trainingsstruktur (90 Min)", content: <ChecklistBlock id="trainer-struktur" items={[
          "Ankommen & Warm-up (10 Min) — lockere Ballwechsel, Footwork-Übungen",
          "Vorwissen abfragen (5 Min) — was kennen sie, was wollen sie lernen?",
          "Technik-Input (10 Min) — eine Technik, kurze Erklärung + Demo",
          "Übungsblock 1 (20 Min) — geführte Wiederholung, Trainer gibt Feedback",
          "Spielformen (20 Min) — Technik im Matchsetting anwenden",
          "Übungsblock 2 / Free Play (15 Min) — offenes Spielen, Trainer beobachtet",
          "Abschluss & Auswertung (10 Min) — Was haben wir gelernt? Ausblick.",
        ]} /> },
        { label: "Coaching-Grundsätze", content: <>
          {[
            { do: "Kurz erklären, sofort ausprobieren lassen", dont: "Lange Erklärungen ohne Praxis" },
            { do: "Positiv korrigieren: \"Probier mal so...\"", dont: "\"Das ist falsch\" — Fehler negativ kommentieren" },
            { do: "Jeden Fortschritt sichtbar machen & loben", dont: "Erwartungen zu hoch setzen für Anfänger" },
            { do: "Spielerische Elemente einbauen — Wettkämpfe, Spass", dont: "Drill ohne Gamification bei Gruppentrainings" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
        </> },
        { label: "Häufige Fehler", content: <>
          {[
            { title: "Schläger zu hoch", note: "Grundstellung: Schläger auf Bauchnabelhöhe, Ellbogen leicht gebeugt — zeigen und nachmachen lassen" },
            { title: "Kein Körpereinsatz", note: "Topspin kommt aus der Hüftrotation, nicht nur vom Arm — mit Slow-Motion demonstrieren" },
            { title: "Zu weit vom Tisch", note: "Grundposition: eine Armlänge vom Tisch — Markierung auf dem Boden helfen" },
            { title: "Aufschlag zu hoch", note: "Ball mind. 16 cm werfen (Regelwerk) — mit flachem, platzierten Aufschlag üben" },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
          <Highlight>Ziel: Alle gehen mit einem Erfolgserlebnis nach Hause. Technik · Taktik · Physis · Psyche — in Balance.</Highlight>
        </> },
      ]}
    />
  ),

  barmitarbeiter: (
    <SectionWithSteps title="Barmitarbeiter" eyebrow="Bar & Service"
      intro="Du bist die erste Anlaufstelle für Getränke und sorgst dafür dass kein Glas leer bleibt."
      steps={[
        { label: "Opening Bar", content: <ChecklistBlock id="bar-opening" items={[
          "Eis auffüllen (Würfel & Crushed)",
          "Früchte frisch schneiden (Zitrone, Limette, Orange)",
          "Bierhahn anschliessen und testen",
          "Speedrack auffüllen",
          "Kühlschränke prüfen — Temperatur & Füllstand",
          "Gläser polieren und bereitstellen",
          "Menüs an Bar und Tischen platzieren",
          "Kasse starten / Karte & Twint testen",
          "Wechselgeld prüfen (falls nicht cashless)",
          "Getränke auffüllen",
        ]} /> },
        { label: "Während des Betriebs", content: <>
          <ChecklistBlock id="bar-betrieb" items={[
            "Leere Gläser sofort abräumen",
            "Nachbestellungen aktiv ansprechen («Noch eine Runde?»)",
            "Eis und Früchte regelmässig nachfüllen",
            "Bierhahn kontrollieren — Schaumanteil ok?",
            "Speedrack nachfüllen wenn leer",
            "Bar-Oberfläche sauber halten",
            "Bei Rush: priorisieren, strukturiert arbeiten, nicht hetzen",
          ]} />
          <Highlight>Aktiv ansprechen = mehr Trinkgeld. Wer wartet bis der Gast kommt, lässt Geld auf dem Tisch liegen.</Highlight>
        </> },
        { label: "Top-Drinks & Upselling", content: <>
          {[
            { title: "Gin Tonic", note: "Gin + Tonic Water + Eis + Gurke oder Limette. Frage immer: «Mit welchem Gin?» → Upsell Premium." },
            { title: "Aperol Spritz", note: "3 cl Aperol + 6 cl Prosecco + Spritzer Soda + Eiswürfel + Orangenscheibe." },
            { title: "Vodka Red Bull", note: "4 cl Vodka + Red Bull. Beliebt bei Events — immer kalt servieren." },
            { title: "Jägermeister Shot", note: "Eisgekühlt servieren. Runden ansagen: «Shot-Runde für alle?»" },
            { title: "Prosecco / Weisswein", note: "Flasche anbieten statt Glas — «Eine Flasche für euch?» — mehr Umsatz, weniger Aufwand." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
          <Highlight>Upselling: immer die nächste Stufe anbieten — Glas → Flasche, Standard → Premium, Drink → Shot-Runde.</Highlight>
        </> },
        { label: "Schwierige Situationen", content: <>
          <InfoCard title="Gast hat zu viel getrunken" note="Kein weiterer Alkohol — freundlich und diskret. Wasser und Snacks anbieten. Filialleiter informieren. Nicht alleine entscheiden bei Eskalation." />
          <InfoCard title="Gast reklamiert Drink" note="Ruhig bleiben, zuhören, nicht diskutieren. Drink neu machen wenn berechtigt. Filialleiter beiziehen bei Unklarheit. Gast nie blöd dastehen lassen." />
          <InfoCard title="Kasse stimmt nicht" note="Sofort stoppen und Filialleiter informieren. Nicht selbst korrigieren versuchen. Differenz dokumentieren." />
          {[
            { do: "Ruhig, freundlich, lösungsorientiert", dont: "Defensiv oder genervt reagieren" },
            { do: "Filialleiter beiziehen wenn unsicher", dont: "Alleine eskalieren lassen" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
        </> },
        { label: "Closing Bar", content: <>
          <ChecklistBlock id="bar-closing" items={[
            "Bierhahn abschliessen und reinigen",
            "Gläser spülen und versorgen",
            "Spirits und Flaschen versorgen / Lager abschliessen",
            "Oberflächen abwischen und desinfizieren",
            "Eismaschine reinigen",
            "Kühlschränke auffüllen für morgen",
            "Müll entsorgen",
            "Bar komplett aufräumen",
            "Kasse abschliessen — Stand mit Filialleiter abgleichen",
          ]} />
          <Highlight>Sauberkeit hinter der Bar ist nicht optional — es ist dein Arbeitsplatz und dein Aushängeschild.</Highlight>
        </> },
      ]}
    />
  ),

  trainings: (
    <SectionWithSteps title="Trainings" eyebrow="Trainingsprogramme"
      intro="Regelmässige Trainings für alle Level — von Einsteiger bis Competitive. Du weisst wie sie funktionieren und kannst sie Gästen empfehlen."
      steps={[
        { label: "Trainingsformate", content: <>
          {[
            { title: "Einzel-Training",    badge: "1:1", note: "Mit Trainer, 60 Minuten, individuell auf Level abgestimmt. Für gezielten Fortschritt." },
            { title: "Gruppen-Training",   badge: "2–6", note: "60–90 Min, thematischer Fokus pro Session. Günstiger als Einzel, trotzdem intensiv." },
            { title: "Kids-Training",      badge: "ab 8J", note: "Für Kinder ab 8 Jahren, spielerischer Ansatz, Spass und Basics im Vordergrund." },
            { title: "Corporate Training", badge: "Team", note: "Team-Trainings für Firmen — oft als Vorbereitung für Events oder als Teambuilding." },
          ].map(t => <InfoCard key={t.title} title={t.title} badge={t.badge} note={t.note} />)}
        </> },
        { label: "Buchung & Ablauf", content: <>
          <ChecklistBlock id="training-ablauf" items={[
            "Buchung über Website oder direkt an der Location",
            "Trainer wird mindestens 15 Min vorher informiert",
            "Tisch / Trainingsbereich separat reservieren (nicht für andere Gäste)",
            "Schläger und Bälle bereitstellen",
            "Ballroboter bereitstellen falls gewünscht (vorher Verfügbarkeit prüfen)",
            "Wasser bereitstellen",
            "Nach Training: kurze Rückmeldung vom Gast einholen",
          ]} />
          <Highlight>Training-Gäste sind oft die treusten Stammkunden. Immer VIP-Service — sie kennen das Haus und bringen Freunde mit.</Highlight>
        </> },
        { label: "Gäste richtig beraten", content: <>
          <p style={styles.body}>Wenn ein Gast fragt ob er ein Training buchen soll — hilf ihm die richtige Wahl zu treffen:</p>
          {[
            { title: "«Ich bin Anfänger»", note: "→ Gruppen-Training empfehlen: günstiger, geselliger, richtig für Einstieg. Oder Kids-Training für Kinder." },
            { title: "«Ich will gezielt besser werden»", note: "→ Einzel-Training empfehlen: Trainer fokussiert komplett auf dich, schnellster Fortschritt." },
            { title: "«Wir sind ein Team / Firma»", note: "→ Corporate Training: massg­eschneidert, auch als Vorbereitung für Events kombinierbar." },
            { title: "«Wie oft soll ich kommen?»", note: "→ 1x pro Woche ist ideal für spürbaren Fortschritt. Alle 2 Wochen als Minimum empfehlen." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
        </> },
      ]}
    />
  ),

  turnier: (
    <SectionWithSteps title="Turnier" eyebrow="Formate & Ablauf"
      intro="Turniere sind ein Highlight jedes Events — du kennst alle Formate und kannst sie reibungslos durchführen."
      steps={[
        { label: "Basis-Regeln", content: <>
          <BulletList items={["Spiel auf 11 Punkte", "2 Aufschläge pro Spieler, wechseln nach je 2", "Ball muss auf eigener Seite aufspringen, dann über Netz", "Bei 10:10: nach jedem Punkt wechseln", "Jedes Spiel sofort eintragen"]} />
          <InfoCard title="Doppel-Regeln" note="Aufschlag immer diagonal (rechts → links). Spieler schlagen abwechselnd — nie zweimal hintereinander. 2 Aufschläge pro Spielerpaar, dann Wechsel. Gleiche Punktregel: 11 Punkte, 2 Punkte Vorsprung nötig." />
        </> },
        { label: "Formate", content: <>
          {[
            { title: "Einfach KO",         note: "Jeder verliert einmal → raus. Schnell, klar, spannend. Ideal für grosse Gruppen und kurze Zeit." },
            { title: "Doppel KO",          note: "Standard bei PPL. Jeder darf einmal verlieren — in den Loser Bracket. Erst nach zweiter Niederlage raus. Mehr Spiele, fairer." },
            { title: "Gruppenphase + KO",  note: "Erst Gruppen, dann KO-Finale. Mehr Spiele für jeden. Ab 12 Teilnehmern sinnvoll." },
            { title: "Rundlauf-Turnier",   note: "Alle gegen alle im Schnelldurchlauf — entspannt, für lockere Events und kleine Gruppen." },
            { title: "Team-Turnier",       note: "Teams mit 2–4 Spielern gegeneinander. Perfekt für Firmenevents — stärkt Teamgefühl." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
        </> },
        { label: "Digitales Turnier-Tool", content: <>
          <InfoCard title="PPL Turnier-Tool" note="Auf pingponglounge.ch/turnier — kein Login nötig. Läuft im Browser auf Tablet oder Laptop. Daten bleiben lokal gespeichert bis du «Neu starten» drückst." />
          <ChecklistBlock id="turnier-setup" items={[
            "Browser öffnen: pingponglounge.ch/turnier",
            "Spielart wählen: Einzel oder Doppel",
            "Modus wählen: Einfach KO oder Doppel KO",
            "Anzahl Slots wählen (8 / 16 / 32 passend zur Gruppe)",
            "Teilnehmer eingeben (Namen, Reihenfolge egal)",
            "«Turnier starten» → Bracket wird automatisch generiert",
            "Nach jedem Spiel: Sieger im Bracket antippen",
            "Screen / Beamer anschliessen für alle sichtbar",
          ]} />
          <Highlight>Tablet oder Laptop gut sichtbar aufstellen — Gäste sollen den Bracket jederzeit sehen können. Das erhöht die Spannung massiv.</Highlight>
        </> },
        { label: "Turnierbaum managen", content: <>
          <ChecklistBlock id="turnier-manage" items={[
            "Gruppen-Einteilung vor Event im Tool vorbereiten",
            "Screen/Beamer verbinden — Bracket sichtbar für alle",
            "Ergebnisse sofort nach jedem Spiel eintragen",
            "Nächste Paarung sofort ansagen (kein Leerlauf)",
            "Tempo hoch halten — keine langen Wartezeiten zwischen Spielen",
            "Loser Bracket separat im Auge behalten (bei Doppel KO)",
            "Finale ankündigen — Spannung aufbauen",
            "Champion krönen: Name laut ansagen, Applaus führen",
          ]} />
        </> },
        { label: "Bei Events — Moderation", content: <>
          <BulletList items={["Spieler motivieren und anfeuern", "Chancengleichheit sicherstellen — alle haben Spass, nicht nur die Besten", "Bei Regelfragen: klar und sofort entscheiden, nicht diskutieren", "Spannung aufbauen bei Entscheidungsspielen (Countdown, Kommentare)", "Bei engen Spielen: Publikum aktivieren («Wer gewinnt?»)"]} />
          {[
            { do: "Sieger feiern und Verlierer trösten", dont: "Nur auf den Gewinner fokussieren" },
            { do: "Tempo hoch halten zwischen den Spielen", dont: "Lange Pausen entstehen lassen" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
          <Highlight>Ein gut moderiertes Turnier ist oft der Highlight-Moment des ganzen Events. Du machst den Unterschied.</Highlight>
        </> },
      ]}
    />
  ),
  "oerlikon-ops": (
    <SectionWithSteps title="Oerlikon" eyebrow="Standort-Ablaufplan"
      intro="Alles was du für eine Schicht in Oerlikon wissen musst — Schritt für Schritt. Hake jeden Punkt ab bevor du weitermachst."
      steps={[
        { label: "Öffnen & Zugang", content: <>
          <ChecklistBlock id="oe-zugang" items={[
            "Zur Schlüsselbox links bei den Treppen gehen",
            "Code eingeben: 8050",
            "Schlüssel entnehmen",
            "Erste Tür öffnen",
            "Zweite Tür öffnen",
            "Schlüssel wieder zurück in die Schlüsselbox legen",
          ]} />
          <Highlight>Schlüssel IMMER zurücklegen — nie mitnehmen.</Highlight>
        </> },

        { label: "Licht & Clubbeleuchtung", content: <>
          <ChecklistBlock id="oe-licht" items={[
            "Beim ersten Eingang rechts: Ping Pong Lounge Schild einschalten",
            "Licht beim Computer neben dem DJ-Stand einschalten",
            "In der Fader-Unit: Master-Regler auf 100% stellen",
            "Pingpong-Lichter einschalten",
            "Hauptschalter für die Spielfeldbeleuchtung aktivieren",
            "Alle Leuchten hell genug einstellen — Gäste müssen den Ball klar sehen",
            "WC-Lampe einschalten",
            "Cocktail-Schild einschalten",
            "Bar-Schilder und Barbeleuchtung einschalten",
          ]} />
        </> },

        { label: "Automaten einschalten", content: <>
          <p style={styles.body}>Dart und Flipperautomaten müssen vor Öffnung laufen.</p>
          {[
            { title: "Dart", note: "Gerät hinten einschalten · Zusätzlich Strom bei der Steckdose aktivieren" },
            { title: "Flipperautomat 1", note: "Schalter unten rechts in der Mitte hochstellen" },
            { title: "Flipperautomat 2", note: "Schalter ganz unten rechts unter dem Spielfeld einschalten" },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
          <ChecklistBlock id="oe-automaten" items={[
            "Dart: hinten einschalten",
            "Dart: Steckdose aktivieren",
            "Flipperautomat 1: Schalter unten rechts Mitte hochstellen",
            "Flipperautomat 2: Schalter ganz unten rechts unter Spielfeld einschalten",
          ]} />
        </> },

        { label: "Musik", content: <>
          <ChecklistBlock id="oe-musik" items={[
            "Handy beim DJ-Stand einschalten",
            "Code eingeben: 8050",
            "Hinter dem DJ-Pult: Hauptschalter einschalten",
            "Musiksystem prüfen — Ton läuft?",
            "Lautstärke: moderat beim Opening, steigern mit Gästeanzahl",
          ]} />
          <Highlight>Handy-Code und Schlüsselbox-Code sind identisch: 8050</Highlight>
        </> },

        { label: "Ping-Pong Aufbau", content: <>
          <ChecklistBlock id="oe-pingpong" items={[
            "Pingpong-Tische aus dem kleinen Raum beim Dart holen",
            "Tische aufstellen",
            "Netze montieren und Spannung prüfen",
            "Pingpong-Bälle aus dem Schrank im gleichen Raum holen",
            "Zwischen den Tischen Hochtische platzieren",
            "Ballschalen auf den Hochtischen aufstellen",
            "Beim Eingangsbereich unter der grossen Lampe: Beerpong-Tisch aufstellen",
          ]} />
          <Highlight>Material (Netze, Bälle, Schläger) befindet sich im Schrank im Raum beim Dart.</Highlight>
        </> },

        { label: "Bar & Küche", content: <>
          <ChecklistBlock id="oe-bar" items={[
            "Bar vorbereiten (Speedrack, Eis, Früchte)",
            "Getränke kontrollieren und auffüllen",
            "Kühlschrank Temperatur prüfen",
            "Geschirrspüler einschalten",
            "Ofen einschalten und auf Temperatur bringen",
            "Wechselgeld prüfen (falls nicht cashless)",
            "Kasse starten",
          ]} />
        </> },

        { label: "Schichtende — Standard", content: <>
          <ChecklistBlock id="oe-closing-std" items={[
            "Bar aufräumen und reinigen",
            "Pingpong-Bälle einsammeln",
            "Material einsammeln",
            "Tagesabschluss bei der Kasse durchführen",
            "Kasse abmelden",
            "App aktualisieren (Trinkgeld wird übertragen)",
            "Alle Lichter ausschalten",
            "Automaten ausschalten (Dart + Flipper)",
            "Location abschliessen",
          ]} />
          <InfoCard title="Kassen-Code" note="Eingangscode beim Kassengerät: 70 / 7070. Danach App aktualisieren damit Trinkgeld übertragen wird." />
        </> },

        { label: "Schichtende — Freitag / Spezielle Tage", content: <>
          <p style={styles.body}>Wenn die Lounge am nächsten Tag geschlossen ist — vollständiger Abbau:</p>
          <ChecklistBlock id="oe-closing-fri" items={[
            "Alle Pingpong-Tische abbauen",
            "Netze und Zubehör versorgen",
            "Gesamtes Material in den Schrank räumen",
            "Tische und Schrank zurück in den Raum stellen",
            "Zwei Tische mit schwarzer Seite stehen lassen",
            "Bar komplett reinigen und aufräumen",
            "Alles ausschalten",
            "Location abschliessen",
          ]} />
        </> },

        { label: "Leergut & Karton", content: <>
          <InfoCard title="Leergut" note="Dienstags oder nach Absprache mit Linda rausstellen. Standort: nächste Tür nach dem Männer-WC." />
          <InfoCard title="Kartonsammlung" note="Jede 2. Mittwoch: Karton bündeln und rausstellen. Abholung am Donnerstag. Offizielle Kartonsammlung Stadt Zürich beachten." />
          <ChecklistBlock id="oe-leergut" items={[
            "Leergut: dienstags rausstellen (nächste Tür nach Männer-WC)",
            "Karton: jede 2. Mittwoch bündeln und rausstellen",
          ]} />
        </> },

        { label: "Kontakte Oerlikon", content: <>
          {[
            { title: "Oliver Hinnen — Geschäftsführung", note: "+41 79 209 05 03 · Bei strategischen Entscheidungen, grösseren Problemen, Eskalationen" },
            { title: "Elia Schmid — Operations", note: "+41 78 907 89 04 · Bei operativen Fragen, Schicht-Problemen, Mitarbeiter-Themen" },
            { title: "Linda — Ansprechpartnerin", note: "+41 79 877 44 41 · Leergut-Absprachen und standortspezifische Fragen" },
          ].map(c => <InfoCard key={c.title} title={c.title} note={c.note} />)}
          <Highlight>Im Notfall immer zuerst Elia — bei grösseren Problemen Oliver beiziehen.</Highlight>
        </> },
      ]}
    />
  ),

  kommunikation: (
    <SectionWithSteps title="Kommunikation" eyebrow="Gruppen · Zuständigkeiten · Eskalation"
      intro="Klare Kommunikation ist die Basis für reibungslose Abläufe. Du weisst wer für was zuständig ist und über welchen Kanal du kommunizierst."
      steps={[
        { label: "WhatsApp-Gruppen", content: <>
          {[
            { title: "Abrechnung Teamevents PPL", note: "Für: Rechnungen nach Events, Quittungen, Einkaufsbelege. Wer: alle Filialleiter + Geschäftsleitung. Wann: direkt nach jedem Event." },
            { title: "Team [Standort]", note: "Für: tagesaktuelle Kommunikation am Standort, Schichtwechsel, kurzfristige Infos. Wer: alle Mitarbeiter des Standorts." },
            { title: "PPL Allgemein", note: "Für: standortübergreifende Infos, Updates von Geschäftsleitung, wichtige Ankündigungen. Wer: alle PPL-Mitarbeiter." },
          ].map(g => <InfoCard key={g.title} title={g.title} note={g.note} />)}
          <Highlight>Wichtig: Keine privaten Themen in Arbeitsgruppen. Arbeitsrelevantes gehört in die richtige Gruppe — nicht in DMs die andere nicht sehen.</Highlight>
        </> },
        { label: "Wer ist für was zuständig", content: <>
          {[
            { title: "Oliver Hinnen — Founder", note: "Strategie, grosse Entscheidungen, Kundenbeschwerden die eskaliert wurden, externe Partner, Budget. Kontakt: info@pingponglounge.ch" },
            { title: "Elia — Operations", note: "Tagesoperations, Mitarbeiter-Themen, Ablaufprobleme, Eskalationen während Events, Einkauf & Logistik." },
            { title: "Filialleiter — vor Ort", note: "Alles was am Standort passiert. Erste Ansprechperson für das Team. Eskaliert zu Elia oder Oliver wenn nötig." },
            { title: "Entertainer / Trainer / Bar", note: "Zuständig für ihre Rolle während Events und Schichten. Bei Problemen: sofort Filialleiter informieren." },
          ].map(c => <InfoCard key={c.title} title={c.title} note={c.note} />)}
        </> },
        { label: "Eskalationsweg", content: <>
          <p style={styles.body}>Bei Problemen gilt immer dieser Weg — von unten nach oben:</p>
          {[
            { title: "Stufe 1 — Selbst lösen", note: "Kleine Probleme (Reklamation, technisches Problem, Gast-Frage) eigenständig lösen. Immer zuerst." },
            { title: "Stufe 2 — Filialleiter", note: "Problem übersteigt deine Kompetenz oder du bist unsicher. Filialleiter sofort informieren." },
            { title: "Stufe 3 — Elia", note: "Filialleiter kann es nicht lösen oder es ist ein Ops-Problem (Einkauf, Personal, Abläufe)." },
            { title: "Stufe 4 — Oliver", note: "Strategische Entscheidungen, externe Partner, Beschwerden die nicht gelöst werden konnten." },
          ].map(s => <InfoCard key={s.title} title={s.title} note={s.note} />)}
          <Highlight>Niemals warten bis es zu gross wird. Lieber einmal zu früh eskalieren als zu spät.</Highlight>
        </> },
        { label: "Abwesenheit & Krankheit", content: <>
          <ChecklistBlock id="kom-abwesenheit" items={[
            "Krankheit: so früh wie möglich — mindestens 2 Stunden vor Schichtbeginn — per WhatsApp melden",
            "Filialleiter direkt anschreiben (nicht nur in Gruppe)",
            "Wenn möglich: Ersatz selbst organisieren und melden",
            "Arztzeugnis: bei Krankheit über 3 Tage erforderlich",
            "Urlaub / Abwesenheit: mind. 2 Wochen im Voraus beim Filialleiter anmelden",
            "Keine No-Shows — unentschuldigtes Fernbleiben wird besprochen",
          ]} />
          {[
            { do: "Früh melden, Lösungen vorschlagen", dont: "Kurz vor Schicht oder gar nicht melden" },
            { do: "Direkt beim Filialleiter melden", dont: "Nur in der Gruppe schreiben und hoffen" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
        </> },
      ]}
    />
  ),

  socialmedia: (
    <SectionWithSteps title="Social Media" eyebrow="Instagram · TikTok · Facebook"
      intro="PPL Social Media ist Teil deiner Rolle — du weisst wie PPL klingt, was du posten darfst und was nicht."
      steps={[
        { label: "Wer darf posten", content: <>
          <InfoCard title="Offizielle Kanäle" note="Nur Filialleiter und durch Oliver freigegebene Personen posten auf den offiziellen PPL-Kanälen (@pingponglounge). Kein eigenständiges Posten ohne Freigabe." />
          <InfoCard title="Eigene Kanäle & Stories" note="Du darfst PPL auf deinen privaten Kanälen teilen und markieren (@pingponglounge). Stories von Events sind willkommen — aber Regeln beachten (kein Alkohol prominent, keine Gäste ohne Einverständnis)." />
          <Highlight>Im Zweifel: zuerst fragen. Ein falscher Post ist schwerer zu löschen als er zu verhindern gewesen wäre.</Highlight>
        </> },
        { label: "Wie PPL klingt", content: <>
          <p style={styles.body}>PPL hat einen klaren Ton — kurz, direkt, selbstbewusst. Kein Blabla.</p>
          {[
            { title: "✓ So klingt PPL", note: "«Heute Abend. Oerlikon. Komm vorbei.» · «Neon. Drinks. Rundlauf.» · «7 Tische. Du weisst was zu tun ist.»" },
            { title: "✗ So klingt PPL nicht", note: "«Wir freuen uns euch einzuladen!!!» · «Ping Pong macht Spass für alle!» · «Tolles Event 🎉🎊🥳»" },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
          <BulletList items={[
            "Kurz & direkt — max. 3 Zeilen. Kein Aufsatz.",
            "Zeigen, nicht erklären — kein «Wir bieten...»",
            "Du — direkt, persönlich. Nie Sie.",
            "Emojis: max. 1–2 pro Post. Passend: 🌙 🥂 🏓 ⚡ 🎯",
          ]} />
        </> },
        { label: "Die 4 Content-Themen", content: <>
          {[
            { title: "Atmosphäre (25%)", note: "Neon, Lounge, Tische, Licht, Drinks auf dem Tresen. Caption: 1–2 Zeilen, evokativ." },
            { title: "Sport (25%)", note: "Action, Rallye, Technik, Turnier, Bewegung. Caption: direkt, energetisch." },
            { title: "Events (25%)", note: "Event-Name, Datum, Standort, Plätze, CTA. Caption: alle Infos, CTA immer." },
            { title: "Community (25%)", note: "Echte Gesichter, Stammgäste, Team, Momente. Caption: warm, persönlich, einen Namen nennen." },
          ].map(t => <InfoCard key={t.title} title={t.title} note={t.note} />)}
        </> },
        { label: "Plattformen & Frequenz", content: <>
          {[
            { title: "Instagram Feed / Reel", badge: "3–4×/Woche", note: "Hochwertige Fotos und kurze Reels. 8–12 Hashtags. Hauptkanal." },
            { title: "Instagram Story", badge: "täglich", note: "Lockerer, spontaner — hinter den Kulissen, Events, Momente. 3–5 Hashtags." },
            { title: "TikTok", badge: "nach Kapazität", note: "Kurze, energetische Videos — Rundlauf, Rallye, Fun Moments. Viral-Potenzial." },
            { title: "Facebook", badge: "nur Events", note: "Nur für Event-Ankündigungen. Wenige organische Posts, dafür Reichweite durch Events." },
          ].map(t => <InfoCard key={t.title} title={t.title} badge={t.badge} note={t.note} />)}
          <Highlight>Jeden Montag: 20 Minuten Wochenplanung. Was passiert diese Woche? Was posten wir?</Highlight>
        </> },
        { label: "Was NIE gepostet wird", content: <>
          <BulletList items={[
            "Gäste erkennbar ohne deren Einverständnis",
            "Alkohol prominent im Vordergrund (Kinder könnten folgen)",
            "Negative Kommentare über Gäste, Mitarbeiter, Konkurrenz",
            "Preise oder Angebote ohne Freigabe von Oliver",
            "Private Inhalte über Mitarbeiter oder interne Abläufe",
            "Fotos bei schlechter Qualität — lieber kein Post als ein schlechter",
          ]} />
          {[
            { do: "Freigabe holen wenn unsicher", dont: "Einfach posten und hoffen" },
            { do: "Qualität über Quantität", dont: "Schnell posten ohne nachzudenken" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
          <Highlight>Der Instagram-Account ist das digitale Gesicht von PPL. Jeder Post zählt.</Highlight>
        </> },
      ]}
    />
  ),

  notfall: (
    <SectionWithSteps title="Notfall" eyebrow="Sicherheit · Erste Hilfe · Eskalation"
      intro="Notfälle passieren selten — aber wenn, reagierst du ruhig, schnell und richtig. Diese Seite kennst du auswendig."
      steps={[
        { label: "Notrufnummern", content: <>
          {[
            { title: "144 — Sanitäter / Notarzt", note: "Bei medizinischen Notfällen, Verletzungen, Ohnmacht, Herzprobleme. Adresse der Location bereithalten." },
            { title: "118 — Feuerwehr", note: "Bei Feuer, Rauch, Gasgeruch. Sofort anrufen, nicht selbst löschen versuchen wenn zu gross." },
            { title: "117 — Polizei", note: "Bei Schlägerei, Diebstahl, bedrohlichem Verhalten, wenn Situation ausser Kontrolle gerät." },
            { title: "112 — Euronotruf", note: "Funktioniert überall in Europa, auch ohne SIM-Guthaben. Leitet automatisch weiter." },
          ].map(n => <InfoCard key={n.title} title={n.title} note={n.note} />)}
          <Highlight>Standort-Adresse immer parat haben wenn du den Notruf wählst — Einsatzkräfte fragen als erstes danach.</Highlight>
        </> },
        { label: "Feuer", content: <>
          <ChecklistBlock id="notfall-feuer" items={[
            "Ruhe bewahren — keine Panik verbreiten",
            "Feuermelder auslösen (wenn vorhanden)",
            "118 anrufen — Adresse, was brennt, wie viele Personen",
            "Gäste ruhig und zügig evakuieren: «Bitte alle raus, wir verlassen das Gebäude»",
            "Niemand soll Sachen holen — sofort nach draussen",
            "Türen schliessen (nicht abschliessen) beim Verlassen",
            "Sammelplatz: draussen, weg vom Gebäude",
            "Sicherstellen dass alle draussen sind",
            "Oliver und Elia sofort informieren",
            "Auf Feuerwehr warten — niemand betritt das Gebäude wieder ohne Freigabe",
          ]} />
        </> },
        { label: "Medizinischer Notfall", content: <>
          <ChecklistBlock id="notfall-medizin" items={[
            "Ruhe bewahren, zur Person hingehen",
            "Bewusstsein prüfen: ansprechen, sanft berühren",
            "Wenn bewusstlos und atmet: stabile Seitenlage",
            "Wenn bewusstlos und atmet nicht: 144 anrufen, Reanimation beginnen (30 Drücken, 2 Beatmungen)",
            "144 anrufen — Zustand beschreiben, Adresse nennen",
            "Anderen Mitarbeiter schicken um Sanitäter reinzuführen",
            "Gäste respektvoll auf Distanz halten",
            "Filialleiter / Oliver sofort informieren",
          ]} />
          <InfoCard title="Erste Hilfe Material" note="Standort des Erste-Hilfe-Koffers beim Filialleiter erfragen — jeder Standort hat einen. Inhalt regelmässig kontrollieren." />
        </> },
        { label: "Schwieriger Gast / Eskalation", content: <>
          <p style={styles.body}>Bei aggressivem, bedrohlichem oder unkontrollierbarem Verhalten:</p>
          <ChecklistBlock id="notfall-gast" items={[
            "Ruhe bewahren — Stimme ruhig, Körpersprache offen",
            "Nicht alleine konfrontieren — Filialleiter sofort beiziehen",
            "Andere Gäste diskret auf Distanz bringen",
            "Klare, ruhige Ansage: «Ich bitte Sie, ruhig zu bleiben»",
            "Wenn keine Beruhigung möglich: Location verlassen bitten",
            "Bei körperlicher Bedrohung: sofort 117 (Polizei)",
            "Nie selbst körperlich eingreifen — Sicherheit geht vor",
            "Nach Vorfall: alles dokumentieren (Zeit, Beschreibung, Zeugen)",
          ]} />
          {[
            { do: "Ruhig, professionell, distanziert bleiben", dont: "Auf Provokationen eingehen" },
            { do: "Team informieren, gemeinsam handeln", dont: "Alleine eskalieren lassen" },
            { do: "Im Zweifel sofort Polizei rufen", dont: "Situation selbst «lösen» wollen" },
          ].map((item, i) => <DosDonts key={i} doText={item.do} dontText={item.dont} />)}
        </> },
        { label: "Diebstahl & Sachschaden", content: <>
          <InfoCard title="Bei Diebstahl" note="Nie selbst konfrontieren — Sicherheit geht vor. Täter beobachten und beschreiben (Aussehen, Kleidung). 117 anrufen. Filialleiter und Oliver informieren. Kameraaufnahmen sichern (nicht löschen)." />
          <InfoCard title="Bei Sachschaden" note="Schaden dokumentieren (Foto). Gäste sicher aus dem Bereich bringen. Filialleiter informieren. Versicherungsfall: Oliver entscheidet über Meldung." />
          <ChecklistBlock id="notfall-diebstahl" items={[
            "Täter nicht konfrontieren",
            "Genaue Beschreibung merken (Aussehen, Kleidung, Richtung)",
            "117 anrufen wenn Täter noch vor Ort",
            "Kameraaufnahmen sichern — nicht löschen",
            "Filialleiter sofort informieren",
            "Vorfall schriftlich dokumentieren (Zeit, Beschreibung)",
          ]} />
          <Highlight>Deine Sicherheit geht immer vor. Kein Geld und keine Ware ist es wert, sich in Gefahr zu bringen.</Highlight>
        </> },
      ]}
    />
  ),

};

// ─── SMALL COMPONENTS ───────────────────────────────────────────────────────

function Section({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "6px" }}>{eyebrow}</p>
      <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "8px" }}>
        {title}
      </h2>
      <div style={{ height: "3px", width: "32px", background: "#FF00C8", borderRadius: "2px", marginBottom: "28px" }} />
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display font-black uppercase" style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#A8AAB2", marginTop: "28px", marginBottom: "10px" }}>
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map(item => (
        <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
          <span style={{ color: "#FF00C8", fontSize: "10px", marginTop: "5px", flexShrink: 0 }}>●</span>
          <span style={{ fontSize: "17px", lineHeight: 1.65, color: "#FFFFFF" }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "rgba(255,0,200,0.06)", border: "1px solid rgba(255,0,200,0.22)", borderLeft: "3px solid #FF00C8", borderRadius: "8px", padding: "14px 18px", marginTop: "24px" }}>
      <p className="font-display font-bold text-cream" style={{ fontSize: "16px", lineHeight: 1.6 }}>{children}</p>
    </div>
  );
}

function InfoCard({ title, sub, badge, note }: { title: string; sub?: string; badge?: string; note?: string }) {
  return (
    <div style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "14px 16px", marginBottom: "8px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: sub || note ? "4px" : 0 }}>
        <span className="font-display font-black text-cream uppercase" style={{ fontSize: "16px" }}>{title}</span>
        {badge && <span className="font-display font-bold" style={{ fontSize: "11px", color: "#1FD1C4", letterSpacing: "0.08em" }}>{badge}</span>}
      </div>
      {sub && <p style={{ fontSize: "14px", color: "#A8AAB2", marginBottom: note ? "4px" : 0 }}>{sub}</p>}
      {note && <p style={{ fontSize: "16px", color: "#FFFFFF", lineHeight: 1.5 }}>{note}</p>}
    </div>
  );
}

function GameCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "12px 16px", marginBottom: "8px" }}>
      <span className="font-display font-black text-cream uppercase" style={{ fontSize: "16px" }}>{title}</span>
      <p style={{ fontSize: "16px", color: "#FFFFFF", marginTop: "4px", lineHeight: 1.5 }}>{desc}</p>
    </div>
  );
}

function DosDonts({ doText, dontText }: { doText: string; dontText: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
      <div style={{ background: "rgba(31,209,196,0.06)", border: "1px solid rgba(31,209,196,0.2)", borderRadius: "6px", padding: "10px 12px" }}>
        <p style={{ fontSize: "10px", color: "#1FD1C4", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>✓ Do</p>
        <p style={{ fontSize: "15px", color: "#FFFFFF", lineHeight: 1.5 }}>{doText}</p>
      </div>
      <div style={{ background: "rgba(255,76,76,0.05)", border: "1px solid rgba(255,76,76,0.2)", borderRadius: "6px", padding: "10px 12px" }}>
        <p style={{ fontSize: "10px", color: "#FF4C4C", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>✗ Don&apos;t</p>
        <p style={{ fontSize: "15px", color: "#FFFFFF", lineHeight: 1.5 }}>{dontText}</p>
      </div>
    </div>
  );
}

function LevelBadge({ level, color, desc }: { level: string; color: string; desc: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "#15161A", border: "1px solid #26282E", borderLeft: `3px solid ${color}`, borderRadius: "6px", padding: "10px 14px", marginBottom: "8px" }}>
      <span style={{ fontSize: "11px", color, fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em", flexShrink: 0, minWidth: "110px" }}>{level}</span>
      <span style={{ fontSize: "16px", color: "#FFFFFF" }}>{desc}</span>
    </div>
  );
}

function ChecklistBlock({ id, items }: { id: string; items: string[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  function toggle(item: string) { setChecked(c => ({ ...c, [`${id}__${item}`]: !c[`${id}__${item}`] })); }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {items.map(item => {
        const isChecked = !!checked[`${id}__${item}`];
        return (
          <button key={item} onClick={() => toggle(item)} style={{ display: "flex", alignItems: "center", gap: "10px", background: isChecked ? "rgba(31,209,196,0.06)" : "#15161A", border: `1px solid ${isChecked ? "rgba(31,209,196,0.3)" : "#26282E"}`, borderRadius: "6px", padding: "9px 12px", cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}>
            <span style={{ width: "16px", height: "16px", borderRadius: "3px", border: `1.5px solid ${isChecked ? "#1FD1C4" : "#34373F"}`, background: isChecked ? "#1FD1C4" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
              {isChecked && <svg viewBox="0 0 10 8" style={{ width: "9px", height: "9px" }}><path d="M1 4l2.5 2.5L9 1" stroke="#0A0A0C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>}
            </span>
            <span style={{ fontSize: "16px", color: isChecked ? "#1FD1C4" : "#FFFFFF", textDecoration: isChecked ? "line-through" : "none", transition: "all 0.15s" }}>{item}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── ONBOARDING SECTION ─────────────────────────────────────────────────────

function OnboardingSection({ navigate, staffName }: { navigate: (id: string) => void; staffName: string }) {
  const [role, setRole] = useState<OnboardingRoleId | null>(null);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  // Load from sessionStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedRole = sessionStorage.getItem("ppl-ob-role") as OnboardingRoleId | null;
    const savedStep = parseInt(sessionStorage.getItem("ppl-ob-step") || "0", 10);
    const savedCompleted = JSON.parse(sessionStorage.getItem("ppl-ob-completed") || "[]") as string[];
    if (savedRole) { setRole(savedRole); setStep(savedStep); setCompleted(savedCompleted); }
  }, []);

  function save(r: OnboardingRoleId | null, s: number, c: string[]) {
    if (typeof window === "undefined") return;
    if (r) sessionStorage.setItem("ppl-ob-role", r);
    sessionStorage.setItem("ppl-ob-step", String(s));
    sessionStorage.setItem("ppl-ob-completed", JSON.stringify(c));
  }

  function selectRole(r: OnboardingRoleId) {
    setRole(r); setStep(0); setCompleted([]);
    save(r, 0, []);
  }

  function resetRole() {
    setRole(null); setStep(0); setCompleted([]);
    sessionStorage.removeItem("ppl-ob-role");
    sessionStorage.removeItem("ppl-ob-step");
    sessionStorage.removeItem("ppl-ob-completed");
  }

  function goToStep(idx: number, steps: readonly string[]) {
    const newCompleted = [...completed];
    if (idx > step) {
      // mark current as completed
      if (!newCompleted.includes(steps[step])) newCompleted.push(steps[step]);
    }
    setStep(idx);
    setCompleted(newCompleted);
    save(role, idx, newCompleted);
    navigate(steps[idx]);
  }

  function markDone(steps: readonly string[]) {
    const newCompleted = [...completed];
    if (!newCompleted.includes(steps[step])) newCompleted.push(steps[step]);
    const nextStep = step + 1;
    if (nextStep < steps.length) {
      setStep(nextStep);
      setCompleted(newCompleted);
      save(role, nextStep, newCompleted);
      navigate(steps[nextStep]);
    } else {
      setCompleted(newCompleted);
      save(role, step, newCompleted);
    }
  }

  // ── No role yet: role picker ──────────────────────────────────────────────
  if (!role) {
    return (
      <div>
        <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "6px" }}>Willkommen</p>
        <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "8px" }}>
          Onboarding
        </h2>
        <div style={{ height: "3px", width: "32px", background: "#FF00C8", borderRadius: "2px", marginBottom: "24px" }} />
        <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#A8AAB2", marginBottom: "28px" }}>
          {staffName ? `Hey ${staffName} 👋 — w` : "W"}ähle deine Rolle. Wir führen dich durch alles was du wissen musst.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
          {ONBOARDING_ROLES.map(r => (
            <button
              key={r.id}
              onClick={() => selectRole(r.id)}
              style={{
                background: "#15161A",
                border: `1px solid #26282E`,
                borderLeft: `3px solid ${r.color}`,
                borderRadius: "10px",
                padding: "18px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>{r.emoji}</div>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "16px", color: "#F5F1E8", marginBottom: "4px" }}>{r.label}</p>
              <p style={{ fontSize: "12px", color: "#7E8088" }}>{r.desc}</p>
              <p style={{ fontSize: "11px", color: r.color, fontFamily: "var(--font-display)", fontWeight: 700, marginTop: "10px" }}>{r.steps.length} Themen →</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Role selected: show progress overview ─────────────────────────────────
  const roleConfig = ONBOARDING_ROLES.find(r => r.id === role)!;
  const steps = roleConfig.steps;
  const allDone = steps.every(s => completed.includes(s));
  const progress = Math.round((completed.length / steps.length) * 100);

  return (
    <div>
      <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "6px" }}>Onboarding</p>
      <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "8px" }}>
        {roleConfig.label}
      </h2>
      <div style={{ height: "3px", width: "32px", background: roleConfig.color, borderRadius: "2px", marginBottom: "20px" }} />

      {/* Progress bar */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "11px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 700 }}>Fortschritt</span>
          <span style={{ fontSize: "11px", color: roleConfig.color, fontFamily: "var(--font-display)", fontWeight: 700 }}>{completed.length}/{steps.length}</span>
        </div>
        <div style={{ background: "#26282E", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
          <div style={{ height: "100%", background: roleConfig.color, borderRadius: "4px", width: `${progress}%`, transition: "width 0.3s ease" }} />
        </div>
      </div>

      {/* Step list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "28px" }}>
        {steps.map((s, i) => {
          const isDone = completed.includes(s);
          const isCurrent = i === step;
          return (
            <button
              key={s}
              onClick={() => goToStep(i, steps)}
              style={{
                display: "flex", alignItems: "center", gap: "12px",
                background: isCurrent ? `${roleConfig.color}12` : isDone ? "rgba(31,209,196,0.05)" : "#15161A",
                border: `1px solid ${isCurrent ? roleConfig.color + "44" : isDone ? "rgba(31,209,196,0.25)" : "#26282E"}`,
                borderRadius: "8px",
                padding: "12px 14px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              {/* Step indicator */}
              <div style={{
                width: "24px", height: "24px", borderRadius: "50%",
                background: isDone ? "#1FD1C4" : isCurrent ? roleConfig.color : "#26282E",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                {isDone ? (
                  <svg viewBox="0 0 10 8" style={{ width: "10px", height: "10px" }}><path d="M1 4l2.5 2.5L9 1" stroke="#0A0A0C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
                ) : (
                  <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: isCurrent ? "#0A0A0C" : "#7E8088" }}>{i + 1}</span>
                )}
              </div>
              <span style={{
                fontFamily: "var(--font-display)", fontWeight: 700,
                fontSize: "14px",
                color: isCurrent ? roleConfig.color : isDone ? "#1FD1C4" : "#A8AAB2",
                textTransform: "uppercase" as const, letterSpacing: "0.06em",
              }}>
                {STEP_LABELS[s] || s}
              </span>
              {isCurrent && !isDone && (
                <span style={{ marginLeft: "auto", fontSize: "10px", color: roleConfig.color, fontFamily: "var(--font-display)", fontWeight: 700 }}>Aktuell</span>
              )}
              {isDone && (
                <span style={{ marginLeft: "auto", fontSize: "10px", color: "#1FD1C4", fontFamily: "var(--font-display)", fontWeight: 700 }}>Fertig ✓</span>
              )}
            </button>
          );
        })}
      </div>

      {/* CTA */}
      {allDone ? (
        <div style={{ background: "rgba(31,209,196,0.06)", border: "1px solid rgba(31,209,196,0.25)", borderLeft: "3px solid #1FD1C4", borderRadius: "8px", padding: "18px", marginBottom: "20px" }}>
          <p className="font-display font-bold text-cream" style={{ fontSize: "15px", marginBottom: "4px" }}>🎉 Onboarding abgeschlossen!</p>
          <p style={{ fontSize: "13px", color: "#A8AAB2" }}>Du hast alle Themen für {roleConfig.label} durchgearbeitet. Nutze die Navigation links um jederzeit nachzuschlagen.</p>
        </div>
      ) : (
        <button
          onClick={() => goToStep(step, steps)}
          style={{
            background: roleConfig.color, border: "none", borderRadius: "10px",
            padding: "14px 24px", cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px",
            color: "#0A0A0C", textTransform: "uppercase" as const, letterSpacing: "0.06em",
            marginBottom: "12px", display: "block", width: "100%",
          }}
        >
          {completed.length === 0 ? `Starten — ${STEP_LABELS[steps[0]]}` : `Weiter — ${STEP_LABELS[steps[step]]}`}
        </button>
      )}

      {/* Mark current as done button (shown when viewing a step) */}
      {!allDone && (
        <button
          onClick={() => markDone(steps)}
          style={{
            background: "transparent", border: "1px solid #26282E", borderRadius: "10px",
            padding: "12px 24px", cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px",
            color: "#7E8088", textTransform: "uppercase" as const, letterSpacing: "0.06em",
            display: "block", width: "100%", marginBottom: "20px",
          }}
        >
          {STEP_LABELS[steps[step]]} als erledigt markieren →
        </button>
      )}

      <button onClick={resetRole} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#34373F", fontFamily: "var(--font-display)", fontWeight: 600, textDecoration: "underline" }}>
        Rolle wechseln
      </button>
    </div>
  );
}

// ─── MAIN ───────────────────────────────────────────────────────────────────

export default function StaffPage() {
  const [authed, setAuthed]       = useState(false);
  const [name, setName]           = useState("");
  const [pin, setPin]             = useState("");
  const [pinError, setPinError]   = useState(false);
  const [nameError, setNameError] = useState(false);
  const [active, setActive]       = useState("onboarding");
  const [mobileNav, setMobileNav] = useState(false);
  const [staffName, setStaffName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ppl-staff-auth") === "1") {
      setAuthed(true);
      setStaffName(sessionStorage.getItem("ppl-staff-name") ?? "");
    }
  }, []);

  function handlePin(e?: React.FormEvent) {
    e?.preventDefault();
    if (!name.trim()) {
      setNameError(true);
      setTimeout(() => setNameError(false), 2000);
      return;
    }
    if (pin === STAFF_PIN) {
      const trimmedName = name.trim();
      setAuthed(true);
      setStaffName(trimmedName);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("ppl-staff-auth", "1");
        sessionStorage.setItem("ppl-staff-name", trimmedName);
      }
      sendLoginNotification(trimmedName);
    } else {
      setPinError(true);
      setPin("");
      setTimeout(() => setPinError(false), 2000);
    }
  }

  function navigate(id: string) {
    setActive(id);
    setMobileNav(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ── PIN GATE ──────────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0A0A0C", padding: "24px" }}>
        <div style={{ maxWidth: "360px", width: "100%", textAlign: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-pingpong-lounge-white.svg" alt="" style={{ height: "32px", margin: "0 auto 40px", display: "block" }} />
          <p className="eyebrow" style={{ fontSize: "10px", marginBottom: "8px" }}>Mitarbeiter-Bereich</p>
          <h1 className="font-display font-black text-cream uppercase" style={{ fontSize: "28px", letterSpacing: "-0.01em", marginBottom: "8px" }}>Employee Hub</h1>
          <p className="text-grey" style={{ fontSize: "14px", marginBottom: "32px" }}>Name eingeben und PIN bestätigen.</p>
          <form onSubmit={handlePin}>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Dein Name"
              autoFocus
              style={{ width: "100%", background: "#15161A", border: `1.5px solid ${nameError ? "#FF4C4C" : "#34373F"}`, borderRadius: "8px", padding: "13px 18px", fontSize: "16px", color: "#F5F1E8", fontFamily: "var(--font-display)", textAlign: "center", letterSpacing: "0.05em", outline: "none", marginBottom: nameError ? "6px" : "12px", display: "block", transition: "border-color 0.2s" }}
            />
            {nameError && <p style={{ color: "#FF4C4C", fontSize: "12px", marginBottom: "8px" }}>Bitte Name eingeben.</p>}
            <input
              type="password"
              value={pin}
              onChange={e => setPin(e.target.value)}
              placeholder="PIN"
              style={{ width: "100%", background: "#15161A", border: `1.5px solid ${pinError ? "#FF4C4C" : "#34373F"}`, borderRadius: "8px", padding: "14px 18px", fontSize: "20px", color: "#F5F1E8", fontFamily: "var(--font-display)", textAlign: "center", letterSpacing: "0.3em", outline: "none", marginBottom: pinError ? "8px" : "20px", display: "block", transition: "border-color 0.2s" }}
            />
            {pinError && <p style={{ color: "#FF4C4C", fontSize: "12px", marginBottom: "12px" }}>Falscher PIN.</p>}
            <button type="submit" className="btn btn-pink" style={{ width: "100%", fontSize: "14px", padding: "14px" }}>Zugang bestätigen</button>
          </form>
        </div>
      </div>
    );
  }

  const activeLabel = active === "onboarding" ? "Onboarding" : (allItems.find(i => i.id === active)?.label ?? "");

  // ── APP SHELL ─────────────────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0A0A0C" }}>

      {/* ── SIDEBAR (desktop) ── */}
      <aside
        className="hidden md:flex"
        style={{ width: "220px", flexShrink: 0, flexDirection: "column", borderRight: "1px solid #26282E", position: "sticky", top: 0, height: "100vh", overflowY: "auto", padding: "24px 0" }}
      >
        {/* Logo */}
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #26282E", marginBottom: "8px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-pingpong-lounge-white.svg" alt="" style={{ height: "24px", display: "block" }} />
          <p style={{ fontSize: "9px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", marginTop: "6px" }}>Employee Hub</p>
          {staffName && (
            <p style={{ fontSize: "11px", color: "#FF00C8", fontFamily: "var(--font-display)", fontWeight: 700, marginTop: "6px" }}>
              Hey {staffName} 👋
            </p>
          )}
        </div>

        {nav.map(group => (
          <div key={group.group} style={{ marginBottom: "4px" }}>
            <p style={{ fontSize: "10px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.18em", padding: "14px 20px 6px" }}>
              {group.group}
            </p>
            {group.items.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "10px 20px",
                  fontSize: "14px",
                  fontFamily: "var(--font-display)", fontWeight: 900,
                  textTransform: "uppercase", letterSpacing: "0.06em",
                  background: active === item.id ? "rgba(255,0,200,0.08)" : "transparent",
                  color: active === item.id ? "#FF00C8" : "#FFFFFF",
                  borderLeft: `2px solid ${active === item.id ? "#FF00C8" : "transparent"}`,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        ))}
      </aside>

      {/* ── MOBILE TOP BAR ── */}
      <div
        className="md:hidden"
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(10,10,12,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #26282E", padding: "0 16px", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <span className="font-display font-black text-cream uppercase" style={{ fontSize: "13px" }}>{activeLabel}</span>
        <button onClick={() => setMobileNav(!mobileNav)} style={{ background: "none", border: "none", color: "#F5F1E8", cursor: "pointer", padding: "8px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ display: "block", width: "18px", height: "2px", background: "currentColor", borderRadius: "1px" }} />
          <span style={{ display: "block", width: "18px", height: "2px", background: "currentColor", borderRadius: "1px" }} />
          <span style={{ display: "block", width: "14px", height: "2px", background: "currentColor", borderRadius: "1px" }} />
        </button>
      </div>

      {/* ── MOBILE NAV DRAWER ── */}
      {mobileNav && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100 }} onClick={() => setMobileNav(false)}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
          <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "260px", background: "#0D0D10", borderRight: "1px solid #26282E", padding: "20px 0", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #26282E", marginBottom: "8px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-pingpong-lounge-white.svg" alt="" style={{ height: "22px", display: "block" }} />
            </div>
            {nav.map(group => (
              <div key={group.group}>
                <p style={{ fontSize: "10px", color: "#555760", fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.18em", padding: "10px 20px 4px" }}>{group.group}</p>
                {group.items.map(item => (
                  <button key={item.id} onClick={() => navigate(item.id)} style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 20px", fontSize: "15px", fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.06em", background: active === item.id ? "rgba(255,0,200,0.08)" : "transparent", color: active === item.id ? "#FF00C8" : "#FFFFFF", borderLeft: `2px solid ${active === item.id ? "#FF00C8" : "transparent"}`, cursor: "pointer" }}>
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CONTENT AREA ── */}
      <main style={{ flex: 1, minWidth: 0 }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "40px 24px 80px" }} className="md:pt-10 pt-[72px]">
          {active === "onboarding"
            ? <OnboardingSection navigate={navigate} staffName={staffName} />
            : (content[active] ?? (
                <div style={{ color: "#7E8088", fontSize: "14px", paddingTop: "40px" }}>Inhalt folgt.</div>
              ))
          }

          {/* Prev / Next */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "60px", paddingTop: "24px", borderTop: "1px solid #26282E", gap: "12px" }}>
            {(() => {
              const idx = allItems.findIndex(i => i.id === active);
              const prev = allItems[idx - 1];
              const next = allItems[idx + 1];
              return (
                <>
                  {prev ? (
                    <button onClick={() => navigate(prev.id)} style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "10px 16px", color: "#7E8088", fontSize: "12px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", cursor: "pointer" }}>
                      ← {prev.label}
                    </button>
                  ) : <div />}
                  {next ? (
                    <button onClick={() => navigate(next.id)} style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "10px 16px", color: "#F5F1E8", fontSize: "12px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", cursor: "pointer" }}>
                      {next.label} →
                    </button>
                  ) : <div />}
                </>
              );
            })()}
          </div>
        </div>
      </main>
    </div>
  );
}
