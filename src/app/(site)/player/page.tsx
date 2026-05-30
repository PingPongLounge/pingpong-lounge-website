import Link from "next/link";
import Image from "next/image";
export const metadata = { title: "Player — Ping Pong Lounge" };
const LEVELS = [
  { name: "Locker", elo: "< 1100", color: "#4ADE80" },
  { name: "Hobby", elo: "1100-1300", color: "#FACC15" },
  { name: "Fortgeschritten", elo: "1300-1500", color: "#FB923C" },
  { name: "Competitive", elo: "> 1500", color: "#FF00C8" },
];
const CITIES = ["Zurich","Basel","Luzern","St. Gallen"];
export default function PlayerPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#0A0A0C", color: "#FFF9F3" }}>
      <section style={{ position: "relative", padding: "100px 20px 60px", maxWidth: "700px", margin: "0 auto", textAlign: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "700px", opacity: 0.35, pointerEvents: "none" }}>
          <Image src="/player-hero.svg" alt="" width={700} height={438} style={{ width: "100%", height: "auto" }} priority/>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "12px" }}>Dein Bereich</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,10vw,80px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.95, margin: "0 0 20px" }}>PLAYER</h1>
          <p style={{ fontSize: "16px", color: "#6B6E7A", maxWidth: "400px", margin: "0 auto" }}>Turniere, Liga, dein ELO-Ranking — alles an einem Ort.</p>
        </div>
      </section>
      <section style={{ maxWidth: "700px", margin: "0 auto", padding: "0 20px 60px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <Link href="/turnier" style={{ textDecoration: "none" }}>
          <div style={{ background: "#0D0E12", border: "1px solid #26282E", borderRadius: "16px", overflow: "hidden", cursor: "pointer" }}>
            <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
              <Image src="/player-team.svg" alt="Team Events" fill style={{ objectFit: "cover", opacity: 0.9 }}/>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, #0D0E12 100%)" }}/>
              <span style={{ position: "absolute", top: "12px", right: "12px", fontSize: "10px", fontWeight: 700, color: "#FF00C8", background: "rgba(255,0,200,0.15)", border: "1px solid rgba(255,0,200,0.3)", borderRadius: "999px", padding: "4px 10px" }}>LIVE</span>
            </div>
            <div style={{ padding: "16px 20px 20px", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: "0 0 4px" }}>Team Events</p>
                <p style={{ fontSize: "13px", color: "#6B6E7A", margin: 0 }}>Firmenevent und Teambuilding — Turnier sofort starten, QR-Code, Live-Bracket</p>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF00C8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </div>
        </Link>
        <div style={{ background: "#0D0E12", border: "1px solid #1A1B1F", borderRadius: "16px", overflow: "hidden", opacity: 0.75 }}>
          <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
            <Image src="/player-liga.svg" alt="Liga" fill style={{ objectFit: "cover" }}/>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, #0D0E12 100%)" }}/>
            <span style={{ position: "absolute", top: "12px", right: "12px", fontSize: "10px", fontWeight: 700, color: "#6B6E7A", background: "#1A1B1F", borderRadius: "999px", padding: "4px 10px" }}>Q3 2026</span>
          </div>
          <div style={{ padding: "16px 20px 20px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 900, color: "#FFF9F3", textTransform: "uppercase", margin: "0 0 4px" }}>Liga und Ranking</p>
            <p style={{ fontSize: "13px", color: "#6B6E7A", margin: "0 0 14px" }}>Stadtweise Saisons, Round Robin, Live-Tabelle, Auf-/Abstieg, ELO</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
              {CITIES.map(c => (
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
        <Link href="/liga" style={{ textDecoration: "none", display: "inline-block", background: "#FF00C8", color: "#0A0A0C", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.08em", padding: "14px 32px", borderRadius: "8px" }}>Warteliste Liga</Link>
      </section>
    </main>
  );
}
