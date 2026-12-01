import React, { useState } from "react";

export default function AchievementBar({ onReplayFinale, visited = new Set() }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{
      background: "linear-gradient(180deg, #1c140e 0%, #0d0a07 100%)",
      borderTop: "2px solid #8c6223",
      boxShadow: "0 0 0 1px #d4af37 inset",
    }}>
      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <span style={{ fontSize: "1.1rem" }}>🏆</span>
        <div style={{ textAlign: "left" }}>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.65rem, 2vw, 0.85rem)",
            fontWeight: 700,
            color: "#ffd100",
            textShadow: "0 0 10px rgba(255,209,0,0.3)",
          }}>
            Achievement Unlocked: Side Quest Master (2026)
          </span>
          <span style={{
            fontFamily: "'Crimson Text', serif",
            fontSize: "0.75rem",
            color: "#c9981a",
            fontStyle: "italic",
            marginLeft: 8,
          }}>— 7 Journeys Completed Together</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          {visited.size >= 7 && onReplayFinale && (
            <button
              onClick={e => { e.stopPropagation(); onReplayFinale(); }}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.6rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                padding: "3px 10px",
                background: "linear-gradient(180deg, #1a4a1a 0%, #0d2b0d 50%, #1a4a1a 100%)",
                border: "1px solid #3ce65a",
                color: "#3ce65a",
                cursor: "pointer",
                borderRadius: 2,
                whiteSpace: "nowrap",
              }}
            >
              🎉 Replay Finale
            </button>
          )}
          <span style={{ color: "#8c6223", fontSize: "0.8rem" }}>
            {expanded ? "▲" : "▼"}
          </span>
        </div>
      </button>

      {expanded && (
        <div style={{
          background: "radial-gradient(ellipse at center, #2a1d08 60%, #1a1005 100%)",
          borderTop: "1px solid #8c6223",
          padding: "14px 20px",
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
        }}>
          {[
            { icon: "🌍", label: "Countries Visited", value: "4" },
            { icon: "📍", label: "Stops Completed", value: "7" },
            { icon: "⚔️", label: "Prague Raids", value: "2" },
            { icon: "🦫", label: "Capybara Encounters", value: "1" },
            { icon: "🍕", label: "Pizza Consumed", value: "∞" },
            { icon: "✈️", label: "Flight Paths Unlocked", value: "6" },
          ].map(stat => (
            <div key={stat.label} style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              minWidth: 80,
            }}>
              <div style={{ fontSize: "1.5rem" }}>{stat.icon}</div>
              <div style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.3rem",
                fontWeight: 900,
                color: "#ffd100",
                lineHeight: 1,
              }}>{stat.value}</div>
              <div style={{
                fontFamily: "'Crimson Text', serif",
                fontSize: "0.7rem",
                color: "#c9981a",
                textAlign: "center",
                lineHeight: 1.2,
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
