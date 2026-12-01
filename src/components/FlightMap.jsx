import React, { useState, useRef, useEffect, useCallback } from "react";
import { trips, zones } from "../data/trips";

// Unique display nodes: Prague is one hub, other trips each get their own node
const HUB_NODES = [
  { id: "prague-hub", name: "Prague", country: "Czech Republic", x: 320, y: 128, isPrague: true },
  { id: "lake-pchelina", name: "Lake Pchelina", country: "Bulgaria", x: 490, y: 230 },
  { id: "bari", name: "Bari", country: "Italy", x: 310, y: 290 },
  { id: "leskovets-zoo", name: "Leskovets Zoo", country: "Bulgaria", x: 500, y: 320 },
  { id: "sarafovo", name: "Sarafovo", country: "Bulgaria", x: 530, y: 390 },
  { id: "barcelona", name: "Barcelona", country: "Spain", x: 165, y: 270 },
];

// Trip sequence (positions map to HUB_NODES by slug/id)
const SEQUENCE = [
  { tripId: 1, hubId: "prague-hub", visit: "feb" },
  { tripId: 2, hubId: "lake-pchelina", visit: null },
  { tripId: 3, hubId: "bari", visit: null },
  { tripId: 4, hubId: "leskovets-zoo", visit: null },
  { tripId: 5, hubId: "sarafovo", visit: null },
  { tripId: 6, hubId: "barcelona", visit: null },
  { tripId: 7, hubId: "prague-hub", visit: "nov" },
];

const ZONE_COLOR = {
  "European Expeditions": "#ffae00",
  "Bulgarian Realms": "#3ce65a",
};

function getNodePos(hubId) {
  return HUB_NODES.find(n => n.id === hubId);
}

function getZone(tripId) {
  return trips.find(t => t.id === tripId)?.zone || "European Expeditions";
}

// Build path segments in trip order
function buildSegments() {
  const segs = [];
  for (let i = 0; i < SEQUENCE.length - 1; i++) {
    const a = SEQUENCE[i];
    const b = SEQUENCE[i + 1];
    const posA = getNodePos(a.hubId);
    const posB = getNodePos(b.hubId);
    const zone = getZone(a.tripId);
    segs.push({ x1: posA.x, y1: posA.y, x2: posB.x, y2: posB.y, color: ZONE_COLOR[zone] });
  }
  return segs;
}

const SEGMENTS = buildSegments();

function FlightNode({ hub, trips: tripsOnHub, onClick, highlighted, filter, visited }) {
  const [hovered, setHovered] = useState(false);
  const isPrague = hub.isPrague;

  // A trip is accessible if it's the first (id===1) or the previous id has been visited
  const accessibleTrips = tripsOnHub.filter(t => t.id === 1 || visited.has(t.id - 1));
  const lockedTrips = tripsOnHub.filter(t => !accessibleTrips.includes(t));
  const isFullyLocked = accessibleTrips.length === 0;

  const relevantTrips = accessibleTrips.filter(t => {
    if (filter === "All Quests") return true;
    if (filter === "Europe") return t.zone === "European Expeditions";
    if (filter === "Bulgaria") return t.zone === "Bulgarian Realms";
    return true;
  });

  const isFiltered = filter !== "All Quests" && relevantTrips.length === 0 && !isFullyLocked;
  const r = isPrague ? 20 : 14;
  const outerR = isPrague ? 28 : 20;

  return (
    <g
      style={{ cursor: isFullyLocked ? "not-allowed" : "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => !isFiltered && !isFullyLocked && onClick(hub, relevantTrips)}
      opacity={isFiltered ? 0.3 : isFullyLocked ? 0.35 : 1}
    >
      {/* Outer glow ring */}
      <circle
        cx={hub.x} cy={hub.y} r={outerR}
        fill="none"
        stroke={isPrague ? "#ffd100" : "#ffae00"}
        strokeWidth={hovered ? 2 : 1}
        opacity={hovered || highlighted ? 0.9 : 0.4}
        style={{ transition: "all 0.3s" }}
      />
      {isPrague && (
        <circle
          cx={hub.x} cy={hub.y} r={outerR + 7}
          fill="none"
          stroke="#ffd100"
          strokeWidth={1}
          strokeDasharray="4 3"
          opacity={0.5}
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`0 ${hub.x} ${hub.y}`}
            to={`360 ${hub.x} ${hub.y}`}
            dur="12s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Main circle */}
      <circle
        cx={hub.x} cy={hub.y} r={r}
        fill={highlighted || hovered ? (isPrague ? "#2a1d08" : "#1c140e") : "#120d0a"}
        stroke={isPrague ? "#ffd100" : "#d4af37"}
        strokeWidth={isPrague ? 2.5 : 2}
        style={{ transition: "fill 0.2s" }}
      />

      {/* Winged boot / rune icon */}
      <text
        x={hub.x} y={hub.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={isPrague ? 14 : 10}
        style={{ userSelect: "none" }}
      >
        {isFullyLocked ? "🔒" : isPrague ? "✈" : "🥾"}
      </text>

      {/* Badge(s) for trip numbers — all trips shown, locked ones greyed */}
      {tripsOnHub.map((t, i) => {
        const isLocked = lockedTrips.includes(t);
        const offset = isPrague
          ? (i === 0 ? { dx: -14, dy: -14 } : { dx: 14, dy: -14 })
          : { dx: r + 2, dy: -(r - 2) };
        return (
          <g key={t.id} transform={`translate(${hub.x + offset.dx}, ${hub.y + offset.dy})`}>
            <circle r={9} fill="#120d0a" stroke={isLocked ? "#4a3a20" : "#ffd100"} strokeWidth={1.5} />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={9}
              fontFamily="'Cinzel', serif"
              fontWeight={700}
              fill={isLocked ? "#4a3a20" : "#ffd100"}
              style={{ userSelect: "none" }}
            >
              {t.id}
            </text>
          </g>
        );
      })}

      {/* Label */}
      <text
        x={hub.x}
        y={hub.y + outerR + 12}
        textAnchor="middle"
        fontSize={isPrague ? 11 : 9}
        fontFamily="'Cinzel', serif"
        fontWeight={700}
        fill={isPrague ? "#ffd100" : "#d4af37"}
        stroke="#120d0a"
        strokeWidth={3}
        paintOrder="stroke"
        style={{ userSelect: "none" }}
      >
        {hub.name}
      </text>
      {isPrague && (
        <text
          x={hub.x}
          y={hub.y + outerR + 22}
          textAnchor="middle"
          fontSize={7.5}
          fontFamily="'Crimson Text', serif"
          fontStyle="italic"
          fill="#c9981a"
          stroke="#120d0a"
          strokeWidth={2}
          paintOrder="stroke"
          style={{ userSelect: "none" }}
        >
          Major Hub
        </text>
      )}
    </g>
  );
}

export default function FlightMap({ onNodeClick, filter, flyingTo, stop8, visited }) {
  const svgRef = useRef(null);
  const [markerPos, setMarkerPos] = useState(null);
  const animRef = useRef(null);

  // Group trips by hub
  const hubTrips = HUB_NODES.map(hub => ({
    hub,
    trips: SEQUENCE
      .filter(s => s.hubId === hub.id)
      .map(s => trips.find(t => t.id === s.tripId))
      .filter(Boolean),
  }));

  // Animate flying marker
  useEffect(() => {
    if (!flyingTo) return;
    const idx = SEQUENCE.findIndex(s => s.tripId === flyingTo);
    if (idx <= 0) return;
    const from = getNodePos(SEQUENCE[idx - 1].hubId);
    const to = getNodePos(SEQUENCE[idx].hubId);
    const start = Date.now();
    const dur = 1200;

    const animate = () => {
      const elapsed = Date.now() - start;
      const t = Math.min(elapsed / dur, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setMarkerPos({ x: from.x + (to.x - from.x) * ease, y: from.y + (to.y - from.y) * ease });
      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => setMarkerPos(null), 400);
      }
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [flyingTo]);

  const handleNodeClick = (hub, tripsOnHub) => {
    if (tripsOnHub.length === 0) return;
    if (tripsOnHub.length === 1) {
      onNodeClick(tripsOnHub[0]);
      return;
    }
    // Prague: show picker or default to first
    onNodeClick(tripsOnHub[0], tripsOnHub);
  };

  return (
    <div style={{
      width: "100%",
      position: "relative",
      overflow: "hidden",
    }}>
      <svg
        ref={svgRef}
        viewBox="80 60 530 400"
        style={{
          width: "100%",
          height: "100%",
          minHeight: 340,
          display: "block",
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Parchment map background texture */}
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1f1710" />
            <stop offset="100%" stopColor="#0d0a07" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="goldGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker id="arrowGold" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#d4af37" opacity="0.6" />
          </marker>
          <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#3ce65a" opacity="0.6" />
          </marker>
        </defs>

        <rect x="80" y="60" width="530" height="400" fill="url(#bgGrad)" />

        {/* Subtle grid */}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={80 + i * 48} y1={60} x2={80 + i * 48} y2={460}
            stroke="#2a1d08" strokeWidth={0.5} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1={80} y1={60 + i * 50} x2={610} y2={60 + i * 50}
            stroke="#2a1d08" strokeWidth={0.5} />
        ))}

        {/* Zone labels */}
        <text x={165} y={80} textAnchor="middle"
          fontFamily="'Cinzel', serif" fontSize={9} fill="#ffae00" opacity={0.6}
          fontWeight={700} letterSpacing="0.1em">GRAND EUROPEAN LINE</text>
        <text x={510} y={80} textAnchor="middle"
          fontFamily="'Cinzel', serif" fontSize={9} fill="#3ce65a" opacity={0.6}
          fontWeight={700} letterSpacing="0.1em">BULGARIAN LINE</text>

        {/* Flight path segments */}
        {SEGMENTS.map((seg, i) => {
          const isFiltered = filter !== "All Quests" && (
            (filter === "Europe" && ZONE_COLOR["European Expeditions"] !== seg.color) ||
            (filter === "Bulgaria" && ZONE_COLOR["Bulgarian Realms"] !== seg.color)
          );
          const markerColor = seg.color === "#3ce65a" ? "url(#arrowGreen)" : "url(#arrowGold)";
          return (
            <g key={i} opacity={isFiltered ? 0.15 : 1} style={{ transition: "opacity 0.4s" }}>
              {/* Shadow */}
              <line x1={seg.x1} y1={seg.y1} x2={seg.x2} y2={seg.y2}
                stroke="#000" strokeWidth={4} opacity={0.4} />
              {/* Main dashed line */}
              <line
                x1={seg.x1} y1={seg.y1} x2={seg.x2} y2={seg.y2}
                stroke={seg.color}
                strokeWidth={2}
                strokeDasharray="8 5"
                markerEnd={markerColor}
                opacity={0.85}
                filter="url(#glow)"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0" to="-26"
                  dur="1.2s"
                  repeatCount="indefinite"
                />
              </line>
            </g>
          );
        })}

        {/* Nodes */}
        {hubTrips.map(({ hub, trips: hTrips }) => (
          <FlightNode
            key={hub.id}
            hub={hub}
            trips={hTrips}
            onClick={handleNodeClick}
            highlighted={false}
            filter={filter}
            visited={visited || new Set()}
          />
        ))}

        {/* Flying marker */}
        {markerPos && (
          <g filter="url(#goldGlow)">
            <circle cx={markerPos.x} cy={markerPos.y} r={8}
              fill="#ffd100" opacity={0.9} />
            <text x={markerPos.x} y={markerPos.y}
              textAnchor="middle" dominantBaseline="central"
              fontSize={9} style={{ userSelect: "none" }}>✈</text>
          </g>
        )}

        {/* Stop #8 — Next Adventure */}
        {stop8 && (() => {
          // Place Stop #8 off to the side of Barcelona, bottom-left area
          const x8 = 135, y8 = 350;
          const x7 = 165, y7 = 270; // Barcelona as branch-off point
          return (
            <g>
              {/* Branch line from Barcelona to Stop #8 */}
              <line x1={x7} y1={y7} x2={x8} y2={y8}
                stroke="#3ce65a" strokeWidth={2} strokeDasharray="8 5" opacity={0.9}
                filter="url(#glow)">
                <animate attributeName="stroke-dashoffset" from="0" to="-26" dur="1.2s" repeatCount="indefinite" />
              </line>
              {/* Outer glow rings */}
              <circle cx={x8} cy={y8} r={22} fill="none" stroke="#3ce65a" strokeWidth={1.5} opacity={0.5}
                strokeDasharray="4 3">
                <animateTransform attributeName="transform" type="rotate"
                  from={`0 ${x8} ${y8}`} to={`360 ${x8} ${y8}`} dur="10s" repeatCount="indefinite" />
              </circle>
              <circle cx={x8} cy={y8} r={15} fill="#120d0a" stroke="#3ce65a" strokeWidth={2} />
              {/* Badge */}
              <text x={x8} y={y8} textAnchor="middle" dominantBaseline="central" fontSize={10} style={{ userSelect: "none" }}>🗺️</text>
              <g transform={`translate(${x8 + 10}, ${y8 - 12})`}>
                <circle r={9} fill="#120d0a" stroke="#3ce65a" strokeWidth={1.5} />
                <text textAnchor="middle" dominantBaseline="central" fontSize={8}
                  fontFamily="'Cinzel', serif" fontWeight={700} fill="#3ce65a" style={{ userSelect: "none" }}>8</text>
              </g>
              {/* Label */}
              <text x={x8} y={y8 + 32} textAnchor="middle" fontSize={9}
                fontFamily="'Cinzel', serif" fontWeight={700} fill="#3ce65a"
                stroke="#120d0a" strokeWidth={3} paintOrder="stroke" style={{ userSelect: "none" }}>
                {stop8.destination.length > 14 ? stop8.destination.slice(0, 13) + "…" : stop8.destination}
              </text>
              {stop8.when && (
                <text x={x8} y={y8 + 43} textAnchor="middle" fontSize={7}
                  fontFamily="'Crimson Text', serif" fontStyle="italic" fill="#3ce65a"
                  stroke="#120d0a" strokeWidth={2} paintOrder="stroke" opacity={0.8} style={{ userSelect: "none" }}>
                  {stop8.when}
                </text>
              )}
              <text x={x8} y={y8 + 54} textAnchor="middle" fontSize={6.5}
                fontFamily="'Crimson Text', serif" fontStyle="italic" fill="#c9981a"
                stroke="#120d0a" strokeWidth={2} paintOrder="stroke" opacity={0.7} style={{ userSelect: "none" }}>
                Next Adventure
              </text>
            </g>
          );
        })()}

        {/* Map frame border */}
        <rect x="82" y="62" width="526" height="396"
          fill="none" stroke="#8c6223" strokeWidth={2} />
        <rect x="85" y="65" width="520" height="390"
          fill="none" stroke="#d4af37" strokeWidth={1} opacity={0.5} />
      </svg>
    </div>
  );
}
