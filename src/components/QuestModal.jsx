import React, { useEffect } from "react";
import PhotoGallery from "./PhotoGallery";
import { trips, zones } from "../data/trips";
import { playNavClick } from "../utils/sounds";

const ZONE_ICONS = {
  "European Expeditions": "⚔️",
  "Bulgarian Realms": "🌿",
};

export default function QuestModal({ trip, onClose, onNavigate }) {
  const globalIdx = trips.findIndex(t => t === trip);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!trip) return null;

  const zoneColor = zones[trip.zone]?.color || "#ffd100";
  const hasPrev = globalIdx > 0;
  const hasNext = globalIdx < trips.length - 1;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(8,5,2,0.85)",
        zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "12px",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: 540,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "radial-gradient(ellipse at top center, #ede0c4 60%, #cbb289 100%)",
          border: "2px solid #8c6223",
          boxShadow: "0 0 0 1px #0a0704, 0 0 0 3px #d4af37, 0 0 0 4px #8c6223, 0 24px 60px rgba(0,0,0,0.9)",
          borderRadius: 4,
          color: "#2b1d0e",
          position: "relative",
        }}
      >
        {/* Header bar */}
        <div style={{
          background: "linear-gradient(180deg, #2a1d08 0%, #1a1005 100%)",
          borderBottom: "2px solid #8c6223",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              background: "#120d0a",
              border: "1px solid #d4af37",
              color: "#ffd100",
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              fontSize: "0.75rem",
              width: 24, height: 24,
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{trip.id}</span>
            <div>
              <div style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "#ffd100",
                textShadow: "0 0 10px rgba(255,209,0,0.3)",
              }}>{trip.name}, {trip.country}</div>
              <div style={{ fontSize: "0.7rem", color: "#c9981a", fontStyle: "italic" }}>
                {ZONE_ICONS[trip.zone]} {trip.zone}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none", color: "#c9981a",
              fontSize: "1.2rem", cursor: "pointer", padding: "2px 6px",
            }}
          >✕</button>
        </div>

        {/* Body */}
        <div style={{ padding: "16px" }}>
          {/* Quest title */}
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#6b3e1a",
            marginBottom: 2,
          }}>"{trip.subtitle}"</div>
          <div style={{
            fontSize: "0.8rem",
            color: "#7a5212",
            fontFamily: "'Crimson Text', serif",
            fontStyle: "italic",
            marginBottom: 12,
          }}>📅 {trip.dates}</div>

          {/* Photo gallery */}
          <div style={{ marginBottom: 14 }}>
            <PhotoGallery photos={trip.photos} />
          </div>

          {/* Divider */}
          <div style={{
            borderTop: "1px solid #8c6223",
            borderBottom: "1px solid #8c6223",
            padding: "10px 0",
            marginBottom: 10,
          }}>
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              color: "#8c6223",
              textTransform: "uppercase",
              marginBottom: 6,
            }}>Quest Summary</div>
            <p style={{
              fontFamily: "'Crimson Text', serif",
              fontSize: "0.95rem",
              lineHeight: 1.55,
              color: "#2b1d0e",
            }}>{trip.questDesc}</p>
          </div>

          {/* Objectives */}
          <div>
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              color: "#8c6223",
              textTransform: "uppercase",
              marginBottom: 8,
            }}>Quest Objectives Completed ✓</div>
            {trip.objectives.map((obj, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 8,
                marginBottom: 5,
                fontFamily: "'Crimson Text', serif",
                fontSize: "0.9rem",
                color: "#3d2410",
              }}>
                <span style={{ color: "#3ce65a", fontSize: "0.9rem", marginTop: 1 }}>✔</span>
                {obj}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation footer */}
        <div style={{
          borderTop: "2px solid #8c6223",
          background: "rgba(43,29,14,0.08)",
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}>
          <button
            className="wow-btn"
            disabled={!hasPrev}
            onClick={() => { if (hasPrev) { playNavClick(); onNavigate(trips[globalIdx - 1]); } }}
            style={{ opacity: hasPrev ? 1 : 0.4, cursor: hasPrev ? "pointer" : "default" }}
          >
            ‹ Previous Stop
          </button>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "0.65rem",
            color: "#8c6223",
          }}>{trip.id} / {trips.length}</span>
          <button
            className="wow-btn"
            disabled={!hasNext}
            onClick={() => { if (hasNext) { playNavClick(); onNavigate(trips[globalIdx + 1]); } }}
            style={{ opacity: hasNext ? 1 : 0.4, cursor: hasNext ? "pointer" : "default" }}
          >
            Next Stop ›
          </button>
        </div>
      </div>
    </div>
  );
}
