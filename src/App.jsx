import React, { useState, useCallback, useEffect } from "react";
import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import FlightMap from "./components/FlightMap";
import QuestModal from "./components/QuestModal";
import Toast from "./components/Toast";
import AchievementBar from "./components/AchievementBar";
import PraguePickerModal from "./components/PraguePickerModal";
import LevelUpOverlay from "./components/LevelUpOverlay";
import FinaleModal from "./components/FinaleModal";
import { trips } from "./data/trips";
import { playZoneDiscovered, playNextFlight } from "./utils/sounds";

const TOTAL_STOPS = 7;
const STOP8_KEY = "sidequest_stop8";

export default function App() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const [filter, setFilter] = useState("All Quests");
  const [currentStop, setCurrentStop] = useState(0);
  const [flyingTo, setFlyingTo] = useState(null);
  const [praguePicker, setPraguePicker] = useState(null);

  // Visited tracking: set of trip IDs (1–7)
  const [visited, setVisited] = useState(() => {
    try {
      const saved = localStorage.getItem("sidequest_visited");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch { return new Set(); }
  });

  // Finale state
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const [finaleTriggered, setFinaleTriggered] = useState(() => {
    try { return !!localStorage.getItem("sidequest_finale_seen"); } catch { return false; }
  });

  // Stop #8
  const [stop8, setStop8] = useState(() => {
    try {
      const s = localStorage.getItem(STOP8_KEY);
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  const markVisited = useCallback((tripId) => {
    setVisited(prev => {
      const next = new Set(prev);
      next.add(tripId);
      try { localStorage.setItem("sidequest_visited", JSON.stringify([...next])); } catch {}

      // Trigger finale when last unvisited stop is opened
      if (next.size >= TOTAL_STOPS && !finaleTriggered) {
        setFinaleTriggered(true);
        try { localStorage.setItem("sidequest_finale_seen", "1"); } catch {}
        // Slight delay so the modal closes first
        setTimeout(() => setShowLevelUp(true), 600);
      }
      return next;
    });
  }, [finaleTriggered]);

  const openTrip = useCallback((trip) => {
    playZoneDiscovered();
    setToastMsg(trip.name);
    setSelectedTrip(trip);
    setCurrentStop(trip.id);
    markVisited(trip.id);
  }, [markVisited]);

  const handleNodeClick = useCallback((hub, tripsOnHub) => {
    if (!tripsOnHub || tripsOnHub.length === 0) return;
    if (tripsOnHub.length > 1) {
      setPraguePicker(tripsOnHub);
    } else {
      openTrip(tripsOnHub[0]);
    }
  }, [openTrip]);

  const handleNextFlight = useCallback(() => {
    const nextId = currentStop >= trips.length ? 1 : currentStop + 1;
    const nextTrip = trips.find(t => t.id === nextId);
    if (!nextTrip) return;
    playNextFlight();
    setFlyingTo(nextTrip.id);
    setTimeout(() => {
      setFlyingTo(null);
      openTrip(nextTrip);
    }, 1300);
  }, [currentStop, openTrip]);

  const handleReplayFinale = useCallback(() => {
    setShowLevelUp(true);
  }, []);

  const handleStop8Added = useCallback((data) => {
    setStop8(data);
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      minHeight: "100dvh",
      background: "#120d0a",
      overflow: "hidden",
    }}>
      <Header />
      <Toolbar
        filter={filter}
        onFilter={setFilter}
        onNextFlight={handleNextFlight}
        currentStop={currentStop}
      />
      <div style={{ flex: 1, overflow: "auto", position: "relative" }}>
        <FlightMap
          onNodeClick={handleNodeClick}
          filter={filter}
          flyingTo={flyingTo}
          stop8={stop8}
          visited={visited}
        />
      </div>
      <AchievementBar onReplayFinale={handleReplayFinale} visited={visited} />

      <Toast message={toastMsg} onDone={() => setToastMsg("")} />

      {selectedTrip && (
        <QuestModal
          trip={selectedTrip}
          onClose={() => setSelectedTrip(null)}
          onNavigate={(trip) => {
            setSelectedTrip(trip);
            setToastMsg(trip.name);
            setCurrentStop(trip.id);
            markVisited(trip.id);
          }}
        />
      )}

      {praguePicker && (
        <PraguePickerModal
          onSelect={(trip) => {
            setPraguePicker(null);
            openTrip(trip);
          }}
          onClose={() => setPraguePicker(null)}
        />
      )}

      {showLevelUp && (
        <LevelUpOverlay onDone={() => {
          setShowLevelUp(false);
          setTimeout(() => setShowFinale(true), 300);
        }} />
      )}

      {showFinale && (
        <FinaleModal
          onClose={() => setShowFinale(false)}
          onStop8Added={handleStop8Added}
        />
      )}
    </div>
  );
}
