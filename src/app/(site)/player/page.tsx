import Link from "next/link";
export const metadata = { title: "Player — Ping Pong Lounge" };
const LEVELS = [
  { name: "Locker", elo: "< 1100", color: "#4ADE80" },
  { name: "Hobby", elo: "1100–1300", color: "#FACC15" },
  { name: "Fortgeschritten", elo: "1300–1500", color: "#FB923C" },
  { name: "Competitive", elo: "> 1500", color: "#FF00C8" },
];
export default function PlayerPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#0A0A0C", color: "#FFF9F3" }}>
      <section style={{ padding: "100px 20px 60px", maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "12px" }}>Dein Bereich</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,10vw,80px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, margin: "0 0 20px" }}>PLAYER</h1>
        <p style={{ fontSize: "16px", color: "#6B6E7A", maxWidth: "400px", margin: "0 auto" }}>Turniere, Liga, dein ELO-Ranking — alles an einem Ort.</p>
      </section>
      <section style={{ maxWidth: "700px", margin: "0 auto", padding: "0 20px 60px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <Link href="/turnier" style={{ textDecoration: "none" }}>
          <div style={{ background: "#0D0E12", border: "1px solid #26282E", borderRadius: "16px", padding: "24px", display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ width: "56px", height: "56px", background: "rgba(255,0,200,0.12)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF00C8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: 0 }}>Team Events</p>
                <span style={{ fontSize: "10px", fontWeight: 700, color: "#FF00C8", background: "rgba(255,0,200,0.12)", borderRadius: "999px", padding: "2px 8px" }}>LIVE</span>
              </div>
              <p style={{ fontSize: "13px", color: "#6B6E7A", margin: 0 }}>Firmenevent & Teambuilding — Turnier sofort starten, QR-Code, Live-Bracket</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6E7A" strokeWidth="1.7" strokeLinecap="round"
cd /Users/user/pingponglounge-web && mkdir -p "src/app/(site)/player" && cat > "src/app/(site)/player/page.tsx" << 'EOF'
import Link from "next/link";
export const metadata = { title: "Player — Ping Pong Lounge" };
const LEVELS = [
  { name: "Locker", elo: "< 1100", color: "#4ADE80" },
  { name: "Hobby", elo: "1100–1300", color: "#FACC15" },
  { name: "Fortgeschritten", elo: "1300–1500", color: "#FB923C" },
  { name: "Competitive", elo: "> 1500", color: "#FF00C8" },
];
export default function PlayerPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#0A0A0C", color: "#FFF9F3" }}>
      <section style={{ padding: "100px 20px 60px", maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "12px" }}>Dein Bereich</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,10vw,80px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, margin: "0 0 20px" }}>PLAYER</h1>
        <p style={{ fontSize: "16px", color: "#6B6E7A", maxWidth: "400px", margin: "0 auto" }}>Turniere, Liga, dein ELO-Ranking — alles an einem Ort.</p>
      </section>
      <section style={{ maxWidth: "700px", margin: "0 auto", padding: "0 20px 60px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <Link href="/turnier" style={{ textDecoration: "none" }}>
          <div style={{ background: "#0D0E12", border: "1px solid #26282E", borderRadius: "16px", padding: "24px", display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ width: "56px", height: "56px", background: "rgba(255,0,200,0.12)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF00C8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M9.5 20h5"/><path d="M12 14v4"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: 0 }}>Team Events</p>
                <span style={{ fontSize: "10px", fontWeight: 700, color: "#FF00C8", background: "rgba(255,0,200,0.12)", borderRadius: "999px", padding: "2px 8px" }}>LIVE</span>
              </div>
              <p style={{ fontSize: "13px", color: "#6B6E7A", margin: 0 }}>Firmenevent & Teambuilding — Turnier sofort starten, QR-Code, Live-Bracket</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6E7A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </div>
        </Link>
        <div style={{ background: "#0D0E12", border: "1px solid #1A1B1F", borderRadius: "16px", padding: "24px", opacity: 0.6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px" }}>
            <div style={{ width: "56px", height: "56px", background: "rgba(255,0,200,0.08)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF00C8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v4H3z"/><path d="M3 10h18v4H3z"/><path d="M3 17h18v4H3z"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: 0 }}>Liga & Ranking</p>
                <span style={{ fontSize: "10px", fontWeight: 700, color: "#6B6E7A", background: "#1A1B1F", borderRadius: "999px", padding: "2px 8px" }}>Q3 2026</span>
              </div>
              <p style={{ fontSize: "13px", color: "#6B6E7A", margin: 0 }}>Stadtweise Saisons, Round Robin, Live-Tabelle, Auf-/Abstieg, ELO</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
            {["Zürich","Basel","Luzern","St. Gallen"].map(c => (
              <span key={c} style={{ fontSize: "12px", color: "#A8AAB2", background: "#141518", border: "1px solid #26282E", borderRadius: "999px", padding: "4px 12px" }}>{c}</span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {LEVELS.map(l => (
              <div key={l.name} style={{ background: "#141518", borderRadius: "10px", padding: "10px 12px", borderLeft: `3px solid ${l.color}` }}>
                <p style={{ fontSize: "12px", fontWeight: 700, color: l.color, margin: "0 0 2px", textTransform: "uppercase" }}>{l.name}</p>
                <p style={{ fontSize: "11px", color: "#6B6E7A", margin: 0 }}>ELO {l.elo}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "#0D0E12", border: "1px solid #1A1B1F", borderRadius: "16px", padding: "24px", display: "flex", alignItems: "center", gap: "20px", opacity: 0.6 }}>
          <div style={{ width: "56px", height: "56px", background: "rgba(255,249,243,0.05)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFF9F3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: 0 }}>Mein Profil</p>
              <span style={{ fontSize: "10px", fontWeight: 700, color: "#6B6E7A", background: "#1A1B1F", borderRadius: "999px", padding: "2px 8px" }}>Q3 2026</span>
            </div>
            <p style={{ fontSize: "13px", color: "#6B6E7A", margin: 0 }}>ELO-Verlauf, Matchhistorie, Win-Rate, Turnierresultate</p>
          </div>
        </div>
      </section>
      <section style={{ borderTop: "1px solid #1A1B1F", padding: "60px 20px", maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "12px" }}>Launch Q3 2026</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,6vw,40px)", fontWeight: 900, textTransform: "uppercase", margin: "0 0 16px" }}>Sei dabei wenn es startet</h2>
        <Link href="/liga" style={{ textDecoration: "none", display: "inline-block", background: "#FF00C8", color: "#0A0A0C", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.08em", padding: "14px 32px", borderRadius: "8px" }}>Warteliste → Liga</Link>
      </section>
    </main>
  );
}
