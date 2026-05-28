"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// ─── CONFIG ────────────────────────────────────────────────────────────────
const STAFF_PIN = "PPL2025";
const TOTAL_MODULES = 9; // modules 1–9, then completion

// ─── QUIZ TYPES ────────────────────────────────────────────────────────────
type Quiz = {
  question: string;
  options: string[];
  correct: number;
  feedback: string;
};

type QuizState = { selected: number | null; submitted: boolean };

// ─── CHECKLIST SECTIONS ─────────────────────────────────────────────────────
const OPENING_CHECKLIST = [
  {
    id: "raum",
    heading: "Raum",
    items: [
      "Raum öffnen",
      "Vorplatz sauber machen",
      "Müll entfernen",
      "Ping Pong Lounge Fahne sichtbar platzieren",
      "Licht einschalten",
      "Musik starten",
      "Tische unter Lampen platzieren",
      "Netze korrekt spannen",
      "Schläger & Bälle bereitstellen",
      "Raum sauber & ordentlich",
      "Backofen einschalten",
      "Geschirrspüler einschalten",
      "Küche / Mise en Place vorbereiten",
      "WLAN prüfen",
      "TV / Turnierbildschirm testen",
      "Beamer testen",
    ],
  },
  {
    id: "bar",
    heading: "Bar",
    items: [
      "Eis auffüllen",
      "Früchte schneiden",
      "Bierhahn testen",
      "Speedrack auffüllen",
      "Kühlschränke prüfen",
      "Menüs bereitstellen",
      "Kasse starten",
      "Genügend Wechselgeld prüfen",
      "Getränke auffüllen",
    ],
  },
  {
    id: "event",
    heading: "Event Check",
    items: [
      "Google Kalender prüfen (Offerte mit allen Details drin)",
      "LatePoint / Buchungssystem prüfen",
      "Spezialwünsche prüfen",
      "Verantwortliche Mitarbeiter klar definieren",
      "Raum 15 Minuten vorher komplett ready",
    ],
  },
  {
    id: "lounge",
    heading: "Lounge",
    items: [
      "Toiletten kontrollieren",
      "Terrasse prüfen",
      "Müll kontrollieren",
      "Eventbereich vorbereiten",
      "Sitzbereiche ordentlich machen",
    ],
  },
];

const CLOSING_CHECKLIST = [
  {
    id: "raum",
    heading: "Raum",
    items: [
      "Bälle einsammeln",
      "Schläger verräumen",
      "Netze verräumen",
      "Tische reinigen",
      "Boden kontrollieren",
      "Material prüfen",
      "Google Kalender für nächsten Tag prüfen",
    ],
  },
  {
    id: "bar",
    heading: "Bar",
    items: [
      "Gläser reinigen",
      "Getränke auffüllen",
      "Oberflächen reinigen",
      "Müll entsorgen",
      "Kühlschränke kontrollieren",
      "Küche reinigen",
    ],
  },
  {
    id: "abschluss",
    heading: "Abschluss",
    items: [
      "Toiletten kontrollieren",
      "Musik ausschalten",
      "Licht ausschalten",
      "Geräte ausschalten",
      "Fenster kontrollieren",
      "Türen abschliessen",
    ],
  },
];

// ─── QUIZZES ────────────────────────────────────────────────────────────────
const QUIZ_REGELN: Quiz = {
  question: "Wie lange vorher muss der Raum komplett ready sein?",
  options: ["5 Minuten vorher", "10 Minuten vorher", "15 Minuten vorher", "30 Minuten vorher"],
  correct: 2,
  feedback: "Richtig! 15 Minuten vor jedem Event oder jeder Buchung muss alles bereit sein.",
};

const QUIZ_EVENTFLOW: Quiz = {
  question: "Was ist der erste Schritt wenn Gäste ankommen?",
  options: [
    "Sofort das Turnier erklären",
    "Regeln vorlesen",
    "Gäste aktiv begrüssen, Verantwortliche finden, Getränke anbieten",
    "Warten bis die Gäste sich selbst orientieren",
  ],
  correct: 2,
  feedback:
    "Perfekt! Die ersten 2 Minuten entscheiden über die Stimmung des ganzen Events — aktiv begrüssen ist alles.",
};

const QUIZ_FEHLER: Quiz = {
  question: "Du hast gerade keine aktive Aufgabe. Was machst du?",
  options: [
    "Kurz auf das Handy schauen",
    "Mit Kollegen plaudern",
    "Warten bis Gäste etwas brauchen",
    "Aktiv bleiben: Gäste beobachten, Ordnung halten, Atmosphäre steuern",
  ],
  correct: 3,
  feedback:
    "Genau! Es gibt immer etwas zu tun. Wer aktiv bleibt, erzeugt bessere Stimmung und mehr Umsatz.",
};

// ─── SMALL COMPONENTS ───────────────────────────────────────────────────────

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span style={{ color: "#FF00C8", marginTop: "5px", flexShrink: 0, fontSize: "10px" }}>●</span>
      <span className="text-cream-muted" style={{ fontSize: "15px", lineHeight: 1.65 }}>
        {children}
      </span>
    </li>
  );
}

function HighlightBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "rgba(255,0,200,0.06)",
        border: "1px solid rgba(255,0,200,0.25)",
        borderLeft: "3px solid #FF00C8",
        borderRadius: "8px",
        padding: "16px 20px",
        marginTop: "24px",
      }}
    >
      <p className="text-cream font-display font-bold" style={{ fontSize: "14px", lineHeight: 1.6 }}>
        {children}
      </p>
    </div>
  );
}

function SectionLabel({ children, color = "#FF00C8" }: { children: React.ReactNode; color?: string }) {
  return (
    <p
      className="font-display font-bold uppercase"
      style={{
        fontSize: "10px",
        letterSpacing: "0.12em",
        color,
        marginBottom: "10px",
        marginTop: "28px",
      }}
    >
      {children}
    </p>
  );
}

function QuizBlock({
  quiz,
  quizState,
  setQuizState,
}: {
  quiz: Quiz;
  quizState: QuizState;
  setQuizState: (s: QuizState) => void;
}) {
  return (
    <div
      style={{
        marginTop: "40px",
        background: "#15161A",
        border: "1px solid #26282E",
        borderRadius: "12px",
        padding: "24px",
      }}
    >
      <p
        className="eyebrow mb-3"
        style={{ fontSize: "10px" }}
      >
        Wissens-Check
      </p>
      <p className="font-display font-bold text-cream" style={{ fontSize: "16px", lineHeight: 1.5, marginBottom: "20px" }}>
        {quiz.question}
      </p>
      <div className="flex flex-col gap-2">
        {quiz.options.map((opt, i) => {
          const isSelected = quizState.selected === i;
          const isCorrect = i === quiz.correct;
          let bg = "#1C1E23";
          let border = "1px solid #34373F";
          let textColor = "#A8AAB2";
          if (quizState.submitted) {
            if (isCorrect) { bg = "rgba(31,209,196,0.1)"; border = "1px solid rgba(31,209,196,0.4)"; textColor = "#1FD1C4"; }
            else if (isSelected && !isCorrect) { bg = "rgba(255,76,76,0.1)"; border = "1px solid rgba(255,76,76,0.35)"; textColor = "#FF4C4C"; }
          } else if (isSelected) {
            bg = "rgba(122,60,255,0.12)"; border = "1px solid rgba(122,60,255,0.5)"; textColor = "#F5F1E8";
          }
          return (
            <button
              key={i}
              onClick={() => !quizState.submitted && setQuizState({ selected: i, submitted: false })}
              style={{
                background: bg,
                border,
                borderRadius: "8px",
                padding: "12px 16px",
                textAlign: "left",
                color: textColor,
                fontSize: "14px",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                cursor: quizState.submitted ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                transition: "all 0.15s",
              }}
            >
              <span
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  border: `1px solid ${isSelected || (quizState.submitted && isCorrect) ? "currentColor" : "#34373F"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "11px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                }}
              >
                {quizState.submitted && isCorrect ? "✓" : quizState.submitted && isSelected && !isCorrect ? "✗" : String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {!quizState.submitted && quizState.selected !== null && (
        <button
          onClick={() => setQuizState({ ...quizState, submitted: true })}
          className="btn btn-pink"
          style={{ marginTop: "16px", fontSize: "13px", padding: "10px 22px" }}
        >
          Antwort prüfen
        </button>
      )}
      {quizState.submitted && (
        <div
          style={{
            marginTop: "16px",
            background: "rgba(31,209,196,0.08)",
            border: "1px solid rgba(31,209,196,0.3)",
            borderRadius: "8px",
            padding: "12px 16px",
          }}
        >
          <p style={{ color: "#1FD1C4", fontSize: "13px", lineHeight: 1.6 }}>
            💬 {quiz.feedback}
          </p>
        </div>
      )}
    </div>
  );
}

function ChecklistSection({
  section,
  checks,
  toggle,
}: {
  section: { id: string; heading: string; items: string[] };
  checks: Record<string, boolean>;
  toggle: (id: string) => void;
}) {
  const total = section.items.length;
  const done = section.items.filter((item) => checks[`${section.id}__${item}`]).length;
  return (
    <div style={{ marginBottom: "28px" }}>
      <div className="flex items-center justify-between mb-3">
        <p className="font-display font-bold text-cream uppercase" style={{ fontSize: "13px", letterSpacing: "0.05em" }}>
          {section.heading}
        </p>
        <span style={{ fontSize: "11px", color: done === total ? "#1FD1C4" : "#7E8088", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          {done}/{total}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {section.items.map((item) => {
          const key = `${section.id}__${item}`;
          const checked = !!checks[key];
          return (
            <button
              key={key}
              onClick={() => toggle(key)}
              className="flex items-start gap-3 text-left w-full"
              style={{
                background: checked ? "rgba(31,209,196,0.06)" : "#15161A",
                border: `1px solid ${checked ? "rgba(31,209,196,0.3)" : "#26282E"}`,
                borderRadius: "6px",
                padding: "10px 14px",
                transition: "all 0.15s",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "4px",
                  border: `1.5px solid ${checked ? "#1FD1C4" : "#34373F"}`,
                  background: checked ? "#1FD1C4" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "1px",
                  transition: "all 0.15s",
                }}
              >
                {checked && (
                  <svg viewBox="0 0 12 9" fill="none" style={{ width: "10px", height: "10px" }}>
                    <path d="M1 4l3.5 3.5L11 1" stroke="#0A0A0C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span style={{ fontSize: "14px", color: checked ? "#1FD1C4" : "#A8AAB2", textDecoration: checked ? "line-through" : "none", lineHeight: 1.5, transition: "all 0.15s" }}>
                {item}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function StaffOnboarding() {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [step, setStep] = useState(0);
  const [quizState, setQuizState] = useState<QuizState>({ selected: null, submitted: false });
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("ppl-staff-auth");
      if (saved === "1") setAuthed(true);
    }
  }, []);

  function handlePin(e?: React.FormEvent) {
    e?.preventDefault();
    if (pin === STAFF_PIN) {
      setAuthed(true);
      if (typeof window !== "undefined") sessionStorage.setItem("ppl-staff-auth", "1");
    } else {
      setPinError(true);
      setPin("");
      setTimeout(() => setPinError(false), 2200);
    }
  }

  function nextStep() {
    setStep((s) => s + 1);
    setQuizState({ selected: null, submitted: false });
    setActiveFlowStep(0);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleCheck(id: string) {
    setChecks((c) => ({ ...c, [id]: !c[id] }));
  }

  const progress = step === 0 ? 0 : step > TOTAL_MODULES ? 100 : Math.round((step / TOTAL_MODULES) * 100);

  // ─── PIN GATE ──────────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0C",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "360px", width: "100%", textAlign: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "32px", margin: "0 auto 40px", display: "block" }} />
          <p className="eyebrow mb-3" style={{ fontSize: "10px" }}>Mitarbeiter-Bereich</p>
          <h1 className="font-display font-black text-cream uppercase" style={{ fontSize: "30px", letterSpacing: "-0.01em", marginBottom: "8px" }}>
            Employee Playbook
          </h1>
          <p className="text-grey" style={{ fontSize: "14px", lineHeight: 1.6, marginBottom: "32px" }}>
            Dein interaktives Onboarding.<br />PIN vom Team-Lead eingeben.
          </p>
          <form onSubmit={handlePin}>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="PIN"
              autoFocus
              style={{
                width: "100%",
                background: "#15161A",
                border: `1.5px solid ${pinError ? "#FF4C4C" : "#34373F"}`,
                borderRadius: "8px",
                padding: "14px 18px",
                fontSize: "20px",
                color: "#F5F1E8",
                fontFamily: "var(--font-display)",
                textAlign: "center",
                letterSpacing: "0.3em",
                outline: "none",
                transition: "border-color 0.2s",
                marginBottom: "8px",
                display: "block",
              }}
            />
            {pinError && (
              <p style={{ color: "#FF4C4C", fontSize: "12px", marginBottom: "12px" }}>
                Falscher PIN – bitte nochmal versuchen.
              </p>
            )}
            {!pinError && <div style={{ height: "20px", marginBottom: "12px" }} />}
            <button type="submit" className="btn btn-pink" style={{ width: "100%", fontSize: "14px", padding: "14px" }}>
              Zugang bestätigen
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ─── LAYOUT WRAPPER ────────────────────────────────────────────────────────
  return (
    <div style={{ background: "#0A0A0C", minHeight: "100vh" }}>
      {/* Progress Bar */}
      {step > 0 && step <= TOTAL_MODULES && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "3px", background: "#1C1E23", zIndex: 100 }}>
          <div
            style={{
              height: "3px",
              width: `${progress}%`,
              background: "linear-gradient(90deg, #FF00C8, #7A3CFF)",
              transition: "width 0.5s ease",
            }}
          />
        </div>
      )}

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: step === 0 ? "0" : "60px 24px 80px" }}>

        {/* ─── STEP 0: WELCOME ─────────────────────────────────────────────── */}
        {step === 0 && (
          <div
            style={{
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "40px 24px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(122,60,255,0.2) 0%, rgba(255,0,200,0.08) 50%, transparent 80%)",
              }}
            />
            <div style={{ position: "relative", zIndex: 1, maxWidth: "500px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "36px", margin: "0 auto 48px", display: "block" }} />
              <p className="eyebrow mb-4" style={{ fontSize: "11px" }}>Willkommen im Team</p>
              <h1 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(36px, 8vw, 56px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "24px" }}>
                Employee<br />Playbook
              </h1>
              <p className="text-cream-muted" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "16px" }}>
                Dieses interaktive Onboarding führt dich durch alles was du wissen musst — Philosophie, Abläufe, Checklisten und mehr.
              </p>
              <p className="text-grey" style={{ fontSize: "14px", marginBottom: "40px" }}>
                Ca. 15–20 Minuten · {TOTAL_MODULES} Module · 3 Wissens-Checks
              </p>
              <button onClick={nextStep} className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 36px" }}>
                Onboarding starten →
              </button>
            </div>
          </div>
        )}

        {/* ─── STEP 1: PHILOSOPHIE ─────────────────────────────────────────── */}
        {step === 1 && (
          <>
            <ModuleHeader num="01" eyebrow="Die Basis" title={"Die Ping Pong Lounge\nPhilosophie"} color="#FF00C8" step={step} total={TOTAL_MODULES} />
            <p className="text-cream" style={{ fontSize: "17px", fontWeight: 600, marginBottom: "24px" }}>
              Wir verkaufen nicht nur Ping Pong.
            </p>
            <SectionLabel>Wir verkaufen:</SectionLabel>
            <ul className="flex flex-col gap-2">
              {["Stimmung", "Energie", "Gastfreundschaft", "Gemeinsame Erlebnisse", "Teamgefühl", "Spass"].map((i) => <Bullet key={i}>{i}</Bullet>)}
            </ul>
            <SectionLabel>Jeder Mitarbeiter beeinflusst:</SectionLabel>
            <ul className="flex flex-col gap-2">
              {["die Atmosphäre", "die Energie im Raum", "die Qualität des Events", "die Stimmung der Gäste"].map((i) => <Bullet key={i}>{i}</Bullet>)}
            </ul>
            <HighlightBox>
              Das Ziel: Jeder Gast soll sich willkommen fühlen, Spass haben und gerne wiederkommen.
            </HighlightBox>
            <NextButton onNext={nextStep} quizRequired={false} />
          </>
        )}

        {/* ─── STEP 2: REGELN ──────────────────────────────────────────────── */}
        {step === 2 && (
          <>
            <ModuleHeader num="02" eyebrow="Must-Know" title={"Die wichtigsten\nRegeln"} color="#7A3CFF" step={step} total={TOTAL_MODULES} />
            <ul className="flex flex-col gap-3">
              {[
                "Google Kalender entscheidet immer was läuft",
                "Keine Doppelbuchungen",
                "Raum immer mindestens 15 Minuten vor Event/Buchung komplett ready",
                "Gäste aktiv begrüssen",
                "Sofort Getränke anbieten",
                "Nie lange am Handy",
                "Immer aktiv bleiben",
                "Ordnung halten",
                "Stimmung & Musik aktiv steuern",
                "Probleme sofort lösen",
                "Wenn etwas unklar ist → direkt melden",
                "Gäste nie ignorieren",
                "Mitarbeitende repräsentieren immer die Ping Pong Lounge",
              ].map((r) => <Bullet key={r}>{r}</Bullet>)}
            </ul>
            <QuizBlock quiz={QUIZ_REGELN} quizState={quizState} setQuizState={setQuizState} />
            <NextButton onNext={nextStep} quizRequired quizState={quizState} />
          </>
        )}

        {/* ─── STEP 3: BETRIEBSARTEN ───────────────────────────────────────── */}
        {step === 3 && (
          <>
            <ModuleHeader num="03" eyebrow="Situationen" title={"Betriebsarten\nverstehen"} color="#1FD1C4" step={step} total={TOTAL_MODULES} />
            {[
              {
                heading: "Normaler Betrieb",
                color: "#1FD1C4",
                items: ["Einzelne Tischbuchungen", "Kleinere Gruppen & Walk-ins", "Lockere Betreuung", "Fokus auf Atmosphäre & Getränkeverkauf"],
              },
              {
                heading: "Team Events / Firmenevents",
                color: "#FF9F2E",
                items: ["Gruppen aktiv führen", "Eventstruktur & Zeitmanagement wichtig", "Ansprechpartner finden", "Drinks & Essen koordinieren", "Energie hoch halten"],
              },
              {
                heading: "Exklusive Events",
                color: "#FF00C8",
                items: ["Firma hat ganzen Raum", "Musik & Licht individuell anpassen", "Höherer Serviceanspruch", "Eventleitung aktiver übernehmen"],
              },
            ].map((mode) => (
              <div key={mode.heading} style={{ background: "#15161A", border: `1px solid #26282E`, borderLeft: `3px solid ${mode.color}`, borderRadius: "8px", padding: "20px", marginBottom: "12px" }}>
                <p className="font-display font-bold uppercase" style={{ fontSize: "12px", letterSpacing: "0.08em", color: mode.color, marginBottom: "12px" }}>
                  {mode.heading}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {mode.items.map((i) => <Bullet key={i}>{i}</Bullet>)}
                </ul>
              </div>
            ))}
            <NextButton onNext={nextStep} quizRequired={false} />
          </>
        )}

        {/* ─── STEP 4: EVENT FLOW ──────────────────────────────────────────── */}
        {step === 4 && (
          <>
            <ModuleHeader num="04" eyebrow="Drink · Eat · Play" title={"Der Standard\nEvent Flow"} color="#FF9F2E" step={step} total={TOTAL_MODULES} />
            <p className="text-cream-muted" style={{ fontSize: "15px", lineHeight: 1.6, marginBottom: "28px" }}>
              Jedes Team Event folgt grundsätzlich diesem Ablauf. Klicke auf die Schritte um Details zu sehen.
            </p>

            {[
              {
                num: "1", title: "Ankommen", important: "Jeder Gast soll sich direkt willkommen fühlen.",
                items: ["Gäste aktiv begrüssen", "Verantwortliche Person finden", "Event kurz erklären", "Getränke anbieten", "Garderobe & Toiletten zeigen", "Licht-/Musikoptionen erwähnen", "Gästen viel Spass wünschen"],
              },
              {
                num: "2", title: "Introduction", important: "Schnell ins Spielen kommen.",
                items: ["Regelsheet zeigen", "Schlägerhaltung kurz erklären", "Energie aufbauen", "Gruppe aktiv führen", "Nicht zu lange erklären"],
              },
              {
                num: "3", title: "Fun Games", important: "Lockerheit, Dynamik & Energie aufbauen.",
                items: ["Rundlauf", "Falsche Hand", "Ball tippen & weitergeben", "Team Games", "2 Bälle gleichzeitig", "Spezialregeln", "Entertainer / Challenges"],
              },
              {
                num: "4", title: "Turnier", important: "Keine langen Wartezeiten entstehen lassen.",
                items: ["Auf 11 Punkte spielen", "2 Aufschläge", "Tempo hoch halten", "Gruppen motivieren", "Turnierbaum erklären"],
              },
              {
                num: "5", title: "Ausklang", important: "Schöner Abschluss — Gäste sollen wiederkommen.",
                items: ["Getränke aktiv verkaufen", "Gruppenfotos anbieten", "Musik anpassen", "Gäste verabschieden", "Für den Besuch danken"],
              },
            ].map((flowStep, idx) => {
              const isOpen = activeFlowStep === idx;
              return (
                <button
                  key={flowStep.num}
                  onClick={() => setActiveFlowStep(isOpen ? -1 : idx)}
                  style={{ width: "100%", textAlign: "left", marginBottom: "8px" }}
                >
                  <div style={{ background: isOpen ? "#1C1E23" : "#15161A", border: `1px solid ${isOpen ? "#FF9F2E44" : "#26282E"}`, borderRadius: "8px", padding: "16px 20px", transition: "all 0.2s" }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-display font-black" style={{ fontSize: "22px", color: isOpen ? "#FF9F2E" : "#34373F", letterSpacing: "-0.02em", minWidth: "28px" }}>
                          {flowStep.num}
                        </span>
                        <span className="font-display font-bold text-cream uppercase" style={{ fontSize: "15px" }}>
                          {flowStep.title}
                        </span>
                      </div>
                      <span style={{ color: "#7E8088", fontSize: "12px", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none", display: "inline-block" }}>▾</span>
                    </div>
                    {isOpen && (
                      <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #26282E" }} onClick={(e) => e.stopPropagation()}>
                        {flowStep.important && (
                          <p style={{ color: "#FF9F2E", fontSize: "12px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>
                            ⚡ {flowStep.important}
                          </p>
                        )}
                        <ul className="flex flex-col gap-2">
                          {flowStep.items.map((i) => <Bullet key={i}>{i}</Bullet>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
            <QuizBlock quiz={QUIZ_EVENTFLOW} quizState={quizState} setQuizState={setQuizState} />
            <NextButton onNext={nextStep} quizRequired quizState={quizState} />
          </>
        )}

        {/* ─── STEP 5: OPENING CHECKLISTE ──────────────────────────────────── */}
        {step === 5 && (
          <>
            <ModuleHeader num="05" eyebrow="Shift Start" title={"Opening\nCheckliste"} color="#39FF14" step={step} total={TOTAL_MODULES} />
            <p className="text-cream-muted" style={{ fontSize: "15px", lineHeight: 1.6, marginBottom: "28px" }}>
              Gehe die Checkliste Punkt für Punkt durch. Hake ab was erledigt ist.
            </p>
            {OPENING_CHECKLIST.map((section) => (
              <ChecklistSection key={section.id} section={section} checks={checks} toggle={toggleCheck} />
            ))}
            <NextButton onNext={nextStep} quizRequired={false} />
          </>
        )}

        {/* ─── STEP 6: WÄHREND DES BETRIEBS ───────────────────────────────── */}
        {step === 6 && (
          <>
            <ModuleHeader num="06" eyebrow="Immer aktiv" title={"Während des\nBetriebs"} color="#FF9F2E" step={step} total={TOTAL_MODULES} />
            {[
              {
                heading: "Wichtig", color: "#FF9F2E",
                note: undefined,
                items: ["Aktiv bleiben — nie passiv warten", "Gäste beobachten", "Leere Gläser sofort abräumen", "Getränke aktiv verkaufen", "Ordnung halten", "Bälle regelmässig sammeln & auffüllen", "Atmosphäre aktiv steuern", "Musik anpassen", "Gäste nicht warten lassen"],
              },
              {
                heading: "Content Creation", color: "#7A3CFF",
                note: "Natürliche Stimmung filmen – nicht gestellt.",
                items: ["Gäste fragen ob Fotos/Videos ok sind", "Nahaufnahmen: Leute spielen, essen, trinken und lachen", "Nicht zu viel mit Kamera rumlaufen — ruhig bleiben", "Gute Stimmung & Gruppen festhalten", "Rohmaterial an Elia / Oli senden", "Coole Momente aktiv erkennen"],
              },
              {
                heading: "Musik & Atmosphäre", color: "#1FD1C4",
                note: undefined,
                items: ["Musik aktiv an Stimmung anpassen", "Bei exklusiven Events Playlist anbieten", "Licht bei Tischen individuell anpassen", "Gäste aktiv darauf hinweisen"],
              },
            ].map((section) => (
              <div key={section.heading} style={{ marginBottom: "28px" }}>
                <SectionLabel color={section.color}>{section.heading}</SectionLabel>
                <ul className="flex flex-col gap-2">
                  {section.items.map((i) => <Bullet key={i}>{i}</Bullet>)}
                </ul>
                {section.note && (
                  <p style={{ marginTop: "12px", fontSize: "13px", color: "#7E8088", fontStyle: "italic" }}>💡 {section.note}</p>
                )}
              </div>
            ))}
            <NextButton onNext={nextStep} quizRequired={false} />
          </>
        )}

        {/* ─── STEP 7: CLOSING CHECKLISTE ──────────────────────────────────── */}
        {step === 7 && (
          <>
            <ModuleHeader num="07" eyebrow="Shift Ende" title={"Closing\nCheckliste"} color="#7A3CFF" step={step} total={TOTAL_MODULES} />
            <p className="text-cream-muted" style={{ fontSize: "15px", lineHeight: 1.6, marginBottom: "28px" }}>
              Alles sauber hinterlassen — der nächste Shift beginnt schon.
            </p>
            {CLOSING_CHECKLIST.map((section) => (
              <ChecklistSection
                key={section.id}
                section={{ ...section, id: `closing-${section.id}` }}
                checks={checks}
                toggle={toggleCheck}
              />
            ))}
            <HighlightBox>Wichtig: Google Kalender für den nächsten Tag prüfen bevor du gehst.</HighlightBox>
            <NextButton onNext={nextStep} quizRequired={false} />
          </>
        )}

        {/* ─── STEP 8: HÄUFIGE FEHLER ──────────────────────────────────────── */}
        {step === 8 && (
          <>
            <ModuleHeader num="08" eyebrow="Häufige Fallen" title={"Fehler &\nwie man's richtig macht"} color="#FF4C4C" step={step} total={TOTAL_MODULES} />
            <div className="flex flex-col gap-3" style={{ marginBottom: "8px" }}>
              {[
                { error: "Mitarbeiter warten passiv.", correct: "Immer aktiv bleiben." },
                { error: "Gruppe nicht aktiv führen.", correct: "Moderieren, motivieren und Energie hoch halten." },
                { error: "Zu lange erklären.", correct: "Kurz erklären → schnell spielen lassen." },
                { error: "Gäste nicht individuell begrüssen.", correct: "Jeden Gast kurz willkommen heissen und erklären wie es läuft." },
                { error: "Atmosphäre vernachlässigen.", correct: "Musik, Licht und Energie aktiv steuern." },
              ].map((f, i) => (
                <div key={i} style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", overflow: "hidden" }}>
                  <div style={{ padding: "14px 18px", borderBottom: "1px solid #26282E", background: "rgba(255,76,76,0.05)" }}>
                    <p style={{ fontSize: "11px", color: "#FF4C4C", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
                      ✗ Fehler
                    </p>
                    <p style={{ fontSize: "14px", color: "#A8AAB2" }}>{f.error}</p>
                  </div>
                  <div style={{ padding: "14px 18px", background: "rgba(31,209,196,0.04)" }}>
                    <p style={{ fontSize: "11px", color: "#1FD1C4", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
                      ✓ Richtig
                    </p>
                    <p style={{ fontSize: "14px", color: "#F5F1E8" }}>{f.correct}</p>
                  </div>
                </div>
              ))}
            </div>
            <QuizBlock quiz={QUIZ_FEHLER} quizState={quizState} setQuizState={setQuizState} />
            <NextButton onNext={nextStep} quizRequired quizState={quizState} />
          </>
        )}

        {/* ─── STEP 9: PROBLEME + ZIEL ─────────────────────────────────────── */}
        {step === 9 && (
          <>
            <ModuleHeader num="09" eyebrow="Ruhe bewahren" title={"Wenn Probleme\nentstehen"} color="#FF9F2E" step={step} total={TOTAL_MODULES} />
            <ul className="flex flex-col gap-2" style={{ marginBottom: "32px" }}>
              {["Ruhig bleiben", "Verantwortung übernehmen", "Freundlich bleiben", "Lösung suchen", "Früh eskalieren", "Nicht diskutieren", "Oli / Elia kontaktieren"].map((i) => <Bullet key={i}>{i}</Bullet>)}
            </ul>
            <HighlightBox>Freundlichkeit = Umsatz + Trinkgeld.</HighlightBox>

            <div style={{ marginTop: "48px", marginBottom: "8px" }}>
              <p className="eyebrow mb-3" style={{ fontSize: "10px" }}>Service Standard</p>
              <p className="text-cream" style={{ fontSize: "15px", lineHeight: 1.7, marginBottom: "4px" }}>
                Jeder Gast wird <strong>aktiv begrüsst</strong>, nicht ignoriert, schnell bedient und freundlich behandelt.
              </p>
            </div>
            <NextButton onNext={nextStep} quizRequired={false} label="Abschluss →" />
          </>
        )}

        {/* ─── STEP 10: COMPLETION ─────────────────────────────────────────── */}
        {step === 10 && (
          <div style={{ textAlign: "center", paddingTop: "40px", paddingBottom: "60px" }}>
            <div
              style={{
                width: "80px", height: "80px", borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(255,0,200,0.2), rgba(122,60,255,0.2))",
                border: "2px solid rgba(255,0,200,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 32px", fontSize: "32px",
              }}
            >
              🏓
            </div>
            <p className="eyebrow mb-3" style={{ fontSize: "11px" }}>Abgeschlossen</p>
            <h2 className="font-display font-black text-cream uppercase" style={{ fontSize: "clamp(30px, 6vw, 48px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "24px" }}>
              Herzlichen<br />Glückwunsch!
            </h2>
            <p className="text-cream-muted" style={{ fontSize: "16px", lineHeight: 1.65, marginBottom: "16px", maxWidth: "440px", margin: "0 auto 16px" }}>
              Du hast alle 9 Module abgeschlossen. Jetzt bist du bereit für deinen ersten Shift.
            </p>
            <p className="text-grey" style={{ fontSize: "14px", marginBottom: "40px", maxWidth: "400px", margin: "0 auto 40px" }}>
              Denk daran: Die Qualität entsteht durch Aufmerksamkeit, Energie, Ordnung, Gastfreundschaft und Eigeninitiative.
            </p>
            <div
              style={{
                display: "inline-block",
                background: "rgba(31,209,196,0.08)",
                border: "1px solid rgba(31,209,196,0.3)",
                borderRadius: "12px",
                padding: "20px 28px",
                marginBottom: "40px",
              }}
            >
              <p style={{ color: "#1FD1C4", fontSize: "12px", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>
                Onboarding abgeschlossen
              </p>
              <p style={{ color: "#A8AAB2", fontSize: "13px" }}>
                Willkommen im Ping Pong Lounge Team 🎉
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
              <button
                onClick={() => { setStep(0); setChecks({}); setQuizState({ selected: null, submitted: false }); }}
                style={{ fontSize: "13px", color: "#7E8088", background: "none", border: "none", cursor: "pointer", textDecoration: "underline", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Onboarding nochmals starten
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── HELPER COMPONENTS ───────────────────────────────────────────────────────

function ModuleHeader({ num, eyebrow, title, color, step, total }: { num: string; eyebrow: string; title: string; color: string; step: number; total: number }) {
  return (
    <div style={{ marginBottom: "32px" }}>
      <div className="flex items-center justify-between mb-6">
        <span className="font-display font-bold" style={{ fontSize: "11px", letterSpacing: "0.3em", color, opacity: 0.9 }}>
          {num}
        </span>
        <span style={{ fontSize: "11px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 600 }}>
          {step} / {total}
        </span>
      </div>
      <p className="eyebrow mb-3" style={{ fontSize: "10px" }}>{eyebrow}</p>
      <h2
        className="font-display font-black text-cream uppercase"
        style={{ fontSize: "clamp(30px, 6vw, 44px)", letterSpacing: "-0.02em", lineHeight: 0.92, whiteSpace: "pre-line" }}
      >
        {title}
      </h2>
      <div style={{ height: "3px", width: "40px", background: color, borderRadius: "2px", marginTop: "16px" }} />
    </div>
  );
}

function NextButton({
  onNext,
  quizRequired,
  quizState,
  label = "Weiter →",
}: {
  onNext: () => void;
  quizRequired: boolean;
  quizState?: QuizState;
  label?: string;
}) {
  const canProceed = !quizRequired || (quizState?.submitted === true);
  return (
    <div style={{ marginTop: "40px", paddingTop: "32px", borderTop: "1px solid #26282E" }}>
      {quizRequired && !canProceed && (
        <p style={{ fontSize: "12px", color: "#7E8088", marginBottom: "12px", textAlign: "center" }}>
          Beantworte zuerst die Frage oben um fortzufahren.
        </p>
      )}
      <button
        onClick={canProceed ? onNext : undefined}
        className="btn btn-pink"
        style={{
          width: "100%",
          fontSize: "14px",
          padding: "14px",
          opacity: canProceed ? 1 : 0.4,
          cursor: canProceed ? "pointer" : "not-allowed",
          transition: "opacity 0.2s",
        }}
      >
        {label}
      </button>
    </div>
  );
}
