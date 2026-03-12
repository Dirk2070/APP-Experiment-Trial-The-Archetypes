import { useState, useEffect, useRef, useCallback } from "react";

// ── SVG Shadow Figures ──────────────────────────────────────────────────────

function ShadowCritic({ hp, maxHp, shaking, color = "#8B2FC9" }) {
  const pct = hp / maxHp;
  const opacity = 0.4 + pct * 0.6;
  return (
    <svg viewBox="0 0 120 160" width="120" height="160"
      style={{ filter: `drop-shadow(0 0 ${12 + pct * 20}px ${color})`, animation: shaking ? "shake 0.4s ease" : "breathe 3s ease-in-out infinite", overflow: "visible" }}>
      {/* Cloak / body */}
      <ellipse cx="60" cy="130" rx="38" ry="18" fill={color} opacity={opacity * 0.4} />
      <path d="M30 80 Q20 130 22 148 Q60 158 98 148 Q100 130 90 80 Q75 100 60 98 Q45 100 30 80Z"
        fill={color} opacity={opacity * 0.85} />
      {/* Robe folds */}
      <path d="M40 95 Q38 130 35 148" stroke={color} strokeWidth="1.5" fill="none" opacity={0.3} />
      <path d="M80 95 Q82 130 85 148" stroke={color} strokeWidth="1.5" fill="none" opacity={0.3} />
      {/* Torso */}
      <path d="M42 60 Q40 80 30 80 Q45 100 60 98 Q75 100 90 80 Q80 80 78 60Z"
        fill={color} opacity={opacity * 0.9} />
      {/* Arms */}
      <path d="M42 65 Q25 72 18 85 Q22 88 28 85 Q35 75 44 72" fill={color} opacity={opacity * 0.8} />
      <path d="M78 65 Q95 72 102 85 Q98 88 92 85 Q85 75 76 72" fill={color} opacity={opacity * 0.8} />
      {/* Hands – pointing/accusing */}
      <ellipse cx="16" cy="86" rx="6" ry="4" fill={color} opacity={opacity} />
      <line x1="10" y1="84" x2="4" y2="80" stroke={color} strokeWidth="2" opacity={opacity} />
      <ellipse cx="104" cy="86" rx="6" ry="4" fill={color} opacity={opacity} />
      {/* Head / hood */}
      <ellipse cx="60" cy="42" rx="20" ry="22" fill={color} opacity={opacity * 0.95} />
      {/* Face – just eyes */}
      <ellipse cx="52" cy="40" rx="4" ry="5" fill="black" opacity={0.8} />
      <ellipse cx="68" cy="40" rx="4" ry="5" fill="black" opacity={0.8} />
      <ellipse cx="53" cy="39" rx="2" ry="2.5" fill="white" opacity={pct > 0.3 ? 0.9 : 0.3} />
      <ellipse cx="69" cy="39" rx="2" ry="2.5" fill="white" opacity={pct > 0.3 ? 0.9 : 0.3} />
      {/* Cracks when low hp */}
      {pct < 0.4 && <>
        <path d="M50 30 L55 50 L48 65" stroke="white" strokeWidth="0.8" fill="none" opacity={0.4} />
        <path d="M70 35 L65 55" stroke="white" strokeWidth="0.8" fill="none" opacity={0.3} />
      </>}
      {/* Shadow particles */}
      {[...Array(4)].map((_, i) => (
        <circle key={i} cx={30 + i * 20} cy={20 + i * 8}
          r={2 + i * 0.5} fill={color} opacity={0.2 + i * 0.05}
          style={{ animation: `orbFloat ${3 + i}s ease-in-out infinite`, animationDelay: i * 0.7 + "s" }} />
      ))}
    </svg>
  );
}

function ShadowRage({ hp, maxHp, shaking, color = "#C92F2F" }) {
  const pct = hp / maxHp;
  const opacity = 0.4 + pct * 0.6;
  return (
    <svg viewBox="0 0 140 170" width="130" height="170"
      style={{ filter: `drop-shadow(0 0 ${14 + pct * 24}px ${color})`, animation: shaking ? "shake 0.4s ease" : "breathe 2.5s ease-in-out infinite", overflow: "visible" }}>
      {/* Ground shadow */}
      <ellipse cx="70" cy="158" rx="45" ry="10" fill={color} opacity={0.2} />
      {/* Body – hunched, muscular */}
      <path d="M35 70 Q20 100 18 140 Q70 155 122 140 Q120 100 105 70 Q90 90 70 88 Q50 90 35 70Z"
        fill={color} opacity={opacity * 0.85} />
      {/* Shoulders – broad */}
      <ellipse cx="30" cy="68" rx="18" ry="12" fill={color} opacity={opacity} />
      <ellipse cx="110" cy="68" rx="18" ry="12" fill={color} opacity={opacity} />
      {/* Arms – raised/aggressive */}
      <path d="M20 62 Q5 45 8 30 Q15 28 18 35 Q16 48 28 58" fill={color} opacity={opacity * 0.9} />
      <path d="M120 62 Q135 45 132 30 Q125 28 122 35 Q124 48 112 58" fill={color} opacity={opacity * 0.9} />
      {/* Fists */}
      <ellipse cx="8" cy="28" rx="7" ry="6" fill={color} opacity={opacity} />
      <ellipse cx="132" cy="28" rx="7" ry="6" fill={color} opacity={opacity} />
      {/* Neck */}
      <rect x="56" y="40" width="28" height="18" rx="4" fill={color} opacity={opacity * 0.9} />
      {/* Head */}
      <ellipse cx="70" cy="30" rx="22" ry="24" fill={color} opacity={opacity} />
      {/* Angry face */}
      <path d="M56 24 L62 28" stroke="black" strokeWidth="2.5" opacity={0.7} />
      <path d="M84 24 L78 28" stroke="black" strokeWidth="2.5" opacity={0.7} />
      <ellipse cx="62" cy="32" rx="4" ry="4.5" fill="black" opacity={0.8} />
      <ellipse cx="78" cy="32" rx="4" ry="4.5" fill="black" opacity={0.8} />
      <ellipse cx="63" cy="31" rx="1.5" ry="2" fill="#FF6666" opacity={pct > 0.4 ? 1 : 0.2} />
      <ellipse cx="79" cy="31" rx="1.5" ry="2" fill="#FF6666" opacity={pct > 0.4 ? 1 : 0.2} />
      {/* Mouth – snarl */}
      <path d="M60 42 Q70 38 80 42" stroke="black" strokeWidth="1.5" fill="none" opacity={0.6} />
      {/* Flames when angry */}
      {pct > 0.3 && [0,1,2,3].map(i => (
        <path key={i} d={`M${45+i*15} 65 Q${43+i*15} 50 ${47+i*15} 40 Q${50+i*15} 52 ${53+i*15} 48 Q${51+i*15} 58 ${55+i*15} 65`}
          fill={color} opacity={0.3 - i*0.05}
          style={{ animation: `orbFloat ${1.5+i*0.3}s ease-in-out infinite`, animationDelay: i*0.2+"s" }} />
      ))}
      {pct < 0.4 && <>
        <path d="M58 10 L65 30" stroke="white" strokeWidth="1" fill="none" opacity={0.35} />
        <path d="M80 15 L74 35" stroke="white" strokeWidth="1" fill="none" opacity={0.3} />
      </>}
    </svg>
  );
}

function PlayerFigure({ hp, shaking }) {
  const pct = hp / 80;
  const color = pct > 0.6 ? "#4A9EFF" : pct > 0.3 ? "#F39C12" : "#E74C3C";
  return (
    <svg viewBox="0 0 80 120" width="70" height="110"
      style={{ filter: `drop-shadow(0 0 8px ${color}88)`, animation: shaking ? "shake 0.4s ease" : "idleFloat 4s ease-in-out infinite", overflow: "visible" }}>
      {/* Ground */}
      <ellipse cx="40" cy="112" rx="22" ry="6" fill={color} opacity={0.15} />
      {/* Body */}
      <path d="M24 55 Q20 90 22 108 Q40 115 58 108 Q60 90 56 55 Q48 68 40 66 Q32 68 24 55Z"
        fill={color} opacity={0.7} />
      {/* Arms */}
      <path d="M24 60 Q12 70 10 82 Q14 85 18 82 Q20 72 26 65" fill={color} opacity={0.65} />
      <path d="M56 60 Q68 70 70 82 Q66 85 62 82 Q60 72 54 65" fill={color} opacity={0.65} />
      {/* Torso detail */}
      <path d="M30 58 Q28 80 26 100" stroke={color} strokeWidth="1" fill="none" opacity={0.2} />
      <path d="M50 58 Q52 80 54 100" stroke={color} strokeWidth="1" fill="none" opacity={0.2} />
      {/* Neck */}
      <rect x="34" y="38" width="12" height="12" rx="3" fill={color} opacity={0.8} />
      {/* Head */}
      <ellipse cx="40" cy="26" rx="14" ry="16" fill={color} opacity={0.85} />
      {/* Face */}
      <ellipse cx="35" cy="24" rx="3" ry="3.5" fill="white" opacity={0.9} />
      <ellipse cx="45" cy="24" rx="3" ry="3.5" fill="white" opacity={0.9} />
      <ellipse cx="35.5" cy="24" rx="1.5" ry="2" fill="#0a0810" opacity={1} />
      <ellipse cx="45.5" cy="24" rx="1.5" ry="2" fill="#0a0810" opacity={1} />
      {/* Aura */}
      <ellipse cx="40" cy="60" rx="30" ry="50" fill={color} opacity={0.05}
        style={{ animation: "pulse 3s ease-in-out infinite" }} />
      {/* Damage cracks */}
      {pct < 0.5 && <path d="M36 12 L38 28" stroke="white" strokeWidth="0.8" fill="none" opacity={0.4} />}
    </svg>
  );
}

// ── Data ────────────────────────────────────────────────────────────────────

const ARCHETYPES = [
  {
    id: "critic", name: "Der Innere Kritiker", subtitle: "Introjektion · Selbstsabotage",
    color: "#8B2FC9", maxHp: 100,
    dialogue: ["Du schaffst das nie.", "Wer soll dir das abnehmen?", "Andere sehen durch dich.", "Gib auf."],
    integrated: "Scharfsinniger Beobachter", revelation: "Er trägt die Stimme deines Vaters.",
    Figure: ShadowCritic,
  },
  {
    id: "rage", name: "Der Verborgene Zorn", subtitle: "Verdrängung · Projektionsfeld",
    color: "#C92F2F", maxHp: 130,
    dialogue: ["Wie lange noch?", "Ich bin das, was du versteckt hältst.", "Deine Höflichkeit ist eine Lüge.", "Ich kenne dich."],
    integrated: "Lebendige Kraft", revelation: "Er entstand, als du lerntest, unsichtbar zu sein.",
    Figure: ShadowRage,
  },
];

const ACTIONS = [
  { id: "bewusstwerdung", label: "Bewusstwerdung", icon: "🔍", cost: 15, damage: [12, 22], risk: 0.1, color: "#4A9EFF" },
  { id: "spiegelung", label: "Spiegelung", icon: "🪞", cost: 25, damage: [20, 35], risk: 0.2, color: "#9B59B6" },
  { id: "integration", label: "Integration", icon: "🤝", cost: 40, damage: [0, 0], special: "integrate", risk: 0.3, color: "#27AE60" },
  { id: "dialog", label: "Dialog", icon: "💬", cost: 0, damage: [25, 55], risk: 0.45, revelation: true, color: "#E67E22" },
];

// ── Visual Effects ───────────────────────────────────────────────────────────

function HitFlash({ active, color }) {
  if (!active) return null;
  return <div style={{ position: "absolute", inset: 0, background: color + "44", borderRadius: 16, pointerEvents: "none", zIndex: 10, animation: "hitFlash 0.3s ease forwards" }} />;
}

function FloatingNumbers({ items }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}>
      {items.map(f => (
        <div key={f.id} style={{
          position: "absolute", left: f.x + "%", top: f.y + "%",
          color: f.color, fontFamily: "'Cinzel', serif",
          fontSize: f.big ? "2rem" : "1.4rem", fontWeight: 900,
          textShadow: `0 0 15px ${f.color}`,
          animation: "floatDmg 1.6s ease-out forwards",
          whiteSpace: "nowrap",
        }}>{f.text}</div>
      ))}
    </div>
  );
}

function HpBar({ val, max, color, label }) {
  const pct = Math.max(0, val / max * 100);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: "0.65rem", color: "#777", letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</span>
        <span style={{ fontSize: "0.7rem", color: "#aaa" }}>{val}/{max}</span>
      </div>
      <div style={{ height: 7, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: pct + "%", background: `linear-gradient(90deg, ${color}cc, ${color})`, borderRadius: 4, transition: "width 0.5s ease", boxShadow: `0 0 10px ${color}66` }} />
      </div>
    </div>
  );
}

// ── Main Game ────────────────────────────────────────────────────────────────

export default function ArchetypesGame() {
  const [phase, setPhase] = useState("intro");
  const [archIdx, setArchIdx] = useState(0);
  const [archHp, setArchHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(80);
  const [playerEp, setPlayerEp] = useState(80);
  const [log, setLog] = useState([]);
  const [floats, setFloats] = useState([]);
  const [dlgIdx, setDlgIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [integrated, setIntegrated] = useState([]);
  const [busy, setBusy] = useState(false);
  const [enemyHit, setEnemyHit] = useState(false);
  const [playerHit, setPlayerHit] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [depth, setDepth] = useState(1);
  const logRef = useRef(null);
  const arch = ARCHETYPES[archIdx];

  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [log]);

  const addFloat = (text, color, big = false, side = "enemy") => {
    const id = Math.random();
    const x = side === "enemy" ? 30 + Math.random() * 30 : 5 + Math.random() * 20;
    const y = 15 + Math.random() * 35;
    setFloats(p => [...p, { id, text, color, big, x, y }]);
    setTimeout(() => setFloats(p => p.filter(f => f.id !== id)), 1700);
  };

  const addLog = (msg, type = "n") => setLog(p => [...p, { msg, type, id: Math.random() }]);

  const triggerEnemyHit = () => {
    setEnemyHit(true); setEnemyShake(true);
    setTimeout(() => { setEnemyHit(false); setEnemyShake(false); }, 400);
  };
  const triggerPlayerHit = () => {
    setPlayerHit(true); setPlayerShake(true);
    setTimeout(() => { setPlayerHit(false); setPlayerShake(false); }, 400);
  };

  const enemyAttack = useCallback((curHp, curDlg) => {
    const dmg = 7 + Math.floor(Math.random() * 14);
    const newHp = Math.max(0, curHp - dmg);
    setPlayerHp(newHp);
    triggerPlayerHit();
    addFloat(`-${dmg}`, "#FF4444", false, "player");
    const line = arch.dialogue[curDlg % arch.dialogue.length];
    setDlgIdx(curDlg + 1);
    addLog(`🌑 "${line}" [–${dmg}]`, "e");
    if (newHp <= 0) setTimeout(() => setPhase("defeat"), 700);
    return newHp;
  }, [arch]);

  const doAction = (action) => {
    if (busy || phase !== "battle") return;
    if (action.cost > playerEp) { addLog("⚠️ Nicht genug Energie.", "w"); return; }
    setBusy(true);
    setPlayerEp(p => Math.max(0, p - action.cost));
    const crit = Math.random() < 0.15;
    const fail = Math.random() < action.risk;

    if (action.special === "integrate") {
      addLog(`🤝 Du öffnest dich dem Schatten...`, "a");
      setTimeout(() => {
        if (fail) {
          const dmg = 18 + Math.floor(Math.random() * 22);
          const newHp = Math.max(0, playerHp - dmg);
          setPlayerHp(newHp); triggerPlayerHit();
          addFloat(`-${dmg}`, "#FF4444", true, "player");
          addLog(`💀 Abgewehrt! –${dmg} HP`, "d");
          setTimeout(() => { enemyAttack(newHp, dlgIdx); setBusy(false); }, 800);
        } else {
          triggerEnemyHit();
          addFloat("INTEGRIERT", "#27AE60", true);
          addLog(`✨ ${arch.name} → "${arch.integrated}"`, "s");
          setIntegrated(p => [...p, arch]);
          setTimeout(() => {
            const ni = archIdx + 1;
            if (ni >= ARCHETYPES.length) { setPhase("victory"); }
            else {
              setArchIdx(ni); setArchHp(ARCHETYPES[ni].maxHp);
              setDepth(p => p + 1); setPlayerEp(p => Math.min(80, p + 25));
              setRevealed(false); setDlgIdx(0);
              addLog(`🌀 Ebene ${depth + 1}. Neuer Schatten.`, "sys");
              setPhase("battle");
            }
            setBusy(false);
          }, 1200);
        }
      }, 700);
      return;
    }

    if (fail && !action.revelation) {
      addLog(`${action.icon} ${action.label} — ausgewichen.`, "a");
      setTimeout(() => { enemyAttack(playerHp, dlgIdx); setBusy(false); }, 600);
      return;
    }

    let dmg = action.damage[0] + Math.floor(Math.random() * Math.max(1, action.damage[1] - action.damage[0]));
    if (crit) dmg = Math.floor(dmg * 1.75);

    if (action.revelation && !revealed) {
      setRevealed(true);
      addLog(`💬 "Woher kommst du? Wessen Stimme bist du?"`, "a");
      setTimeout(() => {
        triggerEnemyHit();
        addLog(`🔓 ${arch.revelation}`, "rev");
        addFloat(`-${dmg}`, action.color, crit);
        const newHp = Math.max(0, archHp - dmg);
        setArchHp(newHp);
        setTimeout(() => {
          if (newHp <= 0) { setPhase("victory"); setBusy(false); }
          else { enemyAttack(playerHp, dlgIdx); setBusy(false); }
        }, 900);
      }, 800);
      return;
    }

    addLog(`${action.icon} ${action.label}${crit ? " [KRITISCH]" : ""} — ${dmg} Schaden`, "a");
    triggerEnemyHit();
    const newHp = Math.max(0, archHp - dmg);
    setArchHp(newHp);
    addFloat(`-${dmg}${crit ? "!" : ""}`, action.color, crit);
    setTimeout(() => {
      if (newHp <= 0) { addLog(`⚡ ${arch.name} geschwächt. Jetzt integrieren.`, "s"); setBusy(false); }
      else { enemyAttack(playerHp, dlgIdx); setBusy(false); }
    }, 700);
  };

  const start = () => {
    setPhase("battle"); setArchHp(ARCHETYPES[0].maxHp);
    setLog([{ msg: "🌀 Du steigst hinab. Das Labyrinth wartet.", type: "sys", id: 0 }]);
  };

  const restart = () => {
    setPhase("intro"); setArchIdx(0); setArchHp(100); setPlayerHp(80); setPlayerEp(80);
    setLog([]); setFloats([]); setDlgIdx(0); setRevealed(false); setIntegrated([]); setDepth(1);
  };

  const Figure = arch?.Figure;

  return (
    <div style={{ minHeight: "100vh", background: "#080610", fontFamily: "'Crimson Text', Georgia, serif", color: "#e8e0d8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16, overflow: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes breathe { 0%,100%{transform:scale(1) translateY(0);} 50%{transform:scale(1.04) translateY(-5px);} }
        @keyframes idleFloat { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-6px);} }
        @keyframes shake { 0%,100%{transform:translateX(0);} 25%{transform:translateX(-10px);} 75%{transform:translateX(10px);} }
        @keyframes floatDmg { 0%{opacity:1;transform:translateY(0) scale(1);} 100%{opacity:0;transform:translateY(-70px) scale(1.2);} }
        @keyframes hitFlash { 0%{opacity:1;} 100%{opacity:0;} }
        @keyframes orbFloat { 0%,100%{transform:translate(0,0);opacity:0.2;} 50%{transform:translate(10px,-15px);opacity:0.5;} }
        @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1);} 50%{opacity:1;transform:scale(1.05);} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(12px);} to{opacity:1;transform:translateY(0);} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-20px);} to{opacity:1;transform:translateX(0);} }
        .act:hover:not(:disabled){transform:translateY(-2px)!important;filter:brightness(1.2);}
        .act:disabled{opacity:0.35;cursor:not-allowed;}
        ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#111;} ::-webkit-scrollbar-thumb{background:#333;border-radius:2px;}
      `}</style>

      {/* BG orbs */}
      {[0,1,2].map(i=>(
        <div key={i} style={{ position:"fixed", width:400+i*120+"px", height:400+i*120+"px", borderRadius:"50%", background:`radial-gradient(circle, rgba(${i===0?"139,47,201":i===1?"74,158,255":"201,47,47"},0.08), transparent)`, left:i*30+"%", top:i*20+"%", pointerEvents:"none", animation:`orbFloat ${10+i*3}s ease-in-out infinite`, animationDelay:i*2+"s", zIndex:0 }}/>
      ))}

      <div style={{ position:"relative", zIndex:2, width:"100%", maxWidth:600 }}>

        {/* ── INTRO ── */}
        {phase==="intro" && (
          <div style={{ textAlign:"center", animation:"fadeIn 1s ease" }}>
            <div style={{ fontSize:"3.5rem", marginBottom:12, animation:"pulse 3s infinite" }}>🜎</div>
            <h1 style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(1.6rem,5vw,2.6rem)", fontWeight:900, letterSpacing:"0.15em", background:"linear-gradient(135deg,#C49FE8,#8B2FC9,#4A9EFF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:6 }}>
              THE ARCHETYPES
            </h1>
            <p style={{ color:"#6B5B8A", fontSize:"0.8rem", letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:28 }}>Ein Abstieg ins Innere</p>

            {/* Mini preview of shadow figures */}
            <div style={{ display:"flex", justifyContent:"center", gap:40, marginBottom:28, opacity:0.6 }}>
              <ShadowCritic hp={100} maxHp={100} shaking={false} />
              <ShadowRage hp={130} maxHp={130} shaking={false} />
            </div>

            <p style={{ color:"#b8a0cc", fontSize:"1rem", lineHeight:1.8, maxWidth:420, margin:"0 auto 28px", fontStyle:"italic" }}>
              Das Labyrinth hat keine Monster.<br/>Nur Schatten — und sie tragen dein Gesicht.
            </p>
            <button onClick={start} style={{ background:"linear-gradient(135deg,#8B2FC9,#4A9EFF)", border:"none", borderRadius:8, padding:"13px 38px", color:"white", fontFamily:"'Cinzel',serif", fontSize:"0.95rem", letterSpacing:"0.15em", cursor:"pointer", boxShadow:"0 0 30px rgba(139,47,201,0.5)" }}>
              HINABSTEIGEN
            </button>
          </div>
        )}

        {/* ── BATTLE ── */}
        {phase==="battle" && arch && Figure && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>

            {/* Header */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <span style={{ fontFamily:"'Cinzel',serif", fontSize:"0.65rem", color:"#4B3B6A", letterSpacing:"0.2em" }}>EBENE {depth} · INNERES LABYRINTH</span>
              {integrated.length > 0 && <span style={{ fontSize:"0.65rem", color:"#27AE60" }}>✨ {integrated.map(a=>a.integrated).join(" · ")}</span>}
            </div>

            {/* Battle Arena */}
            <div style={{ background:"rgba(8,6,16,0.9)", border:`1px solid ${arch.color}30`, borderRadius:16, padding:"20px 16px", marginBottom:12, position:"relative", minHeight:240, overflow:"hidden" }}>
              {/* Arena glow */}
              <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse at 70% 30%, ${arch.color}15, transparent 60%)`, pointerEvents:"none" }} />

              <FloatingNumbers items={floats} />
              {enemyHit && <HitFlash active={true} color={arch.color} />}

              <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", gap:16 }}>

                {/* Player side */}
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, minWidth:80 }}>
                  <div style={{ position:"relative" }}>
                    {playerHit && <div style={{ position:"absolute", inset:0, background:"rgba(255,80,80,0.3)", borderRadius:8, animation:"hitFlash 0.3s ease forwards", zIndex:5 }} />}
                    <PlayerFigure hp={playerHp} shaking={playerShake} />
                  </div>
                  <span style={{ fontSize:"0.65rem", color:"#4A9EFF88", fontFamily:"'Cinzel',serif", letterSpacing:"0.1em" }}>DU</span>
                </div>

                {/* VS divider */}
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, flex:1 }}>
                  {/* Dialogue bubble */}
                  {arch.dialogue[dlgIdx % arch.dialogue.length] && (
                    <div style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${arch.color}33`, borderRadius:10, padding:"10px 14px", fontSize:"0.85rem", fontStyle:"italic", color:"#c8b0e0", textAlign:"center", marginBottom:8, animation:"slideIn 0.3s ease" }}>
                      ❝ {arch.dialogue[dlgIdx % arch.dialogue.length]} ❞
                    </div>
                  )}
                  {revealed && (
                    <div style={{ background:"rgba(230,126,34,0.1)", border:"1px solid rgba(230,126,34,0.3)", borderRadius:8, padding:"6px 10px", fontSize:"0.72rem", color:"#E67E22", textAlign:"center" }}>
                      🔓 {arch.revelation}
                    </div>
                  )}
                </div>

                {/* Enemy side */}
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, minWidth:100 }}>
                  <Figure hp={archHp} maxHp={arch.maxHp} shaking={enemyShake} color={arch.color} />
                  <span style={{ fontSize:"0.6rem", color:`${arch.color}88`, fontFamily:"'Cinzel',serif", letterSpacing:"0.05em", textAlign:"center" }}>{arch.name}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:12 }}>
              <HpBar val={playerHp} max={80} color="#E74C3C" label="Integrität" />
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontFamily:"'Cinzel',serif", fontSize:"0.6rem", color:"#333", letterSpacing:"0.1em" }}>VS</span>
              </div>
              <HpBar val={archHp} max={arch.maxHp} color={arch.color} label="Schatten" />
            </div>
            <div style={{ marginBottom:14 }}>
              <HpBar val={playerEp} max={80} color="#4A9EFF" label="Energie" />
            </div>

            {/* Actions */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
              {ACTIONS.map(a => {
                const ok = a.cost <= playerEp && !busy && !(a.revelation && revealed);
                return (
                  <button key={a.id} className="act" disabled={!ok}
                    onClick={() => doAction(a)}
                    style={{ background:`${a.color}18`, border:`1px solid ${a.color}${ok?"55":"22"}`, borderRadius:10, padding:"11px 13px", color: ok ? "#e8e0d8" : "#444", textAlign:"left", cursor: ok ? "pointer" : "not-allowed", transition:"all 0.2s", position:"relative" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
                      <span style={{ fontSize:"1rem" }}>{a.icon}</span>
                      <span style={{ fontFamily:"'Cinzel',serif", fontSize:"0.75rem", fontWeight:700 }}>{a.label}</span>
                    </div>
                    {a.cost > 0 && <div style={{ position:"absolute", top:7, right:8, fontSize:"0.6rem", color:a.color, background:`${a.color}22`, borderRadius:4, padding:"1px 5px" }}>{a.cost} EP</div>}
                    {a.revelation && revealed && <div style={{ position:"absolute", top:7, right:8, fontSize:"0.6rem", color:"#555" }}>✓</div>}
                  </button>
                );
              })}
            </div>

            {/* Log */}
            <div ref={logRef} style={{ background:"rgba(0,0,0,0.5)", border:"1px solid rgba(255,255,255,0.04)", borderRadius:10, padding:"10px 12px", height:100, overflowY:"auto", fontSize:"0.75rem", lineHeight:1.7 }}>
              {log.map(e => (
                <div key={e.id} style={{ color: e.type==="e"?"#C49FE8":e.type==="a"?"#4A9EFF":e.type==="s"?"#27AE60":e.type==="d"?"#E74C3C":e.type==="rev"?"#E67E22":e.type==="sys"?"#4B3B6A":e.type==="w"?"#F39C12":"#9B8AAA", marginBottom:1 }}>
                  {e.msg}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── VICTORY ── */}
        {phase==="victory" && (
          <div style={{ textAlign:"center", animation:"fadeIn 1s ease" }}>
            <div style={{ fontSize:"3rem", marginBottom:12 }}>✨</div>
            <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"1.8rem", background:"linear-gradient(135deg,#27AE60,#4A9EFF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:8 }}>INTEGRATION VOLLSTÄNDIG</h2>
            <p style={{ color:"#8B7BA8", marginBottom:24, fontStyle:"italic" }}>Die Schatten sind nun Teil von dir.</p>
            {[...integrated, arch].filter(Boolean).map(a => (
              <div key={a.id} style={{ background:`${a.color}11`, border:`1px solid ${a.color}33`, borderRadius:10, padding:"12px 16px", marginBottom:8, textAlign:"left" }}>
                <div style={{ color:a.color, fontFamily:"'Cinzel',serif", fontSize:"0.85rem", marginBottom:2 }}>✨ {a.integrated}</div>
              </div>
            ))}
            <button onClick={restart} style={{ marginTop:20, background:"transparent", border:"1px solid rgba(255,255,255,0.2)", borderRadius:8, padding:"11px 30px", color:"#c8b8e0", fontFamily:"'Cinzel',serif", fontSize:"0.85rem", cursor:"pointer" }}>ERNEUT HINABSTEIGEN</button>
          </div>
        )}

        {/* ── DEFEAT ── */}
        {phase==="defeat" && (
          <div style={{ textAlign:"center", animation:"fadeIn 1s ease" }}>
            <div style={{ fontSize:"3rem", marginBottom:12 }}>💀</div>
            <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"1.8rem", color:"#8B2FC9", marginBottom:8 }}>DER SCHATTEN OBSIEGT</h2>
            <p style={{ color:"#8B7BA8", marginBottom:20, fontStyle:"italic" }}>Was wir nicht integrieren, beherrscht uns.</p>
            {integrated.length > 0 && <p style={{ color:"#27AE60", fontSize:"0.8rem", marginBottom:20 }}>✨ {integrated.map(a=>a.name).join(", ")}</p>}
            <button onClick={restart} style={{ background:"linear-gradient(135deg,#8B2FC9,#4A9EFF)", border:"none", borderRadius:8, padding:"11px 30px", color:"white", fontFamily:"'Cinzel',serif", fontSize:"0.85rem", cursor:"pointer" }}>NOCHMAL</button>
          </div>
        )}
      </div>
    </div>
  );
}
