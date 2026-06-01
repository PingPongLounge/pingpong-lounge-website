import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns — Die Geschichte der Ping Pong Lounge",
  description:
    "Von 5 Tischen an der Langstrasse zu 6 Standorten in der Schweiz. Die Geschichte der Ping Pong Lounge, gegründet von Oliver Hinnen — wo Sport auf Community trifft.",
  alternates: { canonical: "https://pingponglounge.ch/about" },
};

const stats = [
  { n: "2018", label: "Gegründet" },
  { n: "6", label: "Standorte" },
  { n: "36", label: "Tische" },
  { n: "Nr. 1", label: "Swiss TT Partner" },
];

const team = [
  {
    name: "Oliver Hinnen",
    role: "Gründer & CEO",
    photo: "/assets/team-oliver.jpg",
    quote: "«Ich habe mich ins Pingpong-Spielen verliebt — und wollte dieses Gefühl mit allen teilen.»",
    bio: "Oliver entdeckte Tischtennis als Erwachsener neu — zuerst im Keller mit seinem Vater und Grossvater, später an Turnieren. 2018 gründete er mit 5 Tischen die erste Ping Pong Lounge an der Langstrasse. Sein Antrieb: eine echte Alternative zu überfüllten Bars schaffen. Heute hat er daraus 6 Standorte schweizweit aufgebaut.",
    socials: {
      linkedin: "https://www.linkedin.com/in/oliver-hinnen-322031116/",
    },
  },
  {
    name: "Elia Schmid",
    role: "Pro Player & Trainer",
    photo: "/assets/team-elia.jpg",
    quote: "«Tischtennis ist mehr als ein Sport — es ist Präzision, Strategie und purer Flow.»",
    bio: "Elia Schmid ist die Nummer 1 des Schweizer Tischtennissports. Sieger des Elite-Ranglistenturniers 2024, Spieler in der Nationalliga A bei TTC Wil. Bei der Ping Pong Lounge bringt er Wettkampf-DNA in die Community — als Trainer, Turnier-Face und lebender Beweis, dass Ping Pong der faszinierendste Sport der Welt ist.",
    socials: {
      stt: "https://www.swisstabletennis.ch",
    },
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative flex flex-col justify-end overflow-hidden"
        style={{ minHeight: "55vh" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 110% 52% at 50% 0%, rgba(255,0,200,0.6) 0%, rgba(122,60,255,0.25) 42%, transparent 70%),
              linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.7) 60%, rgba(10,10,12,0.98) 100%),
              #0A0A0C
            `,
            backgroundImage: "url('/assets/about-hero.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-24 w-full">
          <p className="eyebrow mb-3">Seit 2018</p>
          <h1
            className="font-display font-black text-cream uppercase"
            style={{ fontSize: "clamp(40px, 7vw, 72px)", letterSpacing: "-0.02em", lineHeight: 0.92, marginBottom: "20px" }}
          >
            Ping Pong<br />
            <span style={{ color: "#FF00C8" }}>für alle.</span>
          </h1>
          <p className="text-cream-muted max-w-xl" style={{ fontSize: "16px", lineHeight: 1.65 }}>
            Von 5 Tischen an der Langstrasse zu 6 Standorten schweizweit.
            Sport trifft Community — das ist die Ping Pong Lounge.
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        className="py-12 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.5)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div
                className="font-display font-black"
                style={{ fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em", color: "#FF00C8" }}
              >
                {s.n}
              </div>
              <div className="text-grey" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GESCHICHTE ── */}
      <section className="py-20 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow mb-3">Unsere Geschichte</p>
            <h2
              className="font-display font-black text-cream uppercase mb-8"
              style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}
            >
              Der Sport, den viele kennen —<br />
              <span style={{ color: "#FF00C8" }}>neu gedacht.</span>
            </h2>
            <div className="flex flex-col gap-5" style={{ fontSize: "15px", lineHeight: 1.75 }}>
              <p className="text-cream-muted">
                Alles begann mit 5 Tischtennistischen und einer einfachen Überzeugung: Tischtennis ist mehr als ein Kindheitssport. Er verbindet Menschen, fordert Körper und Geist — und verdient eine bessere Bühne.
              </p>
              <p className="text-cream-muted">
                Oliver Hinnen gründete 2018 die erste Ping Pong Lounge — als Alternative zu überfüllten Clubs und gewöhnlichen Bars. Ein Ort, wo man gleichzeitig Sport treiben und ausgehen kann. Wo man spontan vorbeikommen, neue Leute kennenlernen und einfach spielen kann.
              </p>
              <p className="text-cream-muted">
                Die Idee traf einen Nerv. Aus dem ersten Standort wurden sechs — in Zürich, Basel, Luzern und St. Gallen. Und aus einer Lounge wurde eine echte Plattform: mit Liga, Open Game, Turnieren und einem 24/7-Standort.
              </p>
            </div>
          </div>

          {/* Press quote */}
          <div>
            <div
              className="p-8"
              style={{
                background: "#15161A",
                border: "1px solid #26282E",
                borderLeft: "3px solid #FF00C8",
                borderRadius: "8px",
                marginBottom: "24px",
              }}
            >
              <p
                className="text-cream-muted"
                style={{ fontSize: "17px", lineHeight: 1.7, fontStyle: "italic", marginBottom: "16px" }}
              >
                «In der Ping Pong Lounge muss sich niemand zwischen Alkoholtrinken und Sporttreiben entscheiden — denn beides ist möglich. Tischtennisspielen hat auch auf gestresste Businessleute einen positiven, fast meditativen Effekt.»
              </p>
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-display font-bold text-cream" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Oliver Hinnen
                  </p>
                  <p className="text-grey" style={{ fontSize: "11px" }}>
                    Gründer — zitiert in{" "}
                    <a
                      href="https://www.hellozurich.ch/de/aktuell/ping-pong-lounge.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cream-muted transition-colors"
                    >
                      hellozurich.ch
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="flex flex-col gap-4">
              {[
                { year: "2018", text: "Erste Ping Pong Lounge an der Langstrasse, Zürich — 5 Tische, zwei Abende pro Woche." },
                { year: "2020", text: "Umzug und Wachstum: Oerlikon wird Flagship. Neue Standorte folgen schweizweit." },
                { year: "2023", text: "Glattbrugg goes 24/7 — erster Self-Check-in Standort der Schweiz." },
                { year: "2024", text: "playerapp.ch geht live. Liga, Open Game und 6 Standorte." },
                { year: "2025+", text: "Community Platform: mehr Standorte, mehr Features, mehr Ping Pong." },
              ].map((item) => (
                <div key={item.year} className="flex gap-4 items-start">
                  <div
                    className="font-display font-black flex-shrink-0"
                    style={{ fontSize: "13px", color: "#FF00C8", width: "44px" }}
                  >
                    {item.year}
                  </div>
                  <p className="text-grey text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section
        className="py-20 px-4 sm:px-6"
        style={{ background: "rgba(21,22,26,0.4)", borderBottom: "1px solid #26282E" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Das Team</p>
          <h2
            className="font-display font-black text-cream uppercase mb-12"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            Hinter den Schlägern.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {team.map((person) => (
              <div
                key={person.name}
                className="p-0 overflow-hidden"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "12px" }}
              >
                {/* Photo placeholder */}
                <div
                  style={{
                    height: "280px",
                    backgroundImage: `url('${person.photo}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center top",
                    background: person.photo.includes("oliver")
                      ? "linear-gradient(135deg, rgba(122,60,255,0.3), rgba(255,0,200,0.2)), #15161A"
                      : "linear-gradient(135deg, rgba(31,209,196,0.2), rgba(122,60,255,0.3)), #15161A",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "24px",
                  }}
                >
                  <div>
                    <p
                      className="font-display font-black text-cream uppercase"
                      style={{ fontSize: "28px", letterSpacing: "-0.02em", lineHeight: 1, marginBottom: "4px" }}
                    >
                      {person.name}
                    </p>
                    <p
                      className="font-display font-bold"
                      style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#FF00C8" }}
                    >
                      {person.role}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "24px" }}>
                  <p
                    className="text-cream-muted"
                    style={{ fontSize: "15px", lineHeight: 1.65, fontStyle: "italic", marginBottom: "16px", borderLeft: "2px solid #FF00C8", paddingLeft: "16px" }}
                  >
                    {person.quote}
                  </p>
                  <p className="text-grey" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                    {person.bio}
                  </p>

                  {/* Elia Badge */}
                  {person.name === "Elia Schmid" && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      <span
                        className="font-display font-bold"
                        style={{
                          fontSize: "10px",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "#1FD1C4",
                          background: "rgba(31,209,196,0.1)",
                          border: "1px solid rgba(31,209,196,0.3)",
                          borderRadius: "4px",
                          padding: "4px 10px",
                        }}
                      >
                        🏆 Swiss Nr. 1
                      </span>
                      <span
                        className="font-display font-bold"
                        style={{
                          fontSize: "10px",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "#A8AAB2",
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid #26282E",
                          borderRadius: "4px",
                          padding: "4px 10px",
                        }}
                      >
                        Ranglistenturnier 2024
                      </span>
                      <span
                        className="font-display font-bold"
                        style={{
                          fontSize: "10px",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "#A8AAB2",
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid #26282E",
                          borderRadius: "4px",
                          padding: "4px 10px",
                        }}
                      >
                        TTC Wil · Nationalliga A
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-20 px-4 sm:px-6" style={{ borderBottom: "1px solid #26282E" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="eyebrow mb-3">Unsere Mission</p>
          <h2
            className="font-display font-black text-cream uppercase mb-8"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            Tischtennis gehört<br />
            <span style={{ color: "#FF00C8" }}>allen.</span>
          </h2>
          <p className="text-cream-muted mx-auto" style={{ fontSize: "16px", lineHeight: 1.8, maxWidth: "600px", marginBottom: "48px" }}>
            Wir glauben, dass Tischtennis der demokratischste Sport der Welt ist. Keine Einstiegshürde, keine teure Ausrüstung, kein Vorkenntnisse nötig. Und trotzdem: endlos komplex, wenn man tiefer geht. Genau das macht ihn perfekt — für den Feierabend genauso wie für die Weltmeisterschaft.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: "🏓",
                title: "Community first",
                desc: "Ping Pong verbindet. Open Game, Liga, Turniere — wir bauen Räume, in denen Menschen zusammenkommen.",
              },
              {
                icon: "⚡",
                title: "Sport trifft Nightlife",
                desc: "Man muss sich nicht entscheiden. Drinks und Sport sind kein Widerspruch — in der PPL gehen sie Hand in Hand.",
              },
              {
                icon: "📈",
                title: "Vom Anfänger zum Profi",
                desc: "Mit Elia Schmid als Partner bringen wir Weltklasse-Know-how in die Community. Für alle die mehr wollen.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6"
                style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px" }}
              >
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                <h3
                  className="font-display font-bold text-cream uppercase mb-3"
                  style={{ fontSize: "13px", letterSpacing: "0.06em" }}
                >
                  {item.title}
                </h3>
                <p className="text-grey" style={{ fontSize: "13px", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-20 px-4 sm:px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(0deg, #1a0a12, #0A0A0C)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,0,200,0.18), transparent 60%)" }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="eyebrow mb-4">Mach mit</p>
          <h2
            className="font-display font-black text-cream uppercase mb-6"
            style={{ fontSize: "clamp(28px, 5vw, 44px)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Teil der Community<br />werden.
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/open-game" className="btn btn-pink" style={{ fontSize: "15px", padding: "14px 32px" }}>
              Open Game ausprobieren
            </Link>
            <Link href="/liga" className="btn btn-cream" style={{ fontSize: "15px", padding: "14px 32px" }}>
              Liga beitreten
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
