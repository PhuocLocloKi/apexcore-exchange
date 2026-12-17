let context;
let master;
let ambient;

export function soundEnabled() {
  return context?.state === 'running' && localStorage.getItem('apex_sound') === 'on';
}

export function volume() {
  const stored = localStorage.getItem('apex_volume');
  return stored === null ? 0.28 : Number(stored);
}

function updateGain() {
  if (master) master.gain.setTargetAtTime(soundEnabled() && !document.hidden ? volume() : 0, context.currentTime, .04);
}

export async function toggleSound() {
  if (soundEnabled()) {
    localStorage.setItem('apex_sound', 'off');
    stopAmbient();
    updateGain();
    return;
  }
  try {
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
    }
    await context.resume();
    localStorage.setItem('apex_sound', 'on');
    updateGain();
    syncAmbient();
    playSound('menu');
  } catch {
    localStorage.setItem('apex_sound', 'off');
  }
}

export function setVolume(value) {
  localStorage.setItem('apex_volume', String(Math.max(0, Math.min(1, value))));
  updateGain();
}

export function stopAmbient() {
  if (!ambient) return;
  for (const node of ambient) {
    node.oscillator.stop(context.currentTime + .2);
    node.gain.gain.setTargetAtTime(0, context.currentTime, .045);
  }
  ambient = null;
}

export function syncAmbient(isHome = !location.hash || /^#\/home(?:\/|$)/.test(location.hash)) {
  if (!isHome || context?.state !== 'running' || !soundEnabled() || document.hidden) {
    stopAmbient();
    return;
  }
  if (ambient) return;
  ambient = [73.42, 110, 146.83].map((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index === 1 ? -4 : 0;
    gain.gain.value = 0;
    oscillator.connect(gain).connect(master);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    oscillator.start();
    gain.gain.setTargetAtTime(.038 / (index + 1), context.currentTime, .28);
    return { oscillator, gain };
  });
}

export function playSound(kind) {
  if (context?.state !== 'running' || !soundEnabled() || document.hidden) return;
  const voices = {
    fracture: [[294, 158, .32, .13], [783, 625, .21, .037]],
    reassemble: [[440, 590, .31, .065], [660, 880, .4, .036]],
    menu: [[330, 510, .16, .048]],
    signal: [[220, 360, .45, .048], [450, 510, .28, .021]],
    hover: [[380, 420, .08, .01]]
  }[kind];
  if (!voices) return;
  const time = context.currentTime;
  for (const [from, to, duration, level] of voices) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.setValueAtTime(from, time);
    oscillator.frequency.exponentialRampToValueAtTime(to, time + duration);
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(level, time + .035);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    oscillator.connect(gain).connect(master);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    oscillator.start(time);
    oscillator.stop(time + duration + .02);
  }
}

document.addEventListener('visibilitychange', () => { updateGain(); syncAmbient(); });

