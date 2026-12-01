import React, { useEffect, useRef, useState } from "react";

function playLevelUpChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.28, ctx.currentTime);
    master.connect(ctx.destination);

    const notes = [
      { freq: 523.25, start: 0.0,  dur: 0.35 },  // C5
      { freq: 659.25, start: 0.18, dur: 0.35 },  // E5
      { freq: 783.99, start: 0.36, dur: 0.4  },  // G5
      { freq: 1046.5, start: 0.54, dur: 0.9  },  // C6 - hold
      { freq: 1318.5, start: 0.72, dur: 0.7  },  // E6
    ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);

      // Bell-like envelope: fast attack, slow decay
      env.gain.setValueAtTime(0, ctx.currentTime + start);
      env.gain.linearRampToValueAtTime(0.6, ctx.currentTime + start + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);

      // Add a slight overtone for richness
      const osc2 = ctx.createOscillator();
      const env2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2.01, ctx.currentTime + start);
      env2.gain.setValueAtTime(0, ctx.currentTime + start);
      env2.gain.linearRampToValueAtTime(0.15, ctx.currentTime + start + 0.01);
      env2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur * 0.6);

      osc.connect(env); env.connect(master);
      osc2.connect(env2); env2.connect(master);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
      osc2.start(ctx.currentTime + start);
      osc2.stop(ctx.currentTime + start + dur * 0.6 + 0.05);
    });

    setTimeout(() => ctx.close(), 3000);
  } catch (e) {
    // Autoplay blocked or unsupported — silent fail
  }
}

// Particle component
function Particles() {
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: 40 + Math.random() * 20,
    delay: Math.random() * 0.8,
    size: 3 + Math.random() * 5,
    drift: (Math.random() - 0.5) * 60,
  }));

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            bottom: "30%",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.id % 3 === 0 ? "#ffd100" : p.id % 3 === 1 ? "#ffae00" : "#fff9c4",
            boxShadow: `0 0 ${p.size * 2}px ${p.id % 2 === 0 ? "#ffd100" : "#ffae00"}`,
            animation: `particleRise ${1.2 + Math.random() * 1.2}s ease-out ${p.delay}s forwards`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

export default function LevelUpOverlay({ onDone }) {
  const [phase, setPhase] = useState("in"); // in | hold | out
  const didPlay = useRef(false);

  useEffect(() => {
    if (!didPlay.current) {
      didPlay.current = true;
      playLevelUpChime();
    }
    const t1 = setTimeout(() => setPhase("hold"), 400);
    const t2 = setTimeout(() => setPhase("out"), 2600);
    const t3 = setTimeout(() => onDone(), 3100);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const opacity = phase === "in" ? 1 : phase === "hold" ? 1 : 0;

  return (
    <>
      <style>{`
        @keyframes particleRise {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          20%  { opacity: 1; }
          100% { transform: translateY(-280px) translateX(var(--drift, 0px)); opacity: 0; }
        }
        @keyframes pillarPulse {
          0%, 100% { opacity: 0.7; transform: scaleX(1); }
          50%       { opacity: 1;   transform: scaleX(1.08); }
        }
        @keyframes dingBounce {
          0%   { transform: scale(0.5) translateY(10px); opacity: 0; }
          60%  { transform: scale(1.08) translateY(-4px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>

      <div
        onClick={onDone}
        style={{
          position: "fixed", inset: 0, zIndex: 5000,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexDirection: "column",
          background: "rgba(8,5,2,0.6)",
          opacity, transition: "opacity 0.5s",
          cursor: "pointer",
        }}
      >
        {/* Golden pillar of light */}
        <div style={{
          position: "absolute",
          left: "50%", top: 0,
          transform: "translateX(-50%)",
          width: "180px", height: "100%",
          background: "linear-gradient(180deg, transparent 0%, rgba(255,209,0,0.08) 20%, rgba(255,209,0,0.22) 50%, rgba(255,174,0,0.08) 80%, transparent 100%)",
          animation: "pillarPulse 0.8s ease-in-out infinite",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          left: "50%", top: 0,
          transform: "translateX(-50%)",
          width: "60px", height: "100%",
          background: "linear-gradient(180deg, transparent 0%, rgba(255,255,200,0.1) 30%, rgba(255,255,200,0.35) 50%, rgba(255,255,200,0.1) 70%, transparent 100%)",
          pointerEvents: "none",
        }} />

        <Particles />

        {/* DING! text */}
        <div style={{
          textAlign: "center",
          animation: "dingBounce 0.5s cubic-bezier(0.17,0.89,0.32,1.28) forwards",
          position: "relative", zIndex: 1,
        }}>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
            fontWeight: 900,
            color: "#ffd100",
            textShadow: "0 2px 4px #000, 0 0 40px rgba(255,209,0,0.6), 0 0 80px rgba(255,174,0,0.3)",
            letterSpacing: "0.06em",
            lineHeight: 1.1,
          }}>
            DING! LEVEL UP!
          </div>
          <div style={{
            fontFamily: "'Crimson Text', serif",
            fontSize: "clamp(0.9rem, 2.5vw, 1.3rem)",
            color: "#ffd100",
            textShadow: "0 2px 4px #000",
            marginTop: 8,
            fontStyle: "italic",
            letterSpacing: "0.04em",
          }}>
            Congratulations, you have reached a new level!
          </div>
        </div>
      </div>
    </>
  );
}
