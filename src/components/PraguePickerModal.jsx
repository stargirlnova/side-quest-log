import React from "react";
import { trips } from "../data/trips";

export default function PraguePickerModal({ onSelect, onClose }) {
  const prague1 = trips.find(t => t.id === 1);
  const prague7 = trips.find(t => t.id === 7);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(8,5,2,0.85)",
        zIndex: 2000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "radial-gradient(ellipse at center, #e8d5b5 60%, #cbb289 100%)",
          border: "2px solid #8c6223",
          boxShadow: "0 0 0 1px #0a0704, 0 0 0 3px #d4af37, 0 0 0 4px #8c6223, 0 24px 60px rgba(0,0,0,0.9)",
          borderRadius: 4,
          color: "#2b1d0e",
          padding: 24,
          maxWidth: 380,
          width: "100%",
          textAlign: "center",
        }}
      >
        <div style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "0.65rem",
          letterSpacing: "0.15em",
          color: "#8c6223",
          textTransform: "uppercase",
          marginBottom: 6,
        }}>Major Hub — Dual Visit</div>
        <h2 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "1.3rem",
          fontWeight: 900,
          color: "#6b3e1a",
          marginBottom: 4,
        }}>⚔ Prague ⚔</h2>
        <p style={{
          fontFamily: "'Crimson Text', serif",
          fontSize: "0.9rem",
          color: "#5c3d1a",
          marginBottom: 20,
          fontStyle: "italic",
        }}>The capital node has been raided twice. Choose your expedition:</p>

        <div style={{ display: "flex", gap: 12 }}>
          {[prague1, prague7].map(t => (
            <button
              key={t.id}
              onClick={() => onSelect(t)}
              style={{
                flex: 1,
                background: "linear-gradient(180deg, #2a1d08 0%, #1a1005 100%)",
                border: "2px solid #8c6223",
                borderRadius: 3,
                padding: "12px 8px",
                cursor: "pointer",
                color: "#ffd100",
                fontFamily: "'Cinzel', serif",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#ffd100"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#8c6223"}
            >
              <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>
                {t.id === 1 ? "🎸" : "🎵"}
              </div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, marginBottom: 2 }}>
                Stop #{t.id}
              </div>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffae00", marginBottom: 4 }}>
                {t.subtitle}
              </div>
              <div style={{ fontSize: "0.7rem", color: "#c9981a", fontStyle: "italic" }}>
                {t.dates}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: 16,
            background: "none",
            border: "1px solid #8c6223",
            color: "#8c6223",
            fontFamily: "'Cinzel', serif",
            fontSize: "0.7rem",
            padding: "4px 12px",
            cursor: "pointer",
            borderRadius: 2,
          }}
        >Cancel</button>
      </div>
    </div>
  );
}
