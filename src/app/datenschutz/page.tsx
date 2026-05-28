import Link from "next/link";

export const metadata = { title: "Datenschutz — Ping Pong Lounge" };

export default function DatenschutzPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-grey hover:text-cream transition-colors font-display font-bold mb-8 block" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        ← Startseite
      </Link>
      <p className="eyebrow mb-3">Rechtliches</p>
      <h1 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(28px, 5vw, 42px)", letterSpacing: "-0.02em" }}>
        Datenschutz&shy;erklärung
      </h1>

      <div className="text-cream-muted space-y-6" style={{ fontSize: "15px", lineHeight: 1.75 }}>
        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Verantwortliche Stelle</h2>
          <p>
            Ping Pong Lounge AG<br />
            info@pingponglounge.ch
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Erhebung von Daten</h2>
          <p>
            Diese Website erhebt beim Besuch automatisch technische Daten (IP-Adresse, Browser, Zugriffszeitpunkt). Diese Daten werden ausschliesslich zur Sicherstellung des Betriebs verwendet und nicht an Dritte weitergegeben.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Kontaktformular</h2>
          <p>
            Daten, die über das Kontaktformular übermittelt werden, werden ausschliesslich zur Bearbeitung deiner Anfrage verwendet.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Cookies</h2>
          <p>
            Diese Website verwendet technisch notwendige Cookies. Analyse- oder Marketing-Cookies werden nur mit deiner Einwilligung gesetzt.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>Deine Rechte</h2>
          <p>
            Du hast das Recht auf Auskunft, Berichtigung, Löschung und Datenübertragbarkeit deiner Daten. Anfragen richte bitte an: <a href="mailto:info@pingponglounge.ch" className="text-cream hover:text-pink transition-colors">info@pingponglounge.ch</a>
          </p>
        </div>

        <p className="text-grey" style={{ fontSize: "13px" }}>
          [Diese Datenschutzerklärung ist ein Platzhalter und muss durch einen Rechtsanwalt geprüft und vervollständigt werden.]
        </p>
      </div>
    </main>
  );
}
