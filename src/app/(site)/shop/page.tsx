import Link from "next/link";

export const metadata = { title: "Shop — Ping Pong Lounge" };

export default function ShopPage() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden"
      style={{ background: "#0A0A0C" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(122,60,255,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-md mx-auto">
        <p className="eyebrow mb-4">Demnächst</p>
        <h1
          className="font-display font-black text-cream uppercase mb-4"
          style={{ fontSize: "clamp(36px, 6vw, 56px)", letterSpacing: "-0.02em", lineHeight: 0.95 }}
        >
          Shop
        </h1>
        <p className="text-cream-muted mb-8" style={{ fontSize: "15px", lineHeight: 1.65 }}>
          Rackets, Bälle, Merchandise &amp; mehr — unser Shop kommt bald. Schau bald wieder rein.
        </p>
        <Link href="/" className="btn btn-cream" style={{ fontSize: "14px", padding: "12px 24px" }}>
          ← Zurück zur Startseite
        </Link>
      </div>
    </main>
  );
}
