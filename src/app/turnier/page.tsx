"use client";

import { useState, useEffect, useCallback } from "react";

// ─── TYPES ──────────────────────────────────────────────────────────────────

type Mode = "single" | "double";
type PlayerType = "einzel" | "doppel";
type Phase = "setup" | "bracket";

interface Match {
  id: string;
  p1: string | null;
  p2: string | null;
  winner: string | null;
  round: number;
  bracket: "winners" | "losers" | "grand";
  position: number; // slot in this round
}

interface TournamentState {
  mode: Mode;
  playerType: PlayerType;
  players: string[];
  matches: Match[];
  phase: Phase;
  champion: string | null;
  tournamentName: string;
}

// ─── HELPERS ────────────────────────────────────────────────────────────────

function nextPowerOf2(n: number): number {
  let p = 1;
  while (p < n) p *= 2;
  return p;
}

function buildSingleKO(players: string[]): Match[] {
  const size = nextPowerOf2(players.length);
  const seeded = [...players];
  while (seeded.length < size) seeded.push("BYE");
  const matches: Match[] = [];

  // Round 1
  for (let i = 0; i < size / 2; i++) {
    matches.push({
      id: `w-1-${i}`,
      p1: seeded[i * 2],
      p2: seeded[i * 2 + 1],
      winner: null,
      round: 1,
      bracket: "winners",
      position: i,
    });
  }

  // Subsequent rounds
  let rounds = Math.log2(size);
  for (let r = 2; r <= rounds; r++) {
    const prevRound = matches.filter(m => m.bracket === "winners" && m.round === r - 1);
    for (let i = 0; i < prevRound.length / 2; i++) {
      matches.push({
        id: `w-${r}-${i}`,
        p1: null,
        p2: null,
        winner: null,
        round: r,
        bracket: "winners",
        position: i,
      });
    }
  }

  return matches;
}

function buildDoubleKO(players: string[]): Match[] {
  const size = nextPowerOf2(players.length);
  const seeded = [...players];
  while (seeded.length < size) seeded.push("BYE");
  const matches: Match[] = [];

  // Winners bracket round 1
  for (let i = 0; i < size / 2; i++) {
    matches.push({
      id: `w-1-${i}`,
      p1: seeded[i * 2],
      p2: seeded[i * 2 + 1],
      winner: null,
      round: 1,
      bracket: "winners",
      position: i,
    });
  }

  // Winners bracket subsequent rounds
  let wRounds = Math.log2(size);
  for (let r = 2; r <= wRounds; r++) {
    const count = size / Math.pow(2, r);
    for (let i = 0; i < count; i++) {
      matches.push({
        id: `w-${r}-${i}`,
        p1: null,
        p2: null,
        winner: null,
        round: r,
        bracket: "winners",
        position: i,
      });
    }
  }

  // Losers bracket: number of losers rounds = 2*(wRounds-1)
  const lRounds = 2 * (wRounds - 1);
  for (let r = 1; r <= lRounds; r++) {
    // Losers bracket sizes
    const wLosersRound = Math.ceil(r / 2);
    const baseCount = size / Math.pow(2, wLosersRound + 1);
    const count = Math.max(1, Math.round(baseCount));
    for (let i = 0; i < count; i++) {
      matches.push({
        id: `l-${r}-${i}`,
        p1: null,
        p2: null,
        winner: null,
        round: r,
        bracket: "losers",
        position: i,
      });
    }
  }

  // Grand Final
  matches.push({
    id: "grand-1-0",
    p1: null,
    p2: null,
    winner: null,
    round: 1,
    bracket: "grand",
    position: 0,
  });

  return matches;
}

// Auto-advance BYE matches
function autoAdvanceByes(matches: Match[]): Match[] {
  const updated = matches.map(m => ({ ...m }));
  let changed = true;
  while (changed) {
    changed = false;
    for (const m of updated) {
      if (m.winner) continue;
      if (m.p1 === "BYE" && m.p2 !== null && m.p2 !== "BYE") {
        m.winner = m.p2;
        changed = true;
      } else if (m.p2 === "BYE" && m.p1 !== null && m.p1 !== "BYE") {
        m.winner = m.p1;
        changed = true;
      } else if (m.p1 === "BYE" && m.p2 === "BYE") {
        m.winner = "BYE";
        changed = true;
      }
    }
  }
  return updated;
}

function propagateWinners(matches: Match[], mode: Mode): Match[] {
  const updated = matches.map(m => ({ ...m }));

  if (mode === "single") {
    const maxRound = Math.max(...updated.filter(m => m.bracket === "winners").map(m => m.round));
    for (let r = 1; r < maxRound; r++) {
      const thisRound = updated.filter(m => m.bracket === "winners" && m.round === r);
      for (const match of thisRound) {
        if (!match.winner) continue;
        const nextPos = Math.floor(match.position / 2);
        const nextMatch = updated.find(m => m.bracket === "winners" && m.round === r + 1 && m.position === nextPos);
        if (!nextMatch) continue;
        if (match.position % 2 === 0) {
          if (!nextMatch.p1) nextMatch.p1 = match.winner;
        } else {
          if (!nextMatch.p2) nextMatch.p2 = match.winner;
        }
      }
    }
  }

  if (mode === "double") {
    const wRounds = Math.max(...updated.filter(m => m.bracket === "winners").map(m => m.round));

    // Propagate winners bracket
    for (let r = 1; r < wRounds; r++) {
      const thisRound = updated.filter(m => m.bracket === "winners" && m.round === r);
      for (const match of thisRound) {
        if (!match.winner) continue;
        const nextPos = Math.floor(match.position / 2);
        const nextMatch = updated.find(m => m.bracket === "winners" && m.round === r + 1 && m.position === nextPos);
        if (!nextMatch) continue;
        if (match.position % 2 === 0) {
          if (!nextMatch.p1) nextMatch.p1 = match.winner;
        } else {
          if (!nextMatch.p2) nextMatch.p2 = match.winner;
        }

        // Loser goes to losers bracket
        const loser = match.winner === match.p1 ? match.p2 : match.p1;
        if (!loser || loser === "BYE") continue;
        // Losers bracket round: odd rounds get new losers from winners
        const lRound = r === 1 ? 1 : (r - 1) * 2;
        const lMatch = updated.find(m => m.bracket === "losers" && m.round === lRound && m.position === match.position);
        if (lMatch && !lMatch.winner) {
          if (!lMatch.p1) lMatch.p1 = loser;
          else if (!lMatch.p2) lMatch.p2 = loser;
        }
      }
    }

    // Losers bracket propagation
    const lRoundsAll = updated.filter(m => m.bracket === "losers").map(m => m.round);
    if (lRoundsAll.length > 0) {
      const maxLRound = Math.max(...lRoundsAll);
      for (let r = 1; r < maxLRound; r++) {
        const thisRound = updated.filter(m => m.bracket === "losers" && m.round === r);
        for (const match of thisRound) {
          if (!match.winner) continue;
          const nextPos = Math.floor(match.position / 2);
          const nextMatch = updated.find(m => m.bracket === "losers" && m.round === r + 1 && m.position === nextPos);
          if (!nextMatch) continue;
          if (match.position % 2 === 0) {
            if (!nextMatch.p1) nextMatch.p1 = match.winner;
          } else {
            if (!nextMatch.p2) nextMatch.p2 = match.winner;
          }
        }
      }

      // Winners bracket final winner → Grand Final p1
      const wFinal = updated.find(m => m.bracket === "winners" && m.round === wRounds);
      const grandFinal = updated.find(m => m.bracket === "grand");
      if (wFinal?.winner && grandFinal) {
        if (!grandFinal.p1) grandFinal.p1 = wFinal.winner;
      }

      // Losers bracket final winner → Grand Final p2
      const lFinal = updated.filter(m => m.bracket === "losers" && m.round === maxLRound);
      if (lFinal.length > 0 && lFinal[0].winner && grandFinal) {
        if (!grandFinal.p2) grandFinal.p2 = lFinal[0].winner;
      }
    }
  }

  return autoAdvanceByes(updated);
}

// ─── NAME BANKS ──────────────────────────────────────────────────────────────

const SINGLE_NAMES = [
  "Spinmaster", "The Destroyer", "Backhand King", "Topspin Tyrant", "Slice Wizard",
  "The Returner", "Smash Machine", "Net Ninja", "Rubber Baron", "Serve Assassin",
  "Loop Lord", "Block Monster", "Speed Demon", "The Chopper", "Flick King",
  "Forehand Fury", "Ghost Spin", "Iron Wrist", "Laser Beam", "Missile Man",
  "No Mercy", "Penholder Pro", "Quick Draw", "Rally King", "Silent Killer",
  "Table Terror", "Underspin Ace", "Viper Strike", "Wall Defender", "X-Factor",
  "Zero Error", "Ace Hunter", "Ball Whisperer", "Chaos Cannon",
];

const DOUBLE_NAMES = [
  "Smash Brothers", "The Returners", "Ping Pong Mafia", "Double Trouble",
  "Fire & Ice", "The Terminators", "Table Sharks", "Spin Doctors",
  "Net Force", "Ball Busters", "Slam Dunk Duo", "The Avengers",
  "Thunder Pair", "Rubber Bandits", "Topspin Twins", "Chaos Control",
  "Rally Wolves", "The Choppers", "Speed Demons", "Iron Fist Duo",
  "Smash & Grab", "Loop Brothers", "Ghost Riders", "Viper Squad",
  "Backhand Boys", "Wall Street", "Serve & Destroy", "The Classics",
  "Zero Mercy", "Ace Duo", "Ninja Pair", "Laser Bros",
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── STORAGE KEY ─────────────────────────────────────────────────────────────
const STORAGE_KEY = "ppl-turnier-state";

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function TurnierPage() {
  const [state, setState] = useState<TournamentState | null>(null);
  const [setupPlayers, setSetupPlayers] = useState<string[]>(Array(8).fill(""));
  const [playerCount, setPlayerCount] = useState(8);
  const [mode, setMode] = useState<Mode>("double");
  const [playerType, setPlayerType] = useState<PlayerType>("einzel");
  const [tournamentName, setTournamentName] = useState("");
  const [newPlayerName, setNewPlayerName] = useState("");
  const [activeBracket, setActiveBracket] = useState<"winners" | "losers" | "grand">("winners");

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TournamentState;
        setState(parsed);
        if (parsed.phase === "setup") {
          setSetupPlayers(parsed.players.concat(Array(32).fill("")).slice(0, 32));
          setPlayerCount(parsed.players.length || 8);
          setMode(parsed.mode);
        }
      }
    } catch {
      // Ignore
    }
  }, []);

  const save = useCallback((s: TournamentState) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
    setState(s);
  }, []);

  function handleStart() {
    const filled = setupPlayers.slice(0, playerCount).map(p => p.trim()).filter(Boolean);
    if (filled.length < 2) return;
    const matches = mode === "single" ? buildSingleKO(filled) : buildDoubleKO(filled);
    const advanced = autoAdvanceByes(matches);
    const next: TournamentState = {
      mode, playerType, players: filled, matches: advanced,
      phase: "bracket", champion: null,
      tournamentName: tournamentName.trim() || "PPL Turnier",
    };
    save(next);
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    setState(null);
    setSetupPlayers(Array(8).fill(""));
    setPlayerCount(8);
    setMode("double");
    setPlayerType("einzel");
    setTournamentName("");
  }

  function handleWinner(matchId: string, winner: string) {
    if (!state) return;
    const updated = state.matches.map(m => m.id === matchId ? { ...m, winner } : { ...m });
    const propagated = propagateWinners(updated, state.mode);

    // Check for champion
    let champion: string | null = state.champion;
    if (state.mode === "single") {
      const maxRound = Math.max(...propagated.filter(m => m.bracket === "winners").map(m => m.round));
      const final = propagated.find(m => m.bracket === "winners" && m.round === maxRound);
      if (final?.winner && final.winner !== "BYE") champion = final.winner;
    } else {
      const grand = propagated.find(m => m.bracket === "grand");
      if (grand?.winner && grand.winner !== "BYE") champion = grand.winner;
    }

    save({ ...state, matches: propagated, champion });
  }

  function handleUndoWinner(matchId: string) {
    if (!state) return;
    // Remove winner from this match and clear downstream propagation by rebuilding
    const cleared = state.matches.map(m => {
      if (m.id === matchId) return { ...m, winner: null };
      // Clear auto-propagated slots in downstream matches - simplified: just clear if not in setup
      return m;
    });
    // Re-propagate from scratch
    const repropagated = propagateWinners(cleared, state.mode);
    save({ ...state, matches: repropagated, champion: null });
  }

  if (!state || state.phase === "setup") {
    return <SetupScreen
      playerCount={playerCount}
      setPlayerCount={setPlayerCount}
      setupPlayers={setupPlayers}
      setSetupPlayers={setSetupPlayers}
      newPlayerName={newPlayerName}
      setNewPlayerName={setNewPlayerName}
      mode={mode}
      setMode={setMode}
      playerType={playerType}
      setPlayerType={setPlayerType}
      tournamentName={tournamentName}
      setTournamentName={setTournamentName}
      onStart={handleStart}
    />;
  }

  return (
    <BracketScreen
      state={state}
      activeBracket={activeBracket}
      setActiveBracket={setActiveBracket}
      onWinner={handleWinner}
      onUndoWinner={handleUndoWinner}
      onReset={handleReset}
    />
  );
}

// ─── SETUP SCREEN ────────────────────────────────────────────────────────────

function SetupScreen({
  playerCount, setPlayerCount,
  setupPlayers, setSetupPlayers,
  newPlayerName, setNewPlayerName,
  mode, setMode,
  playerType, setPlayerType,
  tournamentName, setTournamentName,
  onStart,
}: {
  playerCount: number;
  setPlayerCount: (n: number) => void;
  setupPlayers: string[];
  setSetupPlayers: (p: string[]) => void;
  newPlayerName: string;
  setNewPlayerName: (s: string) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  playerType: PlayerType;
  setPlayerType: (t: PlayerType) => void;
  tournamentName: string;
  setTournamentName: (n: string) => void;
  onStart: () => void;
}) {
  const filledCount = setupPlayers.slice(0, playerCount).filter(p => p.trim()).length;
  const canStart = filledCount >= 2;

  function updatePlayer(i: number, val: string) {
    const next = [...setupPlayers];
    next[i] = val;
    setSetupPlayers(next);
  }

  function addQuick() {
    if (!newPlayerName.trim()) return;
    const idx = setupPlayers.slice(0, playerCount).findIndex(p => !p.trim());
    if (idx === -1) {
      if (playerCount < 32) {
        const next = [...setupPlayers];
        next[playerCount] = newPlayerName.trim();
        setSetupPlayers(next);
        setPlayerCount(playerCount + 1);
      }
    } else {
      updatePlayer(idx, newPlayerName.trim());
    }
    setNewPlayerName("");
  }

  function generateNames() {
    const bank = shuffle(playerType === "doppel" ? DOUBLE_NAMES : SINGLE_NAMES);
    const next = [...setupPlayers];
    let bankIdx = 0;
    for (let i = 0; i < playerCount; i++) {
      if (!next[i]?.trim() && bankIdx < bank.length) {
        next[i] = bank[bankIdx++];
      }
    }
    setSetupPlayers(next);
  }

  function clearAll() {
    setSetupPlayers(Array(32).fill(""));
  }

  return (
    <div style={{ minHeight: "100svh", background: "#0A0A0C", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #26282E", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "2px" }}>
            Ping Pong Lounge
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(22px, 5vw, 32px)", color: "#F5F1E8", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Turnier Setup
          </h1>
        </div>
        <div style={{ fontSize: "28px" }}>🏓</div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>

        {/* ── Turniername ── */}
        <div style={{ marginBottom: "20px" }}>
          <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#7E8088", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>Turniername</p>
          <input
            value={tournamentName}
            onChange={e => setTournamentName(e.target.value)}
            placeholder="z.B. PPL Oerlikon Cup 2025"
            style={{
              width: "100%", background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
              padding: "11px 14px", color: "#F5F1E8", fontSize: "14px", outline: "none",
              fontFamily: "var(--font-display)", fontWeight: 600,
            }}
          />
        </div>

        {/* ── Einzel / Doppel ── */}
        <div style={{ marginBottom: "20px" }}>
          <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#7E8088", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>Spielart</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {([
              ["einzel", "Einzel", "Spieler vs. Spieler", "🧍"],
              ["doppel", "Doppel", "Team vs. Team", "👥"],
            ] as const).map(([val, label, desc, icon]) => (
              <button key={val} onClick={() => setPlayerType(val)} style={{
                background: playerType === val ? "rgba(255,0,200,0.1)" : "#15161A",
                border: `1px solid ${playerType === val ? "#FF00C8" : "#26282E"}`,
                borderRadius: "10px", padding: "14px", textAlign: "left", cursor: "pointer", transition: "all 0.15s",
              }}>
                <p style={{ fontSize: "20px", marginBottom: "6px" }}>{icon}</p>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", color: playerType === val ? "#FF00C8" : "#F5F1E8", marginBottom: "3px" }}>{label}</p>
                <p style={{ fontSize: "11px", color: "#7E8088" }}>{desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ── K.O. Format ── */}
        <div style={{ marginBottom: "20px" }}>
          <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#7E8088", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>Format</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {([["double", "Doppel K.O.", "Jeder darf einmal verlieren — PPL Standard"], ["single", "Einfaches K.O.", "Klassisches Eliminationsformat"]] as const).map(([val, label, desc]) => (
              <button key={val} onClick={() => setMode(val)} style={{
                background: mode === val ? "rgba(255,0,200,0.1)" : "#15161A",
                border: `1px solid ${mode === val ? "#FF00C8" : "#26282E"}`,
                borderRadius: "10px", padding: "14px", textAlign: "left", cursor: "pointer", transition: "all 0.15s",
              }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", color: mode === val ? "#FF00C8" : "#F5F1E8", marginBottom: "4px" }}>{label}</p>
                <p style={{ fontSize: "12px", color: "#7E8088", lineHeight: 1.4 }}>{desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ── Anzahl Slots ── */}
        <div style={{ marginBottom: "16px" }}>
          <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#7E8088", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>
            Anzahl Slots · <span style={{ color: "#FF00C8" }}>{filledCount} ausgefüllt</span>
          </p>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {[4, 8, 16, 32].map(n => (
              <button key={n} onClick={() => setPlayerCount(n)} style={{
                background: playerCount === n ? "#FF00C8" : "#15161A",
                border: `1px solid ${playerCount === n ? "#FF00C8" : "#26282E"}`,
                borderRadius: "6px", padding: "6px 14px", cursor: "pointer",
                fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px",
                color: playerCount === n ? "#0A0A0C" : "#A8AAB2", transition: "all 0.15s",
              }}>{n}</button>
            ))}
          </div>
        </div>

        {/* ── Quick add + Generate ── */}
        <div style={{ marginBottom: "12px", display: "flex", gap: "8px" }}>
          <input
            value={newPlayerName}
            onChange={e => setNewPlayerName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addQuick()}
            placeholder={playerType === "doppel" ? "Teamname eingeben..." : "Spielername eingeben..."}
            style={{
              flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
              padding: "10px 14px", color: "#F5F1E8", fontSize: "14px", outline: "none",
              fontFamily: "var(--font-display)",
            }}
          />
          <button onClick={addQuick} style={{
            background: "#FF00C8", border: "none", borderRadius: "8px",
            padding: "10px 16px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "13px", color: "#0A0A0C", whiteSpace: "nowrap",
          }}>+ Add</button>
        </div>

        {/* Generate / Clear row */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <button onClick={generateNames} style={{
            flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "9px 14px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "12px", color: "#1FD1C4",
            textTransform: "uppercase" as const, letterSpacing: "0.08em",
          }}>
            🎲 Namen generieren
          </button>
          <button onClick={clearAll} style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "9px 14px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "12px", color: "#7E8088",
            textTransform: "uppercase" as const, letterSpacing: "0.08em",
          }}>
            Leeren
          </button>
        </div>

        {/* ── Player slots ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "24px" }}>
          {Array.from({ length: playerCount }).map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "8px 10px" }}>
              <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", minWidth: "18px" }}>#{i + 1}</span>
              <input
                value={setupPlayers[i] || ""}
                onChange={e => updatePlayer(i, e.target.value)}
                placeholder={playerType === "doppel" ? `Team ${i + 1}` : `Spieler ${i + 1}`}
                style={{
                  flex: 1, background: "transparent", border: "none", outline: "none",
                  color: "#F5F1E8", fontSize: "13px", fontFamily: "var(--font-display)", fontWeight: 600,
                }}
              />
              {setupPlayers[i]?.trim() && (
                <button onClick={() => updatePlayer(i, "")} style={{ background: "none", border: "none", cursor: "pointer", color: "#7E8088", fontSize: "12px", padding: "0" }}>✕</button>
              )}
            </div>
          ))}
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          disabled={!canStart}
          style={{
            width: "100%", background: canStart ? "#FF00C8" : "#26282E",
            border: "none", borderRadius: "10px", padding: "16px",
            fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px",
            color: canStart ? "#0A0A0C" : "#7E8088", cursor: canStart ? "pointer" : "not-allowed",
            textTransform: "uppercase", letterSpacing: "0.06em", transition: "all 0.15s",
          }}
        >
          {canStart ? `Turnier starten — ${filledCount} Spieler` : "Mind. 2 Spieler eingeben"}
        </button>
      </div>
    </div>
  );
}

// ─── BRACKET SCREEN ──────────────────────────────────────────────────────────

function BracketScreen({
  state, activeBracket, setActiveBracket, onWinner, onUndoWinner, onReset,
}: {
  state: TournamentState;
  activeBracket: "winners" | "losers" | "grand";
  setActiveBracket: (b: "winners" | "losers" | "grand") => void;
  onWinner: (id: string, winner: string) => void;
  onUndoWinner: (id: string) => void;
  onReset: () => void;
}) {
  const isDouble = state.mode === "double";

  const wMatches = state.matches.filter(m => m.bracket === "winners");
  const lMatches = state.matches.filter(m => m.bracket === "losers");
  const gMatches = state.matches.filter(m => m.bracket === "grand");

  const wRounds = [...new Set(wMatches.map(m => m.round))].sort((a, b) => a - b);
  const lRounds = [...new Set(lMatches.map(m => m.round))].sort((a, b) => a - b);

  const totalMatches = state.matches.length;
  const completedMatches = state.matches.filter(m => m.winner && m.winner !== "BYE").length;
  const byeMatches = state.matches.filter(m => m.winner === "BYE").length;

  const tabs = isDouble
    ? ([
        ["winners", `Winners (${wMatches.filter(m => m.winner && m.winner !== "BYE").length}/${wMatches.filter(m => m.p1 && m.p1 !== "BYE").length})`],
        ["losers", `Losers (${lMatches.filter(m => m.winner && m.winner !== "BYE").length}/${lMatches.filter(m => m.p1).length})`],
        ["grand", "Grand Final"],
      ] as const)
    : ([["winners", "Turnierbaum"]] as const);

  return (
    <div style={{ minHeight: "100svh", background: "#0A0A0C", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #26282E", padding: "12px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
          <div style={{ flex: 1, minWidth: 0, marginRight: "12px" }}>
            <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {state.mode === "double" ? "Doppel K.O." : "Einfaches K.O."} · {state.playerType === "doppel" ? "Teams" : "Spieler"}: {state.players.length}
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(16px, 4vw, 22px)", color: "#F5F1E8", lineHeight: 1.1, marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {state.tournamentName}
            </p>
            {state.champion && (
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(14px, 3vw, 18px)", color: "#FF00C8", marginTop: "4px" }}>
                🏆 {state.champion}
              </p>
            )}
          </div>
          <button onClick={onReset} style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "8px 14px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "11px", color: "#A8AAB2", textTransform: "uppercase", letterSpacing: "0.08em", flexShrink: 0,
          }}>Neu</button>
        </div>

        {/* Progress bar */}
        <div style={{ background: "#26282E", borderRadius: "4px", height: "4px", overflow: "hidden" }}>
          <div style={{
            height: "100%", background: "#FF00C8", borderRadius: "4px",
            width: `${totalMatches > byeMatches ? (completedMatches / (totalMatches - byeMatches)) * 100 : 0}%`,
            transition: "width 0.3s ease",
          }} />
        </div>
        <p style={{ fontSize: "10px", color: "#7E8088", marginTop: "4px", fontFamily: "var(--font-display)" }}>
          {completedMatches} von {totalMatches - byeMatches} Partien gespielt
        </p>
      </div>

      {/* Tabs */}
      {isDouble && (
        <div style={{ display: "flex", borderBottom: "1px solid #26282E", overflowX: "auto" }}>
          {tabs.map(([val, label]) => (
            <button key={val} onClick={() => setActiveBracket(val as "winners" | "losers" | "grand")} style={{
              flex: "0 0 auto", padding: "12px 20px",
              background: "none", border: "none",
              borderBottom: activeBracket === val ? "2px solid #FF00C8" : "2px solid transparent",
              cursor: "pointer",
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "12px",
              color: activeBracket === val ? "#FF00C8" : "#7E8088",
              textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap",
            }}>{label}</button>
          ))}
        </div>
      )}

      {/* Bracket content */}
      <div style={{ flex: 1, overflowX: "auto", overflowY: "auto", padding: "16px" }}>
        {(activeBracket === "winners" || !isDouble) && (
          <BracketRounds
            rounds={wRounds}
            matches={wMatches}
            title={isDouble ? "Winners Bracket" : undefined}
            onWinner={onWinner}
            onUndoWinner={onUndoWinner}
          />
        )}
        {activeBracket === "losers" && isDouble && lMatches.length > 0 && (
          <BracketRounds
            rounds={lRounds}
            matches={lMatches}
            title="Losers Bracket"
            onWinner={onWinner}
            onUndoWinner={onUndoWinner}
            accentColor="#FF9F2E"
          />
        )}
        {activeBracket === "grand" && isDouble && (
          <div>
            <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "16px" }}>
              Grand Final
            </p>
            <div style={{ maxWidth: "360px", margin: "0 auto" }}>
              {gMatches.map(m => (
                <MatchCard key={m.id} match={m} onWinner={onWinner} onUndoWinner={onUndoWinner} accentColor="#FF00C8" isGrand />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Round label helper
function getRoundLabel(round: number, maxRound: number): string {
  const remaining = maxRound - round;
  if (remaining === 0) return "Final";
  if (remaining === 1) return "Halbfinale";
  if (remaining === 2) return "Viertelfinale";
  return `Runde ${round}`;
}

function BracketRounds({
  rounds, matches, title, onWinner, onUndoWinner, accentColor = "#FF00C8",
}: {
  rounds: number[];
  matches: Match[];
  title?: string;
  onWinner: (id: string, w: string) => void;
  onUndoWinner: (id: string) => void;
  accentColor?: string;
}) {
  const [activeRound, setActiveRound] = useState(rounds[0] ?? 1);
  const maxRound = rounds.length > 0 ? Math.max(...rounds) : 1;

  // Keep activeRound in sync if rounds change
  useEffect(() => {
    if (!rounds.includes(activeRound)) setActiveRound(rounds[0] ?? 1);
  }, [rounds, activeRound]);

  const roundMatches = matches
    .filter(m => m.round === activeRound)
    .sort((a, b) => a.position - b.position);

  // Check if there are pending matches in this round
  const pendingInRound = (r: number) =>
    matches.filter(m => m.round === r && !m.winner && m.p1 && m.p2 && m.p1 !== "BYE" && m.p2 !== "BYE").length;

  return (
    <div>
      {title && (
        <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: accentColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "10px" }}>
          {title}
        </p>
      )}

      {/* Round selector tabs — horizontal scroll */}
      <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "2px", marginBottom: "14px", WebkitOverflowScrolling: "touch" as unknown as undefined }}>
        {rounds.map(r => {
          const isActive = r === activeRound;
          const pending = pendingInRound(r);
          const allDone = matches.filter(m => m.round === r && m.p1 && m.p2 && m.p1 !== "BYE" && m.p2 !== "BYE").every(m => !!m.winner);
          return (
            <button key={r} onClick={() => setActiveRound(r)} style={{
              flexShrink: 0,
              background: isActive ? accentColor : "#15161A",
              border: `1px solid ${isActive ? accentColor : allDone ? "rgba(31,209,196,0.3)" : "#26282E"}`,
              borderRadius: "20px",
              padding: "5px 12px",
              cursor: "pointer",
              fontFamily: "var(--font-display)", fontWeight: 700,
              fontSize: "11px",
              color: isActive ? "#0A0A0C" : allDone ? "#1FD1C4" : "#A8AAB2",
              whiteSpace: "nowrap",
            }}>
              {getRoundLabel(r, maxRound)}
              {!allDone && pending > 0 && !isActive && (
                <span style={{ marginLeft: "5px", background: "#FF00C8", borderRadius: "8px", padding: "1px 5px", fontSize: "9px", color: "#0A0A0C" }}>{pending}</span>
              )}
              {allDone && !isActive && <span style={{ marginLeft: "4px" }}>✓</span>}
            </button>
          );
        })}
      </div>

      {/* Match cards for selected round */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {roundMatches.map(m => (
          <MatchCard key={m.id} match={m} onWinner={onWinner} onUndoWinner={onUndoWinner} accentColor={accentColor} />
        ))}
        {roundMatches.length === 0 && (
          <p style={{ color: "#7E8088", fontSize: "13px", fontFamily: "var(--font-display)", textAlign: "center", padding: "20px 0" }}>Noch keine Partien in dieser Runde.</p>
        )}
      </div>

      {/* Navigation arrows */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "16px", gap: "8px" }}>
        <button
          disabled={activeRound === rounds[0]}
          onClick={() => { const idx = rounds.indexOf(activeRound); if (idx > 0) setActiveRound(rounds[idx - 1]); }}
          style={{
            flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "10px", cursor: activeRound === rounds[0] ? "not-allowed" : "pointer",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "12px",
            color: activeRound === rounds[0] ? "#3A3C42" : "#A8AAB2",
          }}
        >← Vorherige</button>
        <button
          disabled={activeRound === rounds[rounds.length - 1]}
          onClick={() => { const idx = rounds.indexOf(activeRound); if (idx < rounds.length - 1) setActiveRound(rounds[idx + 1]); }}
          style={{
            flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "10px", cursor: activeRound === rounds[rounds.length - 1] ? "not-allowed" : "pointer",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "12px",
            color: activeRound === rounds[rounds.length - 1] ? "#3A3C42" : "#F5F1E8",
          }}
        >Nächste →</button>
      </div>
    </div>
  );
}

function MatchCard({
  match, onWinner, onUndoWinner, accentColor = "#FF00C8", isGrand = false,
}: {
  match: Match;
  onWinner: (id: string, w: string) => void;
  onUndoWinner: (id: string) => void;
  accentColor?: string;
  isGrand?: boolean;
}) {
  const isEmpty = !match.p1 && !match.p2;

  return (
    <div style={{
      background: isGrand ? "rgba(255,0,200,0.05)" : "#15161A",
      border: `1px solid ${match.winner ? accentColor + "55" : "#26282E"}`,
      borderRadius: "12px",
      overflow: "hidden",
      opacity: isEmpty ? 0.35 : 1,
    }}>
      {[match.p1, match.p2].map((player, idx) => {
        const isWinner = match.winner === player;
        const isLoser = !!(match.winner && match.winner !== player);
        const otherPlayer = idx === 0 ? match.p2 : match.p1;
        const canClick = !match.winner && player && player !== "BYE" && otherPlayer && otherPlayer !== "BYE";

        return (
          <div
            key={idx}
            onClick={() => canClick && onWinner(match.id, player!)}
            style={{
              padding: isGrand ? "16px 16px" : "12px 14px",
              borderBottom: idx === 0 ? "1px solid #26282E" : "none",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: isWinner ? `${accentColor}18` : "transparent",
              cursor: canClick ? "pointer" : "default",
              minHeight: isGrand ? "54px" : "44px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1, minWidth: 0 }}>
              {/* Score dot */}
              <div style={{
                width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                background: isWinner ? accentColor : isLoser ? "#26282E" : canClick ? "#34373F" : "#26282E",
              }} />
              <span style={{
                fontFamily: "var(--font-display)", fontWeight: isWinner ? 700 : 500,
                fontSize: isGrand ? "16px" : "14px",
                color: isWinner ? accentColor : isLoser ? "#3A3C42" : player ? "#F5F1E8" : "#3A3C42",
                textDecoration: isLoser ? "line-through" : "none",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                {player === "BYE" ? <span style={{ color: "#3A3C42", fontSize: "12px" }}>Freilos</span> : (player || "—")}
              </span>
            </div>
            {isWinner && <span style={{ fontSize: isGrand ? "18px" : "14px", flexShrink: 0 }}>🏆</span>}
            {canClick && (
              <span style={{
                fontSize: "11px", color: accentColor, fontFamily: "var(--font-display)", fontWeight: 700,
                flexShrink: 0, marginLeft: "8px", background: `${accentColor}18`,
                padding: "3px 8px", borderRadius: "6px",
              }}>Gewonnen</span>
            )}
          </div>
        );
      })}

      {match.winner && match.winner !== "BYE" && (
        <div style={{ padding: "6px 14px", borderTop: "1px solid #26282E", display: "flex", justifyContent: "flex-end" }}>
          <button onClick={() => onUndoWinner(match.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "11px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 600,
          }}>↩ Rückgängig</button>
        </div>
      )}
    </div>
  );
}
