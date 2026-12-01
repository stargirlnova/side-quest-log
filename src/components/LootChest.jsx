import React, { useState, useEffect } from "react";

function ChestSVG({ open, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        cursor: open ? "default" : "pointer",
        position: "relative",
        width: 160,
        height: 160,
        margin: "0 auto",
        filter: `drop-shadow(0 0 ${open ? 40 : 20}px rgba(255,209,0,${open ? 0.9 : 0.5}))`,
        transition: "filter 0.4s",
      }}
    >
      <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5e3c" />
            <stop offset="50%" stopColor="#6b4423" />
            <stop offset="100%" stopColor="#4a2d14" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0d060" />
            <stop offset="50%" stopColor="#c9981a" />
            <stop offset="100%" stopColor="#8c6223" />
          </linearGradient>
          <linearGradient id="lidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9b6e44" />
            <stop offset="100%" stopColor="#6b4423" />
          </linearGradient>
          <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd100" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffae00" stopOpacity="0" />
          </radialGradient>
          <filter id="innerShadow">
            <feOffset dx="0" dy="2" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite operator="out" in="SourceGraphic" />
          </filter>
        </defs>

        {/* Glow when open */}
        {open && (
          <ellipse cx="80" cy="80" rx="70" ry="60" fill="url(#glowGrad)" opacity="0.7">
            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1s" repeatCount="indefinite" />
          </ellipse>
        )}

        {/* Chest body */}
        <rect x="20" y="85" width="120" height="62" rx="4" fill="url(#woodGrad)" />
        {/* Wood planks */}
        <line x1="20" y1="105" x2="140" y2="105" stroke="#3a1e08" strokeWidth="1.5" opacity="0.5" />
        <line x1="20" y1="120" x2="140" y2="120" stroke="#3a1e08" strokeWidth="1.5" opacity="0.5" />
        <line x1="20" y1="135" x2="140" y2="135" stroke="#3a1e08" strokeWidth="1.5" opacity="0.5" />
        {/* Vertical wood grain */}
        <line x1="55" y1="85" x2="55" y2="147" stroke="#3a1e08" strokeWidth="1" opacity="0.3" />
        <line x1="105" y1="85" x2="105" y2="147" stroke="#3a1e08" strokeWidth="1" opacity="0.3" />

        {/* Iron bands on body */}
        <rect x="20" y="88" width="120" height="10" rx="1" fill="url(#goldGrad)" opacity="0.9" />
        <rect x="20" y="137" width="120" height="10" rx="1" fill="url(#goldGrad)" opacity="0.9" />
        {/* Vertical iron band */}
        <rect x="72" y="85" width="16" height="62" rx="2" fill="url(#goldGrad)" opacity="0.85" />

        {/* Keyhole */}
        {!open && (
          <g transform="translate(80, 116)">
            <circle r="6" fill="#2b1d0e" stroke="#c9981a" strokeWidth="1.5" />
            <rect x="-3" y="4" width="6" height="7" rx="1" fill="#2b1d0e" stroke="#c9981a" strokeWidth="1" />
            <circle r="2.5" fill="#8c6223" />
          </g>
        )}

        {/* Light burst when open */}
        {open && (
          <g transform="translate(80, 85)">
            {[0,45,90,135,180,225,270,315].map((angle, i) => (
              <line
                key={i}
                x1="0" y1="0"
                x2={Math.cos(angle * Math.PI / 180) * 40}
                y2={Math.sin(angle * Math.PI / 180) * 40}
                stroke="#ffd100" strokeWidth="2" opacity="0.6"
              >
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${0.6 + i * 0.1}s`} repeatCount="indefinite" />
              </line>
            ))}
          </g>
        )}

        {/* Lid — rotates open */}
        <g
          transform={open
            ? `translate(80, 85) rotate(-130) translate(-80, -85)`
            : `translate(80, 85) rotate(0) translate(-80, -85)`
          }
          style={{ transition: "transform 0.5s cubic-bezier(0.17,0.89,0.32,1.28)", transformOrigin: "80px 85px" }}
        >
          <rect x="20" y="52" width="120" height="38" rx="4 4 0 0" fill="url(#lidGrad)" />
          {/* Lid arch */}
          <path d="M20 70 Q80 42 140 70" fill="#9b6e44" />
          {/* Lid iron band top */}
          <rect x="20" y="52" width="120" height="9" rx="2" fill="url(#goldGrad)" opacity="0.9" />
          {/* Lid bottom trim */}
          <rect x="20" y="82" width="120" height="8" rx="0" fill="url(#goldGrad)" opacity="0.9" />
          {/* Lid vertical band */}
          <rect x="72" y="52" width="16" height="38" rx="2" fill="url(#goldGrad)" opacity="0.85" />
          {/* Corner rivets */}
          {[[28,58],[132,58],[28,82],[132,82]].map(([cx,cy],i) => (
            <circle key={i} cx={cx} cy={cy} r={4} fill="url(#goldGrad)" stroke="#8c6223" strokeWidth="1" />
          ))}
        </g>

        {/* Body corner rivets */}
        {[[28,92],[132,92],[28,142],[132,142]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r={4} fill="url(#goldGrad)" stroke="#8c6223" strokeWidth="1" />
        ))}
      </svg>

      {/* Pulsing glow ring */}
      {!open && (
        <div style={{
          position: "absolute", inset: -12,
          borderRadius: "50%",
          border: "2px solid rgba(255,209,0,0.3)",
          animation: "chestPulse 1.6s ease-in-out infinite",
          pointerEvents: "none",
        }} />
      )}
    </div>
  );
}

export default function LootChest({ onReveal }) {
  const [open, setOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    setTimeout(() => {
      setShowContent(true);
      onReveal();
    }, 600);
  };

  return (
    <>
      <style>{`
        @keyframes chestPulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50%       { transform: scale(1.12); opacity: 0.9; }
        }
        @keyframes chestFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes burstIn {
          0%   { transform: scale(0.6); opacity: 0; }
          70%  { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div style={{ textAlign: "center" }}>
        <div style={{
          animation: open ? "none" : "chestFloat 2.4s ease-in-out infinite",
          marginBottom: 16,
        }}>
          <ChestSVG open={open} onClick={handleOpen} />
        </div>

        {!open && (
          <div style={{
            fontFamily: "'Crimson Text', serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "#ffd100",
            textShadow: "0 1px 3px #000",
            animation: "chestFloat 2s ease-in-out infinite",
          }}>
            Unclaimed Quest Reward — Click to Open
          </div>
        )}
      </div>
    </>
  );
}
