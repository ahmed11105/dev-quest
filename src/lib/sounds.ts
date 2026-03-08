// Web Audio API sound effects — no external files needed
// All sounds are synthesized programmatically

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  // Resume if suspended (browsers require user interaction first)
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.3,
  startTime = 0
) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime + startTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime + startTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + startTime + duration
  );

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startTime);
  osc.stop(ctx.currentTime + startTime + duration);
}

/** Ascending chime — mission complete */
export function playSuccess() {
  playTone(523, 0.15, "sine", 0.25, 0);     // C5
  playTone(659, 0.15, "sine", 0.25, 0.1);   // E5
  playTone(784, 0.15, "sine", 0.25, 0.2);   // G5
  playTone(1047, 0.3, "sine", 0.3, 0.3);    // C6 (hold)
}

/** Low buzz — failed submission */
export function playFail() {
  playTone(200, 0.15, "sawtooth", 0.15, 0);
  playTone(150, 0.3, "sawtooth", 0.12, 0.12);
}

/** Epic fanfare — boss defeated */
export function playBossDefeat() {
  // Power chord arpeggio
  playTone(392, 0.2, "square", 0.15, 0);     // G4
  playTone(494, 0.2, "square", 0.15, 0.12);  // B4
  playTone(587, 0.2, "square", 0.15, 0.24);  // D5
  playTone(784, 0.2, "sine", 0.2, 0.36);     // G5
  // Victory sustain
  playTone(784, 0.5, "sine", 0.25, 0.5);     // G5
  playTone(988, 0.5, "sine", 0.2, 0.5);      // B5
  playTone(1175, 0.6, "sine", 0.2, 0.5);     // D6
}

/** Quick tick — XP gain */
export function playXPTick() {
  playTone(880, 0.08, "sine", 0.15, 0);
  playTone(1100, 0.08, "sine", 0.12, 0.06);
}

/** Level up jingle */
export function playLevelUp() {
  playTone(523, 0.12, "square", 0.12, 0);     // C5
  playTone(587, 0.12, "square", 0.12, 0.1);   // D5
  playTone(659, 0.12, "square", 0.12, 0.2);   // E5
  playTone(784, 0.12, "square", 0.12, 0.3);   // G5
  playTone(1047, 0.4, "sine", 0.2, 0.4);      // C6
  playTone(1319, 0.4, "sine", 0.15, 0.4);     // E6
}

/** Soft click — button press */
export function playClick() {
  playTone(600, 0.05, "sine", 0.1, 0);
}
