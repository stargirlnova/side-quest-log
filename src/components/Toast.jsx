import React, { useEffect, useState } from "react";

export default function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!message) return;
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 400);
    }, 2800);
    return () => clearTimeout(t);
  }, [message]);

  if (!message) return null;

  return (
    <div style={{
      position: "fixed",
      top: 72,
      left: "50%",
      transform: `translateX(-50%) translateY(${visible ? 0 : -20}px)`,
      opacity: visible ? 1 : 0,
      transition: "opacity 0.35s, transform 0.35s",
      zIndex: 9999,
      pointerEvents: "none",
    }}>
      <div style={{
        background: "linear-gradient(180deg, #2a1d08 0%, #1a1005 100%)",
        border: "2px solid #8c6223",
        boxShadow: "0 0 0 1px #d4af37, 0 4px 24px rgba(255,209,0,0.25)",
        borderRadius: 3,
        padding: "10px 24px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        minWidth: 260,
        maxWidth: "90vw",
        textAlign: "center",
      }}>
        <span style={{ fontSize: "1.2rem" }}>🗺️</span>
        <div>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "0.65rem",
            color: "#c9981a",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>Zone Discovered</div>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "1rem",
            fontWeight: 700,
            color: "#ffd100",
            textShadow: "0 0 12px rgba(255,209,0,0.5)",
          }}>{message}</div>
        </div>
        <span style={{ fontSize: "1.2rem" }}>🗺️</span>
      </div>
    </div>
  );
}
