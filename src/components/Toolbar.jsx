import React from "react";

const FILTERS = ["All Quests", "Europe", "Bulgaria"];

export default function Toolbar({ filter, onFilter, onNextFlight, currentStop }) {
  return (
    <div style={{
      background: "linear-gradient(180deg, #1c140e 0%, #120d0a 100%)",
      borderBottom: "2px solid #8c6223",
      padding: "8px 16px",
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 10,
    }}>
      {/* Filter group */}
      <div style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "0.65rem",
        color: "#8c6223",
        letterSpacing: "0.1em",
        marginRight: 4,
      }}>ZONE:</div>
      <div style={{ display: "flex", gap: 4 }}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`wow-btn${filter === f ? " active" : ""}`}
            onClick={() => onFilter(f)}
          >
            {f === "All Quests" ? "⚔ All Quests" : f === "Europe" ? "✈ Europe" : "🌿 Bulgaria"}
          </button>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      {/* Next Flight button */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {currentStop > 0 && currentStop <= 7 && (
          <span style={{
            fontFamily: "'Crimson Text', serif",
            fontSize: "0.75rem",
            color: "#c9981a",
            fontStyle: "italic",
          }}>Stop #{currentStop}</span>
        )}
        <button
          className="wow-btn"
          onClick={onNextFlight}
          style={{ background: "linear-gradient(180deg, #1a4a1a 0%, #0d2b0d 50%, #1a4a1a 100%)", borderColor: "#3ce65a", color: "#3ce65a" }}
        >
          🛫 Next Flight ›
        </button>
      </div>
    </div>
  );
}
