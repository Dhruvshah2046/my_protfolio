let audioContext;
let lastClick = 0;

// A short, quiet two-tone tap. The context is created after a user gesture.
export function playInterfaceClick() {
  if (typeof window === "undefined") return;
  const now = performance.now();
  if (now - lastClick < 55) return;
  lastClick = now;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  try {
    audioContext ||= new AudioContextClass();
    if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
    const start = audioContext.currentTime;
    const tone = audioContext.createOscillator();
    const volume = audioContext.createGain();
    tone.type = "sine";
    tone.frequency.setValueAtTime(680, start);
    tone.frequency.exponentialRampToValueAtTime(420, start + .045);
    volume.gain.setValueAtTime(.0001, start);
    volume.gain.exponentialRampToValueAtTime(.035, start + .006);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .055);
    tone.connect(volume);
    volume.connect(audioContext.destination);
    tone.start(start);
    tone.stop(start + .06);
    tone.onended = () => { tone.disconnect(); volume.disconnect(); };
  } catch {
    // Audio is optional when the browser does not allow playback.
  }
}

export function unlockInterfaceAudio() {
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  try {
    audioContext ||= new AudioContextClass();
    if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
  } catch {}
}

export function playSaverBounce() {
  if (!audioContext || audioContext.state !== "running") return;
  try {
    const start = audioContext.currentTime;
    const tone = audioContext.createOscillator();
    const volume = audioContext.createGain();
    tone.type = "sine";
    tone.frequency.setValueAtTime(330, start);
    tone.frequency.exponentialRampToValueAtTime(790, start + .045);
    tone.frequency.exponentialRampToValueAtTime(450, start + .17);
    volume.gain.setValueAtTime(.0001, start);
    volume.gain.exponentialRampToValueAtTime(.065, start + .008);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .19);
    tone.connect(volume);
    volume.connect(audioContext.destination);
    tone.start(start);
    tone.stop(start + .2);
    tone.onended = () => { tone.disconnect(); volume.disconnect(); };
  } catch {}
}
