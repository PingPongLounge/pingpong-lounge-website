import Link from "next/link";

export const metadata = { title: "AGB — Ping Pong Lounge" };

export default function AGBPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-grey hover:text-cream transition-colors font-display font-bold mb-8 block" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        ← Startseite
      </Link>
      <p className="eyebrow mb-3">Rechtliches</p>
      <h1 className="font-display font-black text-cream uppercase mb-8" style={{ fontSize: "clamp(28px, 5vw, 42px)", letterSpacing: "-0.02em" }}>
        Allgemeine<br />Geschäfts&shy;bedingungen
      </h1>

      <div className="text-cream-muted space-y-6" style={{ fontSize: "15px", lineHeight: 1.75 }}>
        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>1. Geltungsbereich</h2>
          <p>
            Diese AGB gelten für alle Buchungen, Veranstaltungen und Dienstleistungen der Ping Pong Lounge AG.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>2. Buchung & Zahlung</h2>
          <p>
            Tischreservierungen sind verbindlich. Bei Nichterscheinen ohne Absage wird die Buchungsgebühr in Rechnung gestellt. Zahlungen sind vor Ort oder via Online-Buchungssystem zu leisten.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>3. Stornierung</h2>
          <p>
            Stornierungen müssen mindestens 24 Stunden vor dem Termin erfolgen. Spätere Stornierungen können mit einer Gebühr belastet werden.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>4. Hausordnung</h2>
          <p>
            Gäste sind angehalten, die Einrichtungen pfleglich zu behandeln. Bei mutwilliger Beschädigung wird Schadenersatz geltend gemacht. Der Zutritt kann bei Verstössen verweigert werden.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>5. Haftung</h2>
          <p>
            Die Ping Pong Lounge AG haftet nicht für persönliche Gegenstände der Gäste. Die Nutzung der Anlagen erfolgt auf eigene Gefahr.
          </p>
        </div>

        <div>
          <h2 className="font-display font-bold text-cream uppercase mb-2" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>6. Anwendbares Recht</h2>
          <p>
            Es gilt Schweizer Recht. Gerichtsstand ist Zürich.
          </p>
        </div>

        <p className="text-grey" style={{ fontSize: "13px" }}>
          [Diese AGB sind ein Platzhalter und müssen durch einen Rechtsanwalt geprüft und vervollständigt werden.]
        </p>
      </div>
    </main>
  );
}
