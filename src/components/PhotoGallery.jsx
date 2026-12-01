import React, { useState } from "react";

function PhotoPlaceholder({ filename }) {
  return (
    <div style={{
      width: "100%",
      aspectRatio: "3/4",
      background: "radial-gradient(ellipse at center, #e8d5b5 60%, #cbb289 100%)",
      border: "2px dashed #8c6223",
      borderRadius: 4,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "#5c3d1a",
      fontFamily: "'Crimson Text', serif",
      padding: 16,
      textAlign: "center",
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>📜</div>
      <div style={{ fontSize: "0.75rem", fontStyle: "italic", marginBottom: 4 }}>
        Photo scroll not yet recovered
      </div>
      <div style={{
        fontFamily: "monospace",
        fontSize: "0.65rem",
        background: "#2b1d0e",
        color: "#ffd100",
        padding: "2px 8px",
        borderRadius: 2,
        marginTop: 4,
      }}>
        /public/photos/{filename}
      </div>
    </div>
  );
}

export default function PhotoGallery({ photos }) {
  const [idx, setIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [loaded, setLoaded] = useState({});

  const handleKey = (e) => {
    if (e.key === "ArrowLeft") setIdx(i => Math.max(0, i - 1));
    if (e.key === "ArrowRight") setIdx(i => Math.min(photos.length - 1, i + 1));
    if (e.key === "Escape") setLightbox(false);
  };

  const filename = photos[idx]?.split("/photos/")[1] || "";

  return (
    <div onKeyDown={handleKey} tabIndex={-1} style={{ outline: "none" }}>
      <div style={{ position: "relative" }}>
        {loaded[photos[idx]] ? (
          <img
            src={photos[idx]}
            alt={`photo ${idx + 1}`}
            onClick={() => setLightbox(true)}
            style={{
              width: "100%",
              aspectRatio: "3/4",
              objectFit: "cover",
              borderRadius: 4,
              cursor: "zoom-in",
              display: "block",
            }}
          />
        ) : (
          <>
            <img
              src={photos[idx]}
              alt=""
              onLoad={() => setLoaded(l => ({ ...l, [photos[idx]]: true }))}
              onError={() => setLoaded(l => ({ ...l, [photos[idx]]: "error" }))}
              style={{ display: "none" }}
            />
            {loaded[photos[idx]] === "error"
              ? <PhotoPlaceholder filename={filename} />
              : <PhotoPlaceholder filename={filename} />
            }
          </>
        )}

        {photos.length > 1 && (
          <>
            <button
              onClick={() => setIdx(i => Math.max(0, i - 1))}
              disabled={idx === 0}
              style={{
                position: "absolute", left: 6, top: "50%", transform: "translateY(-50%)",
                background: "rgba(18,13,10,0.75)", border: "1px solid #8c6223",
                color: "#ffd100", width: 28, height: 28, borderRadius: "50%",
                cursor: idx === 0 ? "default" : "pointer", fontSize: "0.9rem",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: idx === 0 ? 0.3 : 1,
              }}
            >‹</button>
            <button
              onClick={() => setIdx(i => Math.min(photos.length - 1, i + 1))}
              disabled={idx === photos.length - 1}
              style={{
                position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)",
                background: "rgba(18,13,10,0.75)", border: "1px solid #8c6223",
                color: "#ffd100", width: 28, height: 28, borderRadius: "50%",
                cursor: idx === photos.length - 1 ? "default" : "pointer", fontSize: "0.9rem",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: idx === photos.length - 1 ? 0.3 : 1,
              }}
            >›</button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              style={{
                width: 8, height: 8, borderRadius: "50%", border: "none", cursor: "pointer",
                background: i === idx ? "#ffd100" : "#5c3d1a",
                transition: "background 0.2s",
              }}
            />
          ))}
        </div>
      )}

      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
            zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <img
            src={photos[idx]}
            alt="lightbox"
            style={{ maxWidth: "92vw", maxHeight: "88vh", borderRadius: 4, objectFit: "contain" }}
            onClick={e => e.stopPropagation()}
          />
          <button
            onClick={() => setLightbox(false)}
            style={{
              position: "fixed", top: 16, right: 20, background: "none", border: "none",
              color: "#ffd100", fontSize: "1.8rem", cursor: "pointer",
            }}
          >✕</button>
        </div>
      )}
    </div>
  );
}
