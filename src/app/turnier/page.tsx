"use client";

import { useState, useEffect, useCallback } from "react";

// ─── TYPES ──────────────────────────────────────────────────────────────────

type Mode = "single" | "double";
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
  players: string[];
  matches: Match[];
  phase: Phase;
  champion: string | null;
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

// ─── STORAGE KEY ─────────────────────────────────────────────────────────────
const STORAGE_KEY = "ppl-turnier-state";

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function TurnierPage() {
  const [state, setState] = useState<TournamentState | null>(null);
  const [setupPlayers, setSetupPlayers] = useState<string[]>(Array(8).fill(""));
  const [playerCount, setPlayerCount] = useState(8);
  const [mode, setMode] = useState<Mode>("double");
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
    const next: TournamentState = { mode, players: filled, matches: advanced, phase: "bracket", champion: null };
    save(next);
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    setState(null);
    setSetupPlayers(Array(8).fill(""));
    setPlayerCount(8);
    setMode("double");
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
  mode, setMode, onStart,
}: {
  playerCount: number;
  setPlayerCount: (n: number) => void;
  setupPlayers: string[];
  setSetupPlayers: (p: string[]) => void;
  newPlayerName: string;
  setNewPlayerName: (s: string) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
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
    // Find first empty slot
    const idx = setupPlayers.slice(0, playerCount).findIndex(p => !p.trim());
    if (idx === -1) {
      // Add slot if under 32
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
        {/* Mode */}
        <div style={{ marginBottom: "24px" }}>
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

        {/* Player count */}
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

        {/* Quick add */}
        <div style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
          <input
            value={newPlayerName}
            onChange={e => setNewPlayerName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addQuick()}
            placeholder="Spielername eingeben..."
            style={{
              flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
              padding: "10px 14px", color: "#F5F1E8", fontSize: "14px", outline: "none",
              fontFamily: "var(--font-display)",
            }}
          />
          <button onClick={addQuick} style={{
            background: "#FF00C8", border: "none", borderRadius: "8px",
            padding: "10px 16px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "13px", color: "#0A0A0C",
          }}>+ Add</button>
        </div>

        {/* Player slots */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "24px" }}>
          {Array.from({ length: playerCount }).map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "8px 10px" }}>
              <span style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", minWidth: "18px" }}>#{i + 1}</span>
              <input
                value={setupPlayers[i] || ""}
                onChange={e => updatePlayer(i, e.target.value)}
                placeholder={`Spieler ${i + 1}`}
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
          <div>
            <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {state.mode === "double" ? "Doppel K.O." : "Einfaches K.O."} · {state.players.length} Spieler
            </p>
            {state.champion && (
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(16px, 4vw, 22px)", color: "#FF00C8", marginTop: "2px" }}>
                🏆 Champion: {state.champion}
              </p>
            )}
          </div>
          <button onClick={onReset} style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "8px 14px", cursor: "pointer", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: "11px", color: "#A8AAB2", textTransform: "uppercase", letterSpacing: "0.08em",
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
  const roundLabels: Record<number, string> = {};
  const maxRound = Math.max(...rounds);
  rounds.forEach(r => {
    const remaining = maxRound - r;
    if (remaining === 0) roundLabels[r] = "Final";
    else if (remaining === 1) roundLabels[r] = "Halbfinale";
    else if (remaining === 2) roundLabels[r] = "Viertelfinale";
    else roundLabels[r] = `Runde ${r}`;
  });

  return (
    <div>
      {title && (
        <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: accentColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "12px" }}>
          {title}
        </p>
      )}
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        {rounds.map(round => {
          const roundMatches = matches.filter(m => m.round === round).sort((a, b) => a.position - b.position);
          return (
            <div key={round} style={{ flex: "0 0 auto", minWidth: "200px", maxWidth: "240px" }}>
              <p style={{
                fontSize: "9px", fontFamily: "var(--font-display)", fontWeight: 700,
                color: "#7E8088", letterSpacing: "0.12em", textTransform: "uppercase",
                marginBottom: "8px", textAlign: "center",
              }}>{roundLabels[round] || `Runde ${round}`}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {roundMatches.map(m => (
                  <MatchCard key={m.id} match={m} onWinner={onWinner} onUndoWinner={onUndoWinner} accentColor={accentColor} />
                ))}
              </div>
            </div>
          );
        })}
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
  const isBye = match.p1 === "BYE" || match.p2 === "BYE";
  const isEmpty = !match.p1 && !match.p2;

  return (
    <div style={{
      background: isGrand ? "rgba(255,0,200,0.05)" : "#15161A",
      border: `1px solid ${match.winner ? accentColor + "44" : "#26282E"}`,
      borderRadius: "10px",
      overflow: "hidden",
      opacity: isEmpty ? 0.4 : 1,
    }}>
      {[match.p1, match.p2].map((player, idx) => {
        const isWinner = match.winner === player;
        const isLoser = match.winner && match.winner !== player;
        const canClick = !match.winner && player && player !== "BYE" &&
          ((idx === 0 && match.p2 !== null) || (idx === 1 && match.p1 !== null));

        return (
          <div
            key={idx}
            onClick={() => canClick && onWinner(match.id, player!)}
            style={{
              padding: "10px 12px",
              borderBottom: idx === 0 ? "1px solid #26282E" : "none",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: isWinner ? `${accentColor}15` : "transparent",
              cursor: canClick ? "pointer" : "default",
              transition: "background 0.15s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {isWinner && <span style={{ fontSize: "12px" }}>🏆</span>}
              <span style={{
                fontFamily: "var(--font-display)", fontWeight: isWinner ? 700 : 500,
                fontSize: isGrand ? "15px" : "13px",
                color: isWinner ? accentColor : isLoser ? "#7E8088" : player ? "#F5F1E8" : "#3A3C42",
                textDecoration: isLoser ? "line-through" : "none",
              }}>
                {player || "—"}
              </span>
            </div>
            {canClick && (
              <span style={{ fontSize: "10px", color: accentColor, fontFamily: "var(--font-display)", fontWeight: 700 }}>Tap ✓</span>
            )}
          </div>
        );
      })}

      {match.winner && match.winner !== "BYE" && (
        <div style={{ padding: "4px 12px", borderTop: "1px solid #26282E", display: "flex", justifyContent: "flex-end" }}>
          <button onClick={() => onUndoWinner(match.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "10px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 600,
          }}>↩ Rückgängig</button>
        </div>
      )}
    </div>
  );
}
