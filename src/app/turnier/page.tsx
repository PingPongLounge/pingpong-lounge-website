"use client";

import { useState, useEffect, useCallback, useRef } from "react";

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
  const [tournamentId, setTournamentId] = useState<string | null>(null);
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from Supabase per ?id= oder localStorage fallback
  useEffect(() => {
    async function load() {
      try {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        if (id) {
          const res = await fetch(`/api/tournament?id=${id}`);
          if (res.ok) {
            const data = await res.json();
            setState(data as TournamentState);
            setTournamentId(id);
            return;
          }
        }
        // Fallback: localStorage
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
      } catch { /* ignore */ }
    }
    load();
  }, []);

  const save = useCallback((s: TournamentState, id?: string | null) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
    setState(s);
    const tid = id !== undefined ? id : tournamentId;
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(async () => {
      try {
        if (tid) {
          await fetch("/api/tournament", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: tid, ...s }) });
        }
      } catch { /* ignore */ }
    }, 500);
  }, [tournamentId]);

  async function handleStart() {
    const filled = setupPlayers.slice(0, playerCount).map(p => p.trim()).filter(Boolean);
    if (filled.length < 2) return;
    const matches = mode === "single" ? buildSingleKO(filled) : buildDoubleKO(filled);
    const advanced = autoAdvanceByes(matches);
    const next: TournamentState = {
      mode, playerType, players: filled, matches: advanced,
      phase: "bracket", champion: null,
      tournamentName: tournamentName.trim() || "PPL Turnier",
    };
    try {
      const res = await fetch("/api/tournament", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
      if (res.ok) {
        const { id } = await res.json();
        setTournamentId(id);
        window.history.replaceState({}, "", `${window.location.pathname}?id=${id}`);
        save(next, id);
        return;
      }
    } catch { /* ignore */ }
    save(next, null);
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
      tournamentId={tournamentId}
    />
  );
}

// ─── SETUP SCREEN ────────────────────────────────────────────────────────────

// Segmented control pill
function SegControl<T extends string>({ options, value, onChange }: {
  options: { val: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div style={{
      display: "flex", background: "#0D0E12", borderRadius: "10px",
      padding: "3px", border: "1px solid #1E2028", gap: "2px",
    }}>
      {options.map(o => (
        <button
          key={o.val}
          onClick={() => onChange(o.val)}
          style={{
            flex: 1, border: "none", borderRadius: "7px", padding: "10px 8px",
            cursor: "pointer", transition: "all 0.15s",
            background: value === o.val ? "#FF00C8" : "transparent",
            fontFamily: "var(--font-display)",
            fontWeight: 800, fontSize: "15px",
            color: value === o.val ? "#0A0A0C" : "#FFFFFF",
            letterSpacing: "0.01em",
          }}
        >{o.label}</button>
      ))}
    </div>
  );
}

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
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const filledCount = setupPlayers.slice(0, playerCount).filter(p => p.trim()).length;
  const canStart = filledCount >= 2;
  const SLOTS = [4, 8, 16, 32, 64] as const;

  function updatePlayer(i: number, val: string) {
    const next = [...setupPlayers];
    next[i] = val;
    setSetupPlayers(next);
  }

  function addQuick() {
    if (!newPlayerName.trim()) return;
    const idx = setupPlayers.slice(0, playerCount).findIndex(p => !p.trim());
    if (idx === -1) {
      if (playerCount < 64) {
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
    setSetupPlayers(Array(64).fill(""));
  }

  const spielartDesc = playerType === "einzel"
    ? "Jeder Spieler tritt alleine an — 1 gegen 1"
    : "Teams aus je zwei Spielern — 2 gegen 2";
  const formatDesc = mode === "double"
    ? "Jeder darf einmal verlieren. Der PPL Standard."
    : "Eine Niederlage und du bist raus — klassisch.";
  const slotsDesc: Record<number, string> = {
    4:  "Mini-Turnier — ideal für kleine Gruppen",
    8:  "Klassisches Format, 3–4 Runden",
    16: "Grosses Turnier, bis zu 4 Runden",
    32: "Mega-Turnier — bis zu 32 Teilnehmer",
    64: "Max-Turnier — bis zu 64 Teilnehmer",
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "22px",
    color: "#FFFFFF", letterSpacing: "-0.01em", lineHeight: 1.1, marginBottom: "6px",
  };
  const subStyle: React.CSSProperties = {
    fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "13px",
    color: "#7E8088", lineHeight: 1.5, marginBottom: "20px",
  };

  // Step dots
  const StepDots = () => (
    <div style={{ display: "flex", gap: "6px", alignItems: "center", marginBottom: "28px" }}>
      {[1, 2, 3].map(s => (
        <div key={s} style={{
          height: "3px", borderRadius: "2px",
          width: s === step ? "24px" : "10px",
          background: s === step ? "#FF00C8" : s < step ? "#FF00C820" : "#1E2028",
          transition: "all 0.25s",
        }} />
      ))}
      <span style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "10px",
        color: "#3A3D47", letterSpacing: "0.1em", textTransform: "uppercase", marginLeft: "4px",
      }}>Schritt {step} / 3</span>
    </div>
  );

  return (
    // Outer: full screen dark bg, center content on desktop
    <div style={{
      minHeight: "100svh", background: "#0A0A0C",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      {/* ── Sticky top bar — full width ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        width: "100%",
        background: "rgba(10,10,12,0.96)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #26282E",
        height: "56px", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "20px", width: "auto", display: "block" }} />
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "10px",
          color: "#FF00C8", letterSpacing: "0.16em", textTransform: "uppercase",
          background: "rgba(255,0,200,0.12)", border: "1px solid rgba(255,0,200,0.25)",
          borderRadius: "20px", padding: "4px 12px",
        }}>Turnier Setup</span>
      </div>

      {/* ── Centered content column ── */}
      <div style={{
        width: "100%", maxWidth: "520px",
        display: "flex", flexDirection: "column",
        flex: 1, position: "relative",
      }}>

        {/* ── Hero image ── */}
        <div style={{
          position: "relative", height: "clamp(200px, 36svh, 280px)", overflow: "hidden", flexShrink: 0,
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/event-singles.jpg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center 30%",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(10,10,12,0.15) 0%, rgba(10,10,12,0.45) 45%, rgba(10,10,12,1) 100%)",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 50% 0%, rgba(255,0,200,0.1) 0%, transparent 65%)",
          }} />
          {/* Hero text */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 24px 20px" }}>
            <p style={{
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "10px",
              color: "#FF00C8", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px",
            }}>WER IST DER BESTE?</p>
            <input
              value={tournamentName}
              onChange={e => setTournamentName(e.target.value)}
              placeholder="Turniername eingeben…"
              style={{
                width: "100%", background: "transparent", border: "none", outline: "none",
                fontFamily: "var(--font-display)", fontWeight: 900,
                fontSize: "clamp(26px, 6vw, 38px)",
                color: tournamentName ? "#FFFFFF" : "rgba(255,255,255,0.18)",
                letterSpacing: "-0.02em", lineHeight: 1.05, caretColor: "#FF00C8",
                display: "block", boxSizing: "border-box",
              }}
            />
            <div style={{ display: "flex", gap: "6px", marginTop: "8px" }}>
              {["6 Standorte", "Schweiz"].map(t => (
                <span key={t} style={{
                  fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "10px",
                  color: "#A8AAB2", background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "20px", padding: "3px 10px",
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Wizard steps ── */}
        <div style={{
          flex: 1, overflowY: "auto",
          padding: "24px 24px 120px",
        }}>
          <StepDots />

          {/* ═══ STEP 1: Spielart + Format ═══ */}
          {step === 1 && (
            <div>
              <p style={headingStyle}>Spielart</p>
              <p style={subStyle}>{spielartDesc}</p>
              <SegControl<PlayerType>
                value={playerType}
                onChange={setPlayerType}
                options={[{ val: "einzel", label: "Einzel" }, { val: "doppel", label: "Doppel" }]}
              />

              <div style={{ height: "1px", background: "#1A1C22", margin: "24px 0" }} />

              <p style={headingStyle}>Format</p>
              <p style={subStyle}>{formatDesc}</p>
              <SegControl<Mode>
                value={mode}
                onChange={setMode}
                options={[{ val: "double", label: "Doppel K.O." }, { val: "single", label: "Einfach K.O." }]}
              />
            </div>
          )}

          {/* ═══ STEP 2: Slots ═══ */}
          {step === 2 && (
            <div>
              <p style={headingStyle}>Anzahl Spieler</p>
              <p style={subStyle}>{slotsDesc[playerCount] ?? "Wähle die Turniergrösse"}</p>
              <div style={{
                display: "flex", flexWrap: "wrap", gap: "8px",
              }}>
                {SLOTS.map(n => (
                  <button key={n} onClick={() => setPlayerCount(n)} style={{
                    flex: "1 1 calc(33% - 8px)", minWidth: "70px",
                    border: `1px solid ${playerCount === n ? "#FF00C8" : "#1E2028"}`,
                    borderRadius: "10px", padding: "14px 8px",
                    cursor: "pointer", transition: "all 0.15s",
                    background: playerCount === n ? "rgba(255,0,200,0.12)" : "#0D0E12",
                    fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "22px",
                    color: playerCount === n ? "#FF00C8" : "#FFFFFF",
                  }}>{n}</button>
                ))}
              </div>

              {/* Quick preview */}
              <div style={{
                marginTop: "20px", padding: "14px 16px",
                background: "#0D0E12", border: "1px solid #1A1C22", borderRadius: "10px",
              }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "12px", color: "#5A5C68", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Zusammenfassung</p>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>
                  {playerType === "einzel" ? "Einzel" : "Doppel"} · {mode === "double" ? "Doppel K.O." : "Einfach K.O."} · {playerCount} Plätze
                </p>
              </div>
            </div>
          )}

          {/* ═══ STEP 3: Teilnehmer ═══ */}
          {step === 3 && (
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px" }}>
                <p style={{ ...headingStyle, marginBottom: 0 }}>Teilnehmer</p>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "18px", color: "#FF00C8" }}>
                  {filledCount}/{playerCount}
                </span>
              </div>
              <p style={subStyle}>{playerType === "doppel" ? "Teamnamen eingeben oder generieren" : "Spielernamen eingeben oder generieren"}</p>

              {/* Quick-add */}
              <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
                <input
                  value={newPlayerName}
                  onChange={e => setNewPlayerName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addQuick()}
                  placeholder={playerType === "doppel" ? "Teamname…" : "Spieler hinzufügen…"}
                  style={{
                    flex: 1, background: "#111215", border: "1px solid #26282E",
                    borderRadius: "8px", padding: "11px 14px",
                    color: "#FFFFFF", fontSize: "15px", outline: "none",
                    fontFamily: "var(--font-display)", fontWeight: 500, caretColor: "#FF00C8",
                  }}
                />
                <button onClick={addQuick} style={{
                  background: "#FF00C8", border: "none", borderRadius: "8px",
                  padding: "11px 18px", flexShrink: 0, cursor: "pointer",
                  fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "13px",
                  color: "#0A0A0C", textTransform: "uppercase", letterSpacing: "0.06em",
                  display: "flex", alignItems: "center", gap: "6px",
                }}>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="#0A0A0C" strokeWidth="2.2" strokeLinecap="round"/>
                  </svg>
                  Add
                </button>
              </div>

              {/* Generate / Clear */}
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                <button onClick={generateNames} style={{
                  flex: 1, background: "rgba(31,209,196,0.08)", border: "1px solid rgba(31,209,196,0.25)",
                  borderRadius: "8px", padding: "11px 14px", cursor: "pointer",
                  fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "13px",
                  color: "#1FD1C4", letterSpacing: "0.08em", textTransform: "uppercase",
                }}>Generieren</button>
                <button onClick={clearAll} style={{
                  flex: 1, background: "transparent", border: "1px solid #26282E",
                  borderRadius: "8px", padding: "11px 14px", cursor: "pointer",
                  fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "13px",
                  color: "#FFFFFF", letterSpacing: "0.08em", textTransform: "uppercase",
                }}>Leeren</button>
              </div>

              {/* Player grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
                {Array.from({ length: playerCount }).map((_, i) => {
                  const filled = !!(setupPlayers[i]?.trim());
                  return (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: "7px",
                      background: filled ? "#111215" : "#0C0D0F",
                      border: `1px solid ${filled ? "#26282E" : "#141618"}`,
                      borderRadius: "7px", padding: "7px 10px", transition: "all 0.12s",
                    }}>
                      <span style={{
                        fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 800,
                        color: filled ? "#FF00C8" : "#3A3D47",
                        minWidth: "18px", textAlign: "right", flexShrink: 0,
                      }}>{i + 1}</span>
                      <input
                        value={setupPlayers[i] || ""}
                        onChange={e => updatePlayer(i, e.target.value)}
                        placeholder={playerType === "doppel" ? `Team ${i + 1}` : `Spieler ${i + 1}`}
                        style={{
                          flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none",
                          color: filled ? "#FFFFFF" : "#5A5C68", fontSize: "15px",
                          fontFamily: "var(--font-display)", fontWeight: 900,
                          textTransform: "uppercase", letterSpacing: "0.04em",
                          caretColor: "#FF00C8",
                        }}
                      />
                      {filled && (
                        <button onClick={() => updatePlayer(i, "")} style={{
                          background: "none", border: "none", cursor: "pointer", padding: 0, flexShrink: 0,
                          display: "flex", alignItems: "center",
                        }}>
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1 1l6 6M7 1L1 7" stroke="#3A3D47" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ── Sticky bottom nav ── */}
        <div style={{
          position: "sticky", bottom: 0,
          background: "linear-gradient(0deg, #0A0A0C 65%, transparent 100%)",
          padding: "10px 24px 32px",
        }}>
          {step < 3 ? (
            <div style={{ display: "flex", gap: "10px" }}>
              {step > 1 && (
                <button onClick={() => setStep((step - 1) as 1 | 2 | 3)} style={{
                  background: "transparent", border: "1px solid #26282E",
                  borderRadius: "12px", padding: "14px 20px", cursor: "pointer",
                  fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "14px",
                  color: "#7E8088", textTransform: "uppercase", letterSpacing: "0.06em",
                }}>← Zurück</button>
              )}
              <button onClick={() => setStep((step + 1) as 2 | 3)} style={{
                flex: 1, background: "#FF00C8", border: "none",
                borderRadius: "12px", padding: "15px",
                fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px",
                color: "#0A0A0C", cursor: "pointer",
                textTransform: "uppercase", letterSpacing: "0.08em",
                boxShadow: "0 0 28px rgba(255,0,200,0.35)",
              }}>
                {step === 1 ? "Anzahl wählen →" : "Teilnehmer eingeben →"}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setStep(2)} style={{
                background: "transparent", border: "1px solid #26282E",
                borderRadius: "12px", padding: "14px 20px", cursor: "pointer",
                fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "14px",
                color: "#7E8088", textTransform: "uppercase", letterSpacing: "0.06em",
              }}>← Zurück</button>
              <button
                onClick={onStart}
                disabled={!canStart}
                style={{
                  flex: 1,
                  background: canStart ? "#FF00C8" : "#111215",
                  border: `1px solid ${canStart ? "transparent" : "#1A1C22"}`,
                  borderRadius: "12px", padding: "15px",
                  fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px",
                  color: canStart ? "#0A0A0C" : "#2A2C35",
                  cursor: canStart ? "pointer" : "not-allowed",
                  textTransform: "uppercase", letterSpacing: "0.08em", transition: "all 0.15s",
                  boxShadow: canStart ? "0 0 32px rgba(255,0,200,0.4)" : "none",
                }}
              >
                {canStart
                  ? `Starten — ${filledCount} ${playerType === "doppel" ? "Teams" : "Spieler"}`
                  : "Mind. 2 Teilnehmer eingeben"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── BRACKET SCREEN ──────────────────────────────────────────────────────────

function BracketScreen({
  state, activeBracket, setActiveBracket, onWinner, onUndoWinner, onReset, tournamentId, tournamentId,
}: {
  state: TournamentState;
  activeBracket: "winners" | "losers" | "grand";
  setActiveBracket: (b: "winners" | "losers" | "grand") => void;
  onWinner: (id: string, winner: string) => void;
  onUndoWinner: (id: string) => void;
  onReset: () => void;
  tournamentId?: string | null;
}) {
  const [showQR, setShowQR] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const tournamentUrl = typeof window !== "undefined"
    ? tournamentId
      ? `${window.location.origin}/turnier?id=${tournamentId}`
      : window.location.href
    : "";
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

  const progressPct = totalMatches > byeMatches
    ? (completedMatches / (totalMatches - byeMatches)) * 100
    : 0;

  return (
    <div style={{ minHeight: "100svh", background: "#0A0A0C", display: "flex", flexDirection: "column" }}>
      {showQR && <QRModal url={tournamentUrl} onClose={() => setShowQR(false)} />}
      {showExport && <ExportModal state={state} onClose={() => setShowExport(false)} />}

      {/* ── Sticky top bar ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(10,10,12,0.96)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #26282E",
        height: "56px", padding: "0 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Left: logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-pingpong-lounge-white.svg" alt="Ping Pong Lounge" style={{ height: "20px", width: "auto", display: "block" }} />

        {/* Center: tournament name */}
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "clamp(14px, 3.5vw, 18px)",
          color: "#FFFFFF",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          maxWidth: "40vw",
        }}>{state.tournamentName}</span>

        {/* Right: action buttons */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button onClick={() => setShowQR(true)} title="QR Code" style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "8px 10px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="5" height="5" rx="1" stroke="#A8AAB2" strokeWidth="1.5" fill="none"/>
              <rect x="2.5" y="2.5" width="2" height="2" fill="#A8AAB2"/>
              <rect x="10" y="1" width="5" height="5" rx="1" stroke="#A8AAB2" strokeWidth="1.5" fill="none"/>
              <rect x="11.5" y="2.5" width="2" height="2" fill="#A8AAB2"/>
              <rect x="1" y="10" width="5" height="5" rx="1" stroke="#A8AAB2" strokeWidth="1.5" fill="none"/>
              <rect x="2.5" y="11.5" width="2" height="2" fill="#A8AAB2"/>
              <rect x="10" y="10" width="2" height="2" fill="#A8AAB2"/>
              <rect x="14" y="10" width="2" height="2" fill="#A8AAB2"/>
              <rect x="10" y="14" width="2" height="2" fill="#A8AAB2"/>
              <rect x="14" y="14" width="2" height="2" fill="#A8AAB2"/>
              <rect x="10" y="7" width="2" height="2" fill="#A8AAB2"/>
              <rect x="7" y="1" width="2" height="2" fill="#A8AAB2"/>
              <rect x="7" y="4" width="2" height="2" fill="#A8AAB2"/>
              <rect x="7" y="7" width="2" height="2" fill="#A8AAB2"/>
              <rect x="7" y="10" width="2" height="2" fill="#A8AAB2"/>
              <rect x="7" y="13" width="2" height="2" fill="#A8AAB2"/>
            </svg>
          </button>
          <button onClick={() => setShowExport(true)} title="Exportieren" style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "8px 10px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2v8M5 7l3 3 3-3" stroke="#A8AAB2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2" stroke="#A8AAB2" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button onClick={onReset} style={{
            background: "#15161A", border: "1px solid #26282E", borderRadius: "8px",
            padding: "8px 12px", cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "11px",
            color: "#A8AAB2", textTransform: "uppercase", letterSpacing: "0.08em",
          }}>Neu</button>
        </div>
      </div>

      {/* ── Tournament info band ── */}
      <div style={{
        background: "linear-gradient(90deg, rgba(255,0,200,0.08) 0%, transparent 60%)",
        borderBottom: "1px solid #1A1C22",
        padding: "10px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Left: mode badge + champion */}
        <div>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "10px",
            color: "#FF00C8", letterSpacing: "0.12em", textTransform: "uppercase",
            background: "rgba(255,0,200,0.12)", border: "1px solid rgba(255,0,200,0.25)",
            borderRadius: "20px", padding: "3px 10px",
            display: "inline-block",
          }}>
            {state.mode === "double" ? "Doppel K.O." : "Einfach K.O."}
          </span>
          {state.champion && (
            <p style={{
              fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "12px",
              color: "#FF00C8", marginTop: "5px",
            }}>🏆 {state.champion}</p>
          )}
        </div>

        {/* Right: progress */}
        <div style={{ textAlign: "right" }}>
          <p style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "11px",
            color: "#7E8088", marginBottom: "5px",
          }}>{completedMatches} / {totalMatches - byeMatches} Partien</p>
          <div style={{
            width: "120px", height: "3px",
            background: "#26282E", borderRadius: "2px", overflow: "hidden",
          }}>
            <div style={{
              height: "100%", background: "#FF00C8", borderRadius: "2px",
              width: `${progressPct}%`, transition: "width 0.3s ease",
            }} />
          </div>
        </div>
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
      <div style={{ flex: 1, overflowX: "hidden", overflowY: "auto", padding: "28px 16px 24px" }}>
        {(activeBracket === "winners" || !isDouble) && (
          <BracketRounds
            rounds={wRounds}
            matches={wMatches}
            title={isDouble ? "Winners Bracket" : undefined}
            onWinner={onWinner}
            onUndoWinner={onUndoWinner}
            players={state.players}
          />
        )}
        {activeBracket === "losers" && isDouble && lMatches.length > 0 && (
          <BracketRounds
            rounds={lRounds}
            matches={lMatches}
            title="Losers Bracket"
            onWinner={onWinner}
            onUndoWinner={onUndoWinner}
            accentColor="#1FD1C4"
            players={state.players}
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

// ─── WTT-STYLE BRACKET CONSTANTS ────────────────────────────────────────────
const CW = 192;   // card width
const CH = 86;    // card height (2 rows × 43px)
const VG = 20;    // vertical gap between cards in same round
const HG = 60;    // horizontal gap (connector space)
const COL_STEP = CW + HG;
const HEADER_H = 32; // space above cards for round header

const ROUND_NAMES: Record<number, string> = {
  0: "Final", 1: "Halbfinale", 2: "Viertelfinale", 3: "Achtelfinale",
};
function roundLabel(round: number, maxRound: number): string {
  const dist = maxRound - round;
  return ROUND_NAMES[dist] ?? `Runde ${round}`;
}

// Slot math — all based on round-1 slot height for perfect alignment
function slotH(numR1: number): number { return CH + VG; }
function totalBracketH(numR1: number): number { return numR1 * slotH(numR1); }
function cY(numR1: number, numInRound: number, pos: number): number {
  const sh = slotH(numR1);
  const groupH = (numR1 / numInRound) * sh;
  return pos * groupH + groupH / 2;
}
function cTop(numR1: number, numInRound: number, pos: number): number {
  return cY(numR1, numInRound, pos) - CH / 2;
}

// ─── WTT MATCH CARD ──────────────────────────────────────────────────────────

function MatchCard({
  match, onWinner, onUndoWinner, accentColor = "#FF00C8",
  isGrand = false, seedMap = {},
}: {
  match: Match;
  onWinner: (id: string, w: string) => void;
  onUndoWinner: (id: string) => void;
  accentColor?: string;
  isGrand?: boolean;
  seedMap?: Record<string, number>;
}) {
  const isEmpty = !match.p1 && !match.p2;
  const ROW_H = isGrand ? 52 : 43;
  const cardH = ROW_H * 2;

  return (
    <div style={{
      width: isGrand ? "100%" : `${CW}px`,
      background: "#111217",
      border: `1px solid ${match.winner ? accentColor + "44" : "#23252C"}`,
      borderRadius: "7px",
      overflow: "hidden",
      opacity: isEmpty ? 0.3 : 1,
      boxShadow: match.winner ? `0 0 0 1px ${accentColor}22` : "none",
    }}>
      {([match.p1, match.p2] as (string | null)[]).map((player, idx) => {
        const isWinner = !!(match.winner && match.winner === player);
        const isLoser  = !!(match.winner && match.winner !== player && player !== null);
        const other    = idx === 0 ? match.p2 : match.p1;
        const canClick = !match.winner && !!player && player !== "BYE" && !!other && other !== "BYE";
        const seed     = player && seedMap[player] ? seedMap[player] : null;
        const isBye    = player === "BYE";

        return (
          <div
            key={idx}
            onClick={() => canClick && onWinner(match.id, player!)}
            style={{
              height: `${ROW_H}px`,
              display: "flex", alignItems: "center",
              borderBottom: idx === 0 ? `1px solid #1E2028` : "none",
              background: isWinner ? `${accentColor}14` : "transparent",
              cursor: canClick ? "pointer" : "default",
              position: "relative",
              overflow: "hidden",
              transition: "background 0.12s",
            }}
          >
            {/* Winner accent bar */}
            {isWinner && (
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "3px", background: accentColor }} />
            )}

            {/* Seed pill */}
            <div style={{
              width: "34px", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {seed ? (
                <span style={{
                  fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700,
                  color: isWinner ? accentColor : "#3A3D47",
                  background: isWinner ? `${accentColor}18` : "#1A1C22",
                  borderRadius: "4px", padding: "1px 5px",
                  lineHeight: 1.6,
                }}>{seed}</span>
              ) : (
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#2A2C35", display: "block" }} />
              )}
            </div>

            {/* Player name */}
            <span style={{
              flex: 1, minWidth: 0,
              fontFamily: "var(--font-display)",
              fontWeight: isWinner ? 900 : 700,
              fontSize: isGrand ? "18px" : "15px",
              color: isBye ? "#2A2C35" : isWinner ? "#FFFFFF" : isLoser ? "#2E3039" : player ? "#C2C4CE" : "#2A2C35",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              textDecoration: isLoser ? "line-through" : "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase" as const,
              paddingRight: "6px",
            }}>
              {isBye ? "—" : player ?? "TBD"}
            </span>

            {/* Right action area */}
            <div style={{ width: "36px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {isWinner && (
                <svg viewBox="0 0 14 14" width="14" height="14">
                  <circle cx="7" cy="7" r="7" fill={accentColor} />
                  <path d="M4 7l2 2 4-4" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              )}
              {canClick && (
                <div style={{
                  width: "28px", height: "20px", borderRadius: "4px",
                  background: `${accentColor}22`, border: `1px solid ${accentColor}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: "9px", color: accentColor, fontFamily: "var(--font-display)", fontWeight: 700 }}>WIN</span>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Undo bar */}
      {match.winner && match.winner !== "BYE" && (
        <div style={{
          height: "20px", borderTop: `1px solid #1A1C22`,
          display: "flex", alignItems: "center", justifyContent: "flex-end",
          paddingRight: "10px", background: "#0D0E12",
        }}>
          <button onClick={() => onUndoWinner(match.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "10px", color: "#3A3D47", fontFamily: "var(--font-display)", fontWeight: 600,
            display: "flex", alignItems: "center", gap: "3px",
          }}>
            <span style={{ fontSize: "11px" }}>↩</span> Rückgängig
          </button>
        </div>
      )}
    </div>
  );
}

// ─── WTT BRACKET TREE ────────────────────────────────────────────────────────

function BracketRounds({
  rounds, matches, title, onWinner, onUndoWinner, accentColor = "#FF00C8", players = [],
}: {
  rounds: number[];
  matches: Match[];
  title?: string;
  onWinner: (id: string, w: string) => void;
  onUndoWinner: (id: string) => void;
  accentColor?: string;
  players?: string[];
}) {
  if (rounds.length === 0) return null;
  const maxRound = Math.max(...rounds);
  const numR1 = matches.filter(m => m.round === rounds[0]).length;
  const tH = totalBracketH(numR1);
  const tW = rounds.length * COL_STEP - HG;

  // Seed map: player → seed number (1-based position in original players list)
  const seedMap: Record<string, number> = {};
  players.forEach((p, i) => { seedMap[p] = i + 1; });

  return (
    <div>
      {title && (
        <p style={{
          fontSize: "11px", fontFamily: "var(--font-display)", fontWeight: 700,
          color: accentColor, letterSpacing: "0.14em", textTransform: "uppercase",
          marginBottom: "16px",
        }}>{title}</p>
      )}

      <div style={{ overflowX: "auto", paddingBottom: "20px", paddingTop: `${HEADER_H}px`, cursor: "grab" }}>
        <div style={{ position: "relative", height: tH, width: tW, minWidth: tW }}>

          {/* ── SVG: connector lines (WTT bracket style) ── */}
          <svg
            style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}
            width={tW} height={tH}
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {rounds.slice(0, -1).map((round, rIdx) => {
              const nextRound = rounds[rIdx + 1];
              const numCur  = matches.filter(m => m.round === round).length;
              const numNext = matches.filter(m => m.round === nextRound).length;
              const colX    = rIdx * COL_STEP;
              const xOut    = colX + CW;         // right edge of card
              const xMid   = xOut + HG * 0.42;  // vertical bracket line x
              const xIn    = colX + COL_STEP;    // left edge of next card

              // Draw per-output-match (pair bracket shape)
              return Array.from({ length: numNext }).map((_, outIdx) => {
                const inTop = outIdx * 2;
                const inBot = outIdx * 2 + 1;

                const cyTop = cY(numR1, numCur, inTop);
                const cyBot = cY(numR1, numCur, inBot);
                const cyOut = cY(numR1, numNext, outIdx);

                // Check if winners exist on each feed
                const mTop = matches.find(m => m.round === round && m.position === inTop);
                const mBot = matches.find(m => m.round === round && m.position === inBot);
                const topWon = !!(mTop?.winner && mTop.winner !== "BYE");
                const botWon = !!(mBot?.winner && mBot.winner !== "BYE");

                const baseColor = "#222430";
                const activeColor = accentColor + "88";

                return (
                  <g key={`conn-${round}-${outIdx}`}>
                    {/* Top feed horizontal */}
                    <line x1={xOut} y1={cyTop} x2={xMid} y2={cyTop}
                      stroke={topWon ? activeColor : baseColor} strokeWidth={topWon ? 2 : 1.5} />
                    {/* Bottom feed horizontal */}
                    <line x1={xOut} y1={cyBot} x2={xMid} y2={cyBot}
                      stroke={botWon ? activeColor : baseColor} strokeWidth={botWon ? 2 : 1.5} />
                    {/* Vertical bracket bar */}
                    <line x1={xMid} y1={cyTop} x2={xMid} y2={cyBot}
                      stroke={baseColor} strokeWidth={1.5} />
                    {/* Output horizontal to next card */}
                    <line x1={xMid} y1={cyOut} x2={xIn} y2={cyOut}
                      stroke={(topWon || botWon) ? activeColor : baseColor}
                      strokeWidth={(topWon || botWon) ? 2 : 1.5} />

                    {/* Bracket join dot */}
                    <circle cx={xMid} cy={cyOut} r="3"
                      fill={(topWon || botWon) ? accentColor : "#222430"}
                      stroke={(topWon || botWon) ? accentColor : "#2A2C35"}
                      strokeWidth="1" />
                  </g>
                );
              });
            })}
          </svg>

          {/* ── Round headers (above bracket) ── */}
          {rounds.map((round, rIdx) => {
            const numInRound = matches.filter(m => m.round === round).length;
            const doneInRound = matches.filter(m => m.round === round && m.winner && m.winner !== "BYE").length;
            const allDone = doneInRound === numInRound;
            return (
              <div key={`hdr-${round}`} style={{
                position: "absolute",
                left: rIdx * COL_STEP,
                top: -HEADER_H,
                width: CW,
                textAlign: "center",
              }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  background: allDone ? `${accentColor}18` : "#15161A",
                  border: `1px solid ${allDone ? accentColor + "44" : "#1E2028"}`,
                  borderRadius: "20px",
                  padding: "3px 12px",
                }}>
                  <span style={{
                    fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700,
                    color: allDone ? accentColor : "#5A5C68",
                    letterSpacing: "0.12em", textTransform: "uppercase",
                  }}>
                    {roundLabel(round, maxRound)}
                  </span>
                  {allDone && <span style={{ fontSize: "10px", color: accentColor }}>✓</span>}
                </div>
              </div>
            );
          })}

          {/* ── Match cards ── */}
          {rounds.map((round, rIdx) => {
            const numInRound = matches.filter(m => m.round === round).length;
            return matches
              .filter(m => m.round === round)
              .sort((a, b) => a.position - b.position)
              .map(m => (
                <div key={m.id} style={{
                  position: "absolute",
                  left: rIdx * COL_STEP,
                  top: cTop(numR1, numInRound, m.position),
                  width: CW,
                }}>
                  <MatchCard
                    match={m}
                    onWinner={onWinner}
                    onUndoWinner={onUndoWinner}
                    accentColor={accentColor}
                    seedMap={seedMap}
                  />
                </div>
              ));
          })}
        </div>
      </div>
    </div>
  );
}

// ─── QR CODE MODAL ───────────────────────────────────────────────────────────

function QRModal({ url, onClose }: { url: string; onClose: () => void }) {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}&color=FF00C8&bgcolor=0A0A0C&margin=12`;
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
    >
      <div onClick={e => e.stopPropagation()} style={{ background: "#0D0D10", border: "1px solid #26282E", borderRadius: "16px", padding: "28px 24px", maxWidth: "300px", width: "100%", textAlign: "center" }}>
        <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "6px" }}>Turnier Link</p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qrUrl} alt="QR Code" style={{ width: "220px", height: "220px", borderRadius: "12px", display: "block", margin: "0 auto 20px" }} />
        <button onClick={onClose} style={{ background: "#FF00C8", border: "none", borderRadius: "8px", padding: "10px 24px", cursor: "pointer", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px", color: "#0A0A0C", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Schliessen
        </button>
      </div>
    </div>
  );
}

// ─── EXPORT MODAL ─────────────────────────────────────────────────────────────

function ExportModal({ state, onClose }: { state: TournamentState; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function formatResults(): string {
    const lines: string[] = [];
    lines.push(`🏓 ${state.tournamentName}`);
    lines.push(`Format: ${state.mode === "double" ? "Doppel K.O." : "Einfaches K.O."} | ${state.playerType === "doppel" ? "Teams" : "Einzel"}`);
    lines.push(`Teilnehmer: ${state.players.join(", ")}`);
    lines.push("");

    if (state.champion) {
      lines.push(`🏆 CHAMPION: ${state.champion}`);
      lines.push("");
    }

    const completedMatches = state.matches.filter(m => m.winner && m.winner !== "BYE" && m.p1 !== "BYE" && m.p2 !== "BYE");
    const byBracket: Record<string, typeof completedMatches> = {};
    for (const m of completedMatches) {
      if (!byBracket[m.bracket]) byBracket[m.bracket] = [];
      byBracket[m.bracket].push(m);
    }

    for (const [bracket, ms] of Object.entries(byBracket)) {
      const label = bracket === "winners" ? "Winners Bracket" : bracket === "losers" ? "Losers Bracket" : "Grand Final";
      lines.push(`--- ${label} ---`);
      for (const m of ms.sort((a, b) => a.round - b.round || a.position - b.position)) {
        lines.push(`${m.p1} vs ${m.p2}  →  ${m.winner} ✓`);
      }
      lines.push("");
    }

    return lines.join("\n");
  }

  function sendMail() {
    if (!email.trim()) return;
    const body = formatResults();
    const subject = encodeURIComponent(`Turnierresultate: ${state.tournamentName}`);
    const bodyEncoded = encodeURIComponent(body);
    const mailto = `mailto:${email.trim()}?subject=${subject}&body=${bodyEncoded}`;
    window.location.href = mailto;
    setSent(true);
  }

  const results = formatResults();

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0D0D10", border: "1px solid #26282E", borderTopLeftRadius: "20px", borderTopRightRadius: "20px", padding: "24px", width: "100%", maxWidth: "480px", maxHeight: "85vh", overflowY: "auto" }}>
        <p style={{ fontSize: "10px", fontFamily: "var(--font-display)", fontWeight: 700, color: "#FF00C8", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "4px" }}>Resultate exportieren</p>
        <p style={{ fontSize: "18px", fontFamily: "var(--font-display)", fontWeight: 900, color: "#F5F1E8", marginBottom: "20px" }}>{state.tournamentName}</p>

        {/* Results preview */}
        <div style={{ background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "14px", marginBottom: "20px", overflowX: "auto" }}>
          <pre style={{ fontSize: "12px", color: "#A8AAB2", fontFamily: "monospace", whiteSpace: "pre-wrap", margin: 0 }}>{results}</pre>
        </div>

        {/* Email input */}
        {!sent ? (
          <>
            <p style={{ fontSize: "11px", color: "#7E8088", fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>Per E-Mail senden</p>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMail()}
                placeholder="E-Mail Adresse"
                type="email"
                style={{ flex: 1, background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "11px 14px", color: "#F5F1E8", fontSize: "14px", outline: "none", fontFamily: "var(--font-display)" }}
              />
              <button onClick={sendMail} style={{ background: "#FF00C8", border: "none", borderRadius: "8px", padding: "11px 18px", cursor: "pointer", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px", color: "#0A0A0C", whiteSpace: "nowrap" }}>
                Senden
              </button>
            </div>
            <p style={{ fontSize: "11px", color: "#3A3C42", fontFamily: "var(--font-display)" }}>Öffnet deine Mail-App mit den Resultaten vorausgefüllt.</p>
          </>
        ) : (
          <div style={{ background: "rgba(31,209,196,0.06)", border: "1px solid rgba(31,209,196,0.25)", borderRadius: "8px", padding: "14px", marginBottom: "12px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1FD1C4", fontSize: "14px" }}>✓ Mail-App geöffnet</p>
            <p style={{ fontSize: "12px", color: "#7E8088", marginTop: "4px" }}>Bitte E-Mail in deiner Mail-App abschicken.</p>
          </div>
        )}

        <button onClick={onClose} style={{ width: "100%", background: "#15161A", border: "1px solid #26282E", borderRadius: "8px", padding: "12px", cursor: "pointer", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "13px", color: "#7E8088", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: "8px" }}>
          Schliessen
        </button>
      </div>
    </div>
  );
}
