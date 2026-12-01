function getCtx() {
  try {
    return new (window.AudioContext || window.webkitAudioContext)();
  } catch { return null; }
}

function note(ctx, out, type, freq, start, dur, gain = 0.5) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
  env.gain.setValueAtTime(0, ctx.currentTime + start);
  env.gain.linearRampToValueAtTime(gain, ctx.currentTime + start + 0.01);
  env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
  osc.connect(env);
  env.connect(out);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + dur + 0.05);
}

// WoW "Zone Discovered" — triumphant horn arpeggio with shimmer
export function playZoneDiscovered() {
  const ctx = getCtx();
  if (!ctx) return;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.22, ctx.currentTime);
  master.connect(ctx.destination);

  // Low-pass filter for warm horn tone
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2200, ctx.currentTime);
  filter.Q.setValueAtTime(1.2, ctx.currentTime);
  filter.connect(master);

  // Horn notes — WoW discovery ascending fanfare (C major arpeggio + octave)
  const hornNotes = [
    { freq: 261.63, start: 0.0,  dur: 0.25, gain: 0.55 }, // C4
    { freq: 329.63, start: 0.14, dur: 0.25, gain: 0.55 }, // E4
    { freq: 392.00, start: 0.28, dur: 0.25, gain: 0.55 }, // G4
    { freq: 523.25, start: 0.42, dur: 0.55, gain: 0.6  }, // C5 — hold
    { freq: 659.25, start: 0.58, dur: 0.45, gain: 0.5  }, // E5
    { freq: 523.25, start: 0.78, dur: 0.65, gain: 0.45 }, // C5 — resolve down
  ];
  hornNotes.forEach(n => note(ctx, filter, "sawtooth", n.freq, n.start, n.dur, n.gain));

  // Shimmer layer — high sine chime on top
  const shimmer = [
    { freq: 1046.5, start: 0.42, dur: 0.9, gain: 0.18 }, // C6
    { freq: 1318.5, start: 0.58, dur: 0.7, gain: 0.14 }, // E6
  ];
  shimmer.forEach(n => note(ctx, master, "sine", n.freq, n.start, n.dur, n.gain));

  // Sub pulse — tympani-like hit at start
  const sub = ctx.createOscillator();
  const subEnv = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(80, ctx.currentTime);
  sub.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.18);
  subEnv.gain.setValueAtTime(0.5, ctx.currentTime);
  subEnv.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
  sub.connect(subEnv);
  subEnv.connect(master);
  sub.start(ctx.currentTime);
  sub.stop(ctx.currentTime + 0.25);

  setTimeout(() => ctx.close(), 2200);
}

// WoW UI "Next/Prev" click — short parchment page-turn whoosh + soft bell
export function playNavClick() {
  const ctx = getCtx();
  if (!ctx) return;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.18, ctx.currentTime);
  master.connect(ctx.destination);

  // Soft click body — filtered noise burst
  const bufSize = ctx.sampleRate * 0.08;
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.setValueAtTime(1800, ctx.currentTime);
  noiseFilter.Q.setValueAtTime(0.8, ctx.currentTime);
  const noiseEnv = ctx.createGain();
  noiseEnv.gain.setValueAtTime(0.3, ctx.currentTime);
  noiseEnv.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseEnv);
  noiseEnv.connect(master);
  noise.start(ctx.currentTime);
  noise.stop(ctx.currentTime + 0.08);

  // Bell tap on top
  note(ctx, master, "sine", 880,  0.0,  0.3, 0.3);  // A5
  note(ctx, master, "sine", 1108, 0.04, 0.2, 0.15); // C#6 overtone

  setTimeout(() => ctx.close(), 600);
}

// WoW "Next Flight" — whoosh + ascending two-note horn
export function playNextFlight() {
  const ctx = getCtx();
  if (!ctx) return;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.2, ctx.currentTime);
  master.connect(ctx.destination);

  // Whoosh sweep
  const bufSize = ctx.sampleRate * 0.35;
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const whooshFilter = ctx.createBiquadFilter();
  whooshFilter.type = "bandpass";
  whooshFilter.frequency.setValueAtTime(300, ctx.currentTime);
  whooshFilter.frequency.exponentialRampToValueAtTime(3200, ctx.currentTime + 0.3);
  whooshFilter.Q.setValueAtTime(1.5, ctx.currentTime);
  const whooshEnv = ctx.createGain();
  whooshEnv.gain.setValueAtTime(0, ctx.currentTime);
  whooshEnv.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.08);
  whooshEnv.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
  noise.connect(whooshFilter);
  whooshFilter.connect(whooshEnv);
  whooshEnv.connect(master);
  noise.start(ctx.currentTime);
  noise.stop(ctx.currentTime + 0.36);

  // Two-note ascending horn (like a flight master call)
  const hornFilter = ctx.createBiquadFilter();
  hornFilter.type = "lowpass";
  hornFilter.frequency.setValueAtTime(1800, ctx.currentTime);
  hornFilter.connect(master);
  note(ctx, hornFilter, "sawtooth", 392.0, 0.1, 0.22, 0.4); // G4
  note(ctx, hornFilter, "sawtooth", 523.25, 0.3, 0.35, 0.45); // C5

  setTimeout(() => ctx.close(), 900);
}
