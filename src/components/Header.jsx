import React from "react";

export default function Header() {
  return (
    <header style={{
      background: "linear-gradient(180deg, #0a0704 0%, #1c140e 40%, #261a0e 100%)",
      borderBottom: "3px solid #8c6223",
      boxShadow: "0 0 0 1px #d4af37, 0 4px 20px rgba(0,0,0,0.8)",
      padding: "12px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      position: "relative",
      zIndex: 10,
    }}>
      {/* Corner ornaments */}
      <div style={{ position: "absolute", top: 8, left: 12, color: "#8c6223", fontSize: "1.4rem", lineHeight: 1 }}>✦</div>
      <div style={{ position: "absolute", top: 8, right: 12, color: "#8c6223", fontSize: "1.4rem", lineHeight: 1 }}>✦</div>

      <h1 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "clamp(1.4rem, 4vw, 2.4rem)",
        fontWeight: 900,
        color: "#ffd100",
        textShadow: "0 0 20px rgba(255,209,0,0.4), 0 2px 4px rgba(0,0,0,0.9)",
        letterSpacing: "0.08em",
        lineHeight: 1.1,
      }}>
        ⚔ Side Quest Log ⚔
      </h1>
      <p style={{
        fontFamily: "'Crimson Text', serif",
        fontSize: "clamp(0.75rem, 2vw, 0.95rem)",
        color: "#c9981a",
        fontStyle: "italic",
        marginTop: 2,
        letterSpacing: "0.12em",
      }}>
        2026 Flight Paths &amp; Expeditions
      </p>
    </header>
  );
}
