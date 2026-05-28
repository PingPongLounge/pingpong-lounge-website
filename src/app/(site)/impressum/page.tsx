import Link from "next/link";

export const metadata = { title: "Impressum — Ping Pong Lounge" };

export default function ImpressumPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-grey hover:text-cream transition-colors font-display font-bold mb-8 block" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        ← Startseite
      </Link>
      <p className="eyebrow mb-3">Rechtliches</p>
      <h1 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(28px, 5vw, 42px)", letterSpacing: "-0.02em" }}>
        Impressum
      </h1>

      <div className="text-cream-muted space-y-6" style={{ fontSize: "15px", lineHeight: 1.75 }}>
        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Betreiberin</h2>
          <p>
            Ping Pong Lounge AG<br />
            [Adresse]<br />
            [PLZ Ort]<br />
            Schweiz
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Kontakt</h2>
          <p>
            E-Mail: <a href="mailto:info@pingponglounge.ch" className="text-cream hover:text-pink transition-colors">info@pingponglounge.ch</a>
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Handelsregister</h2>
          <p>
            Handelsregisternummer: [CHE-xxx.xxx.xxx]<br />
            Handelsregisteramt: [Kanton]
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Mehrwertsteuer</h2>
          <p>MWST-Nr.: CHE-[xxx.xxx.xxx] MWST</p>
        </div>

        <p className="text-grey" style={{ fontSize: "13px" }}>
          [Bitte vervollständige dieses Impressum mit den korrekten Firmen- und Registerdaten.]
        </p>
      </div>
    </main>
  );
}
