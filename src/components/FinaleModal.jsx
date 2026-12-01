import React, { useState, useEffect } from "react";
import LootChest from "./LootChest";

const STORAGE_KEY = "sidequest_stop8";

export default function FinaleModal({ onClose, onStop8Added }) {
  const [phase, setPhase] = useState("chest"); // chest | loot
  const [destination, setDestination] = useState("");
  const [when, setWhen] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [existingStop8, setExistingStop8] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setExistingStop8(JSON.parse(saved));
    } catch {}
  }, []);

  const handleAcceptQuest = () => {
    if (!destination.trim()) return;
    const stop8 = { destination: destination.trim(), when: when.trim() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stop8)); } catch {}
    setSubmitted(true);
    onStop8Added(stop8);
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(8,5,2,0.92)",
        zIndex: 4000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
        overflowY: "auto",
      }}
    >
      <div style={{
        width: "100%", maxWidth: 520,
        position: "relative",
      }}>
        {phase === "chest" && (
          <div style={{ textAlign: "center" }}>
            {/* Title */}
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "#8c6223",
              marginBottom: 8,
              textTransform: "uppercase",
            }}>Unclaimed Quest Reward</div>
            <h2 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "1.4rem",
              fontWeight: 900,
              color: "#ffd100",
              textShadow: "0 0 20px rgba(255,209,0,0.4)",
              marginBottom: 32,
            }}>All 7 Stops Discovered!</h2>
            <LootChest onReveal={() => setTimeout(() => setPhase("loot"), 100)} />
          </div>
        )}

        {phase === "loot" && (
          <div style={{
            background: "radial-gradient(ellipse at top, #ede0c4 60%, #cbb289 100%)",
            border: "2px solid #8c6223",
            boxShadow: "0 0 0 1px #0a0704, 0 0 0 3px #d4af37, 0 0 0 4px #8c6223, 0 0 60px rgba(255,209,0,0.3)",
            borderRadius: 4,
            color: "#2b1d0e",
            animation: "burstIn 0.5s cubic-bezier(0.17,0.89,0.32,1.28) forwards",
            overflow: "hidden",
          }}>
            <style>{`
              @keyframes burstIn {
                0%   { transform: scale(0.7); opacity: 0; }
                70%  { transform: scale(1.03); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
              }
            `}</style>

            {/* Header */}
            <div style={{
              background: "linear-gradient(180deg, #2a1d08 0%, #1a1005 100%)",
              borderBottom: "2px solid #8c6223",
              padding: "12px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  color: "#8c6223",
                  textTransform: "uppercase",
                }}>Quest Complete — Reward Unlocked</div>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#ffd100",
                  marginTop: 2,
                }}>✦ Loot Window ✦</div>
              </div>
              <button onClick={onClose} style={{
                background: "none", border: "none", color: "#8c6223",
                fontSize: "1.2rem", cursor: "pointer",
              }}>✕</button>
            </div>

            {/* Message */}
            <div style={{ padding: "24px 24px 16px" }}>
              <p style={{
                fontFamily: "'Crimson Text', serif",
                fontSize: "1.25rem",
                lineHeight: 1.55,
                color: "#2b1d0e",
                fontWeight: 600,
                textAlign: "center",
                marginBottom: 24,
              }}>
                Thanks for being retarded with me. 
                <br />Ready for our next adventure?
              </p>

              {/* Divider */}
              <div style={{
                borderTop: "1px solid #8c6223",
                borderBottom: "1px solid #8c6223",
                marginBottom: 20,
              }}>
                {/* Where to? section */}
                <div style={{
                  background: "linear-gradient(180deg, #2a1d08 0%, #1f1508 100%)",
                  margin: "0",
                  padding: "16px 20px",
                }}>
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "1.3rem",
                    fontWeight: 900,
                    color: "#ffd100",
                    textShadow: "0 0 16px rgba(255,209,0,0.4)",
                    textAlign: "center",
                    marginBottom: 4,
                  }}>Where to?</div>
                  <div style={{
                    fontFamily: "'Crimson Text', serif",
                    fontStyle: "italic",
                    fontSize: "0.8rem",
                    color: "#c9981a",
                    textAlign: "center",
                    marginBottom: 16,
                  }}>Plot your next expedition on the map</div>

                  {!submitted ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <input
                        value={destination}
                        onChange={e => setDestination(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleAcceptQuest()}
                        placeholder="e.g., Tokyo, Iceland, somewhere with capybaras..."
                        style={{
                          width: "100%",
                          background: "#120d0a",
                          border: "1px solid #8c6223",
                          borderRadius: 2,
                          padding: "8px 12px",
                          color: "#e8d5b5",
                          fontFamily: "'Crimson Text', serif",
                          fontSize: "0.95rem",
                          outline: "none",
                        }}
                        autoFocus
                      />
                      <input
                        value={when}
                        onChange={e => setWhen(e.target.value)}
                        placeholder="When / Season (optional)"
                        style={{
                          width: "100%",
                          background: "#120d0a",
                          border: "1px solid #8c6223",
                          borderRadius: 2,
                          padding: "8px 12px",
                          color: "#e8d5b5",
                          fontFamily: "'Crimson Text', serif",
                          fontSize: "0.95rem",
                          outline: "none",
                        }}
                      />
                      <button
                        onClick={handleAcceptQuest}
                        disabled={!destination.trim()}
                        style={{
                          fontFamily: "'Cinzel', serif",
                          fontWeight: 700,
                          fontSize: "0.85rem",
                          letterSpacing: "0.08em",
                          padding: "10px 20px",
                          background: destination.trim()
                            ? "linear-gradient(180deg, #c9981a 0%, #7a5212 50%, #c9981a 100%)"
                            : "#2a1d08",
                          border: `1px solid ${destination.trim() ? "#d4af37" : "#3a2a10"}`,
                          color: destination.trim() ? "#ffd100" : "#5c3d1a",
                          cursor: destination.trim() ? "pointer" : "default",
                          borderRadius: 2,
                          textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                          transition: "all 0.2s",
                        }}
                      >
                        ⚔ Accept Quest
                      </button>
                    </div>
                  ) : (
                    <div style={{
                      textAlign: "center",
                      animation: "burstIn 0.4s forwards",
                    }}>
                      <div style={{ fontSize: "2rem", marginBottom: 8 }}>🗺️</div>
                      <div style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "0.9rem",
                        fontWeight: 700,
                        color: "#ffd100",
                        marginBottom: 4,
                      }}>Quest Accepted!</div>
                      <div style={{
                        fontFamily: "'Crimson Text', serif",
                        fontSize: "1.1rem",
                        color: "#ffae00",
                        fontStyle: "italic",
                      }}>{destination}{when ? ` — ${when}` : ""}</div>
                      <div style={{
                        fontFamily: "'Crimson Text', serif",
                        fontSize: "0.8rem",
                        color: "#8c6223",
                        marginTop: 8,
                        fontStyle: "italic",
                      }}>Stop #8 has been plotted on the map ✓</div>
                    </div>
                  )}

                  {existingStop8 && !submitted && (
                    <div style={{
                      marginTop: 10,
                      fontFamily: "'Crimson Text', serif",
                      fontSize: "0.75rem",
                      color: "#c9981a",
                      fontStyle: "italic",
                      textAlign: "center",
                    }}>
                      Previously plotted: {existingStop8.destination}
                      {existingStop8.when ? ` (${existingStop8.when})` : ""}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <button
                  onClick={onClose}
                  className="wow-btn"
                  style={{ fontSize: "0.75rem" }}
                >
                  Close Loot Window
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
