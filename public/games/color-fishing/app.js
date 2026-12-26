const game = document.getElementById("game");
const hooks = Array.from(document.querySelectorAll(".hook"));
const fish = Array.from(document.querySelectorAll(".fish"));
const dots = Array.from(document.querySelectorAll(".score-dots i"));
const levelLabel = document.getElementById("levelLabel");
const packButtons = Array.from(document.querySelectorAll(".pack-button"));
const wordPanel = document.getElementById("wordPanel");
const wordImage = document.getElementById("wordImage");
const replayButton = document.getElementById("replayButton");
const closeWordButton = document.getElementById("closeWordButton");
const soundButton = document.getElementById("soundButton");
const sparkLayer = document.getElementById("sparkLayer");

const wordBank = [
  "fish", "hook", "boat", "crab", "shell", "star", "wave", "sun",
  "moon", "ball", "apple", "banana", "cat", "dog", "bird", "duck",
  "frog", "turtle", "car", "bus", "tree", "flower", "book", "bag",
  "cup", "milk", "cake", "egg", "hat", "shoe", "hand", "nose"
];

const wordPacks = {
  all: { label: "All", words: wordBank },
  animals: { label: "Animals", words: ["fish", "crab", "cat", "dog", "bird", "duck", "frog", "turtle"] },
  food: { label: "Food", words: ["apple", "banana", "milk", "cake", "egg"] },
  nature: { label: "Nature", words: ["shell", "star", "wave", "sun", "moon", "tree", "flower"] },
  things: { label: "Things", words: ["hook", "ball", "book", "bag", "cup", "hat", "shoe", "hand", "nose"] },
  rides: { label: "Rides", words: ["boat", "car", "bus"] }
};

const wordThemes = {
  red: { bg1: "#fff7f8", bg2: "#ffe1e7", accent: "#ff4d63", dark: "#c81f3d" },
  green: { bg1: "#f8fff1", bg2: "#dff6ce", accent: "#65af34", dark: "#3f8f26" },
  purple: { bg1: "#fbf5ff", bg2: "#ead5ff", accent: "#a949ef", dark: "#7b35d8" },
  yellow: { bg1: "#fffdf0", bg2: "#fff0b5", accent: "#f0a200", dark: "#f49300" }
};

const fishBaseDirection = {
  red: 1,
  green: -1,
  purple: 1,
  yellow: -1
};

const noteFrequencies = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, C6: 1046.50
};

const musicMelody = [
  ["C5", 1], ["E5", 1], ["G5", 1], ["E5", 1],
  ["D5", 1], ["F5", 1], ["A5", 1], ["F5", 1],
  ["E5", 1], ["G5", 1], ["C6", 1], ["G5", 1],
  ["F5", 1], ["A5", 1], ["G5", 2],
  [null, 0.5],
  ["G5", 1], ["E5", 1], ["D5", 1], ["C5", 1],
  ["E5", 1], ["G5", 1], ["A5", 1], ["G5", 1],
  ["F5", 1], ["D5", 1], ["C5", 2],
  [null, 1]
];

const caught = new Set();
const recentWords = [];
const fishStates = [];
let currentPack = "all";
let level = 1;
let roundCompleteHandled = false;
let activeHook = null;
let activePointerId = null;
let startX = 0;
let startY = 0;
let startDragX = 0;
let startPull = 0;
let lastWord = "";
let lastVoiceColor = "yellow";
let hideWordTimer = 0;
let resetTimer = 0;
let audioContext = null;
let musicGain = null;
let musicTimer = 0;
let musicStep = 0;
let musicOn = false;
let musicUserMuted = false;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function easeInOut(value) {
  return value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2;
}

function activeWords() {
  return wordPacks[currentPack]?.words || wordBank;
}

function updatePackButtons() {
  packButtons.forEach(button => {
    const active = button.dataset.pack === currentPack;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updateLevel() {
  if (levelLabel) levelLabel.textContent = `L${level}`;
}

function levelSpeedMultiplier() {
  return 1 + Math.min(level - 1, 8) * 0.12;
}

function completeRoundIfReady() {
  if (caught.size < fish.length || roundCompleteHandled) return false;
  roundCompleteHandled = true;
  level = Math.min(level + 1, 9);
  updateLevel();
  return true;
}

function setWordPack(pack) {
  if (!wordPacks[pack] || pack === currentPack) return;
  currentPack = pack;
  level = 1;
  roundCompleteHandled = false;
  recentWords.length = 0;
  hideWord();
  updatePackButtons();
  updateLevel();
  resetRound();
}

function percentValue(element, name, fallback) {
  const raw = getComputedStyle(element).getPropertyValue(name).trim();
  if (!raw.endsWith("%")) return fallback;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function pullValue(hook) {
  return Number(hook.dataset.pull || 0);
}

function dragValue(hook) {
  return Number(hook.dataset.dragX || 0);
}

function setPull(hook, value, dragX = dragValue(hook), returning = false) {
  const maxPull = Math.max(160, game.clientHeight - 170);
  const maxDrag = Math.max(120, game.clientWidth * 0.38);
  const pull = clamp(value, 0, maxPull);
  const x = clamp(dragX, -maxDrag, maxDrag);
  const baseLine = pull + Math.min(120, Math.max(82, game.clientWidth * 0.07));
  const cordLength = Math.hypot(x, baseLine);
  const angle = Math.atan2(x, baseLine) * 180 / Math.PI;

  hook.dataset.pull = String(pull);
  hook.dataset.dragX = String(x);
  hook.style.setProperty("--pull", `${pull}px`);
  hook.style.setProperty("--drag-x", `${x}px`);
  hook.style.setProperty("--cord-length", `${cordLength}px`);
  hook.style.setProperty("--cord-angle", `${-angle}deg`);
  hook.classList.toggle("returning", returning);
}

function rectCenter(rect) {
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function tipPosition(hook) {
  return rectCenter(hook.querySelector(".hook-tip").getBoundingClientRect());
}

function nearestFish(hook) {
  const tip = tipPosition(hook);
  let best = null;

  for (const target of fish) {
    if (caught.has(target.dataset.color)) continue;
    const rect = target.getBoundingClientRect();
    const center = rectCenter(rect);
    const radius = Math.max(rect.width, rect.height) * 0.58;
    const d = distance(tip, center);
    const withinBox = tip.x >= rect.left - 28 && tip.x <= rect.right + 28 && tip.y >= rect.top - 30 && tip.y <= rect.bottom + 30;
    if ((d <= radius || withinBox) && (!best || d < best.distance)) {
      best = { target, distance: d };
    }
  }

  return best && best.target;
}

function fishHome(state) {
  return {
    x: game.clientWidth * state.homeXPct / 100,
    y: game.clientHeight * state.homeYPct / 100
  };
}

function fishSwimBounds(state) {
  const home = fishHome(state);
  const margin = Math.max(46, game.clientWidth * 0.05);
  const waterTop = Math.max(190, game.clientHeight * 0.25);
  const waterBottom = game.clientHeight * 0.9;
  const levelRange = 1 + Math.min(level - 1, 6) * 0.04;
  const radiusX = clamp(game.clientWidth * 0.14 * levelRange, 54, 210);
  const radiusY = clamp(game.clientHeight * 0.075 * levelRange, 34, 106);

  return {
    minX: -Math.min(radiusX, Math.max(0, home.x - margin)),
    maxX: Math.min(radiusX, Math.max(0, game.clientWidth - margin - home.x)),
    minY: -Math.min(radiusY, Math.max(0, home.y - waterTop)),
    maxY: Math.min(radiusY, Math.max(0, waterBottom - home.y))
  };
}

function pickFishTarget(state, now = performance.now()) {
  const bounds = fishSwimBounds(state);
  state.startX = state.x;
  state.startY = state.y;
  state.targetX = randomBetween(bounds.minX, bounds.maxX);
  state.targetY = randomBetween(bounds.minY, bounds.maxY);
  state.startedAt = now;
  state.duration = randomBetween(4200, 7800) / levelSpeedMultiplier();
  state.nextAt = state.startedAt + state.duration + randomBetween(250, 850);

  const deltaX = state.targetX - state.startX;
  if (Math.abs(deltaX) > 8) {
    state.face = (deltaX > 0 ? 1 : -1) / state.baseDirection;
  }
}

function applyFishState(state, now = performance.now()) {
  const bob = Math.sin((now + state.phase) / 520) * state.bobAmount;
  state.element.style.setProperty("--swim-x", `${state.x}px`);
  state.element.style.setProperty("--swim-y", `${state.y}px`);
  state.element.style.setProperty("--bob", `${bob}px`);
  state.element.style.setProperty("--face", String(state.face));
}

function resetFishState(state, now = performance.now()) {
  state.x = 0;
  state.y = 0;
  state.startX = 0;
  state.startY = 0;
  state.targetX = 0;
  state.targetY = 0;
  state.startedAt = now;
  state.duration = 1;
  state.nextAt = now;
  state.face = 1;
  applyFishState(state, now);
  pickFishTarget(state, now + randomBetween(100, 700));
}

function updateFishSwim(now = performance.now()) {
  for (const state of fishStates) {
    if (caught.has(state.color)) continue;
    if (now >= state.nextAt) pickFishTarget(state, now);

    const progress = clamp((now - state.startedAt) / state.duration, 0, 1);
    const eased = easeInOut(progress);
    state.x = state.startX + (state.targetX - state.startX) * eased;
    state.y = state.startY + (state.targetY - state.startY) * eased;
    applyFishState(state, now);
  }

  requestAnimationFrame(updateFishSwim);
}

function setupFishSwim() {
  fishStates.length = 0;
  fish.forEach((element, index) => {
    const color = element.dataset.color;
    const state = {
      element,
      color,
      homeXPct: percentValue(element, "--x", 50),
      homeYPct: percentValue(element, "--y", 60),
      baseDirection: fishBaseDirection[color] || 1,
      x: 0,
      y: 0,
      startX: 0,
      startY: 0,
      targetX: 0,
      targetY: 0,
      startedAt: performance.now(),
      duration: 1,
      nextAt: 0,
      face: 1,
      phase: index * 430 + Math.random() * 300,
      bobAmount: randomBetween(2.5, 5.5)
    };
    fishStates.push(state);
    resetFishState(state, performance.now() + index * 180);
  });
}

const SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
let audioSessionReady = false;
let mediaUnlocked = false;
let wordPlayTimer = 0;

function makeMediaEl(loop = false) {
  const el = document.createElement("audio");
  el.preload = "auto";
  el.loop = loop;
  el.setAttribute("playsinline", "");
  el.hidden = true;
  document.body.appendChild(el);
  return el;
}

const bgmAudio = makeMediaEl(true);
bgmAudio.src = "./assets/audio/bgm.mp3";
bgmAudio.volume = 0.30;

const wordAudio = makeMediaEl(false);
wordAudio.volume = 1.0;

const sfxAudio = makeMediaEl(false);
sfxAudio.volume = 0.65;

function ensureAudioSession() {
  if (audioSessionReady) return;
  try {
    if (navigator.audioSession) {
      navigator.audioSession.type = "playback";
      audioSessionReady = navigator.audioSession.type === "playback";
    }
  } catch {}
}

function primeMediaEl(el, preserveSrc = false) {
  try {
    if (preserveSrc) {
      const wasPlaying = !el.paused;
      if (wasPlaying) return;
      el.muted = false;
      return;
    }
    el.muted = false;
    el.src = SILENT_WAV;
    const p = el.play();
    if (p && p.then) p.then(() => { el.pause(); el.currentTime = 0; }).catch(() => {});
  } catch {}
}

function unlockMediaAudio() {
  ensureAudioSession();
  if (mediaUnlocked) return;
  mediaUnlocked = true;
  primeMediaEl(wordAudio, false);
  primeMediaEl(sfxAudio, false);
  primeMediaEl(bgmAudio, true);
}

function playSfx(name) {
  if (musicUserMuted && name === "bgm") return;
  try {
    ensureAudioSession();
    sfxAudio.src = `./assets/audio/${name}.mp3`;
    sfxAudio.muted = false;
    sfxAudio.currentTime = 0;
    const p = sfxAudio.play();
    if (p && p.catch) p.catch(() => {});
  } catch {}
}

function primeVoices() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
}

function speakFallback(word) {
  if (!word || !("speechSynthesis" in window)) return;
  const utter = () => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(item => item.lang && item.lang.toLowerCase().startsWith("en-us")) ||
      voices.find(item => item.lang && item.lang.toLowerCase().startsWith("en"));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  };
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      window.setTimeout(utter, 60);
    } else {
      utter();
    }
  } catch {}
}

function speak(word) {
  const target = (word || lastWord || "").trim().toLowerCase();
  if (!target) return;
  lastWord = target;
  ensureAudioSession();
  clearTimeout(wordPlayTimer);
  try {
    wordAudio.onerror = () => speakFallback(target);
    wordAudio.src = `./assets/audio/words/${encodeURIComponent(target)}.mp3`;
    wordAudio.muted = false;
    wordAudio.currentTime = 0;
    const p = wordAudio.play();
    if (p && p.catch) p.catch(() => speakFallback(target));
  } catch {
    speakFallback(target);
  }
}

function ensureAudio() {
  if (audioContext) return audioContext;
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) return null;
  audioContext = new AudioContextCtor();
  musicGain = audioContext.createGain();
  musicGain.gain.value = 0.24;
  musicGain.connect(audioContext.destination);
  return audioContext;
}

function playBell(freq, start, duration, gainValue = 0.12) {
  if (!audioContext || !musicGain || !freq) return;

  const osc = audioContext.createOscillator();
  const soft = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  osc.type = "triangle";
  soft.type = "sine";
  osc.frequency.setValueAtTime(freq, start);
  soft.frequency.setValueAtTime(freq * 2, start);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(filter);
  soft.connect(filter);
  filter.connect(gain);
  gain.connect(musicGain);

  osc.start(start);
  soft.start(start);
  osc.stop(start + duration + 0.05);
  soft.stop(start + duration + 0.05);
}

function playSoftDrum(start) {
  if (!audioContext || !musicGain) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(150, start);
  osc.frequency.exponentialRampToValueAtTime(90, start + 0.12);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.035, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
  osc.connect(gain);
  gain.connect(musicGain);
  osc.start(start);
  osc.stop(start + 0.2);
}

function scheduleMusicStep() {
  if (!musicOn || !audioContext) return;

  const beatMs = 310;
  const [note, beats] = musicMelody[musicStep % musicMelody.length];
  const now = audioContext.currentTime + 0.025;
  const duration = Math.max(0.16, beats * beatMs / 1000 * 0.78);

  if (note) {
    playBell(noteFrequencies[note], now, duration, 0.095);
    if (musicStep % 4 === 0) playBell(noteFrequencies.C4, now, 0.42, 0.035);
    if (musicStep % 4 === 2) playBell(noteFrequencies.G4, now, 0.42, 0.03);
  }
  if (musicStep % 8 === 0) playSoftDrum(now);

  musicStep += 1;
  musicTimer = window.setTimeout(scheduleMusicStep, beats * beatMs);
}

function startMusicWebAudioFallback() {
  const context = ensureAudio();
  if (!context) return;
  if (context.state === "suspended") context.resume().catch(() => {});
  clearTimeout(musicTimer);
  scheduleMusicStep();
}

function startMusic() {
  if (musicOn) return;
  ensureAudioSession();
  musicOn = true;
  musicUserMuted = false;
  soundButton.classList.add("music-on");
  soundButton.setAttribute("aria-pressed", "true");
  try {
    bgmAudio.muted = false;
    bgmAudio.volume = 0.30;
    const p = bgmAudio.play();
    if (p && p.catch) p.catch(() => {
      if (musicOn && !musicUserMuted) startMusicWebAudioFallback();
    });
  } catch {
    startMusicWebAudioFallback();
  }
}

function stopMusic(userMuted = true) {
  musicOn = false;
  musicUserMuted = userMuted;
  clearTimeout(musicTimer);
  try { bgmAudio.pause(); } catch {}
  soundButton.classList.remove("music-on");
  soundButton.setAttribute("aria-pressed", "false");
}

function toggleMusic() {
  if (musicOn) {
    stopMusic(true);
    return;
  }
  startMusic();
}

function pickWord() {
  const words = activeWords();
  const available = words.filter(word => !recentWords.includes(word));
  const pool = available.length ? available : words;
  const word = pool[Math.floor(Math.random() * pool.length)];
  recentWords.push(word);
  while (recentWords.length > Math.min(12, words.length)) recentWords.shift();
  return word;
}

function createWordIcon(word, theme) {
  const a = theme.accent;
  const d = theme.dark;
  const cream = "#fff8e5";
  const ink = "#23152a";

  switch (word) {
    case "fish":
      return `<g id="icon-fish"><ellipse cx="128" cy="160" rx="72" ry="48" fill="${a}"/><path d="M58 160 18 130v60Z" fill="${d}"/><circle cx="158" cy="143" r="16" fill="${cream}"/><circle cx="163" cy="143" r="8" fill="${ink}"/><path d="M104 178c22 12 48 11 68-2" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round" opacity=".35"/></g>`;
    case "hook":
      return `<g id="icon-hook"><path d="M128 46v126c0 42-62 42-62 0" fill="none" stroke="${a}" stroke-width="22" stroke-linecap="round"/><circle cx="128" cy="62" r="28" fill="none" stroke="${d}" stroke-width="12"/><path d="M66 172c0 24 20 44 44 44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/></g>`;
    case "boat":
      return `<g id="icon-boat"><path d="M62 170h146l-22 44H86Z" fill="${d}"/><path d="M124 58v104" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M132 66v88h74Z" fill="${a}"/><path d="M116 82v72H62Z" fill="#fff" opacity=".9"/><path d="M48 224c34 18 66 18 98 0 28 16 58 16 88 0" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round" opacity=".45"/></g>`;
    case "crab":
      return `<g id="icon-crab"><ellipse cx="128" cy="166" rx="58" ry="42" fill="${a}"/><circle cx="106" cy="142" r="10" fill="${cream}"/><circle cx="150" cy="142" r="10" fill="${cream}"/><circle cx="106" cy="142" r="5" fill="${ink}"/><circle cx="150" cy="142" r="5" fill="${ink}"/><path d="M70 145 38 114M186 145l32-31" stroke="${d}" stroke-width="12" stroke-linecap="round"/><circle cx="34" cy="108" r="18" fill="${a}"/><circle cx="222" cy="108" r="18" fill="${a}"/><path d="M76 196 46 220M104 205 86 234M152 205l18 29M180 196l30 24" stroke="${d}" stroke-width="9" stroke-linecap="round"/></g>`;
    case "shell":
      return `<g id="icon-shell"><path d="M58 205c10-78 48-126 70-126s60 48 70 126Z" fill="${a}"/><path d="M128 82v122M94 100l22 104M162 100l-22 104M70 148l52 56M186 148l-52 56" stroke="${d}" stroke-width="8" stroke-linecap="round" opacity=".42"/><path d="M50 204h156" stroke="${d}" stroke-width="12" stroke-linecap="round"/></g>`;
    case "star":
      return `<g id="icon-star"><path d="M128 48 151 111l66 2-52 40 19 64-56-37-56 37 19-64-52-40 66-2Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/><circle cx="106" cy="132" r="6" fill="#fff" opacity=".85"/><circle cx="152" cy="132" r="6" fill="#fff" opacity=".85"/></g>`;
    case "wave":
      return `<g id="icon-wave"><path d="M38 168c34-46 78-46 112 0 22 30 48 39 76 12-34 58-100 60-140 22-18-17-34-19-48-6Z" fill="${a}"/><path d="M42 216c32-22 58-22 90 0s58 22 90 0" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round" opacity=".45"/><path d="M74 160c26-20 52-17 78 10" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/></g>`;
    case "sun":
      return `<g id="icon-sun"><circle cx="128" cy="160" r="54" fill="${a}"/><g stroke="${d}" stroke-width="12" stroke-linecap="round"><path d="M128 60v26M128 234v26M28 160h26M202 160h26M58 90l18 18M180 212l18 18M198 90l-18 18M76 212l-18 18"/></g><circle cx="108" cy="148" r="7" fill="${ink}"/><circle cx="148" cy="148" r="7" fill="${ink}"/><path d="M108 174c14 14 30 14 44 0" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/></g>`;
    case "moon":
      return `<g id="icon-moon"><circle cx="132" cy="154" r="72" fill="${a}"/><circle cx="162" cy="128" r="72" fill="${theme.bg1}"/><circle cx="82" cy="94" r="8" fill="${d}" opacity=".45"/><circle cx="196" cy="214" r="7" fill="${d}" opacity=".45"/><circle cx="66" cy="202" r="5" fill="${d}" opacity=".32"/></g>`;
    case "ball":
      return `<g id="icon-ball"><circle cx="128" cy="160" r="70" fill="${a}" stroke="${d}" stroke-width="8"/><path d="M60 142c42 22 92 22 136 0M88 100c34 42 44 82 30 130M168 100c-34 42-44 82-30 130" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".78"/></g>`;
    case "apple":
      return `<g id="icon-apple"><path d="M130 108c34-28 84-2 78 54-7 66-52 82-78 58-26 24-71 8-78-58-6-56 44-82 78-54Z" fill="${a}"/><path d="M130 108c-2-26 14-44 34-58" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M150 68c28-6 46 8 50 30-27 6-46-6-50-30Z" fill="${d}" opacity=".75"/><circle cx="108" cy="152" r="8" fill="#fff" opacity=".75"/></g>`;
    case "banana":
      return `<g id="icon-banana"><path d="M50 114c34 86 108 120 168 42-24 70-112 104-178-18Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/><path d="M50 114 38 96M218 156l18-12" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M78 142c28 46 72 62 116 34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/></g>`;
    case "cat":
      return `<g id="icon-cat"><path d="M72 118 86 62l42 36 42-36 14 56c24 17 36 41 32 72-8 54-168 54-176 0-4-31 8-55 32-72Z" fill="${a}"/><circle cx="106" cy="152" r="8" fill="${ink}"/><circle cx="150" cy="152" r="8" fill="${ink}"/><path d="M128 168v14M104 190c18 12 30 12 48 0M82 172H42M88 188H48M174 172h40M168 188h40" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/></g>`;
    case "dog":
      return `<g id="icon-dog"><circle cx="128" cy="154" r="58" fill="${a}"/><ellipse cx="72" cy="142" rx="26" ry="48" fill="${d}"/><ellipse cx="184" cy="142" rx="26" ry="48" fill="${d}"/><circle cx="108" cy="146" r="8" fill="${ink}"/><circle cx="148" cy="146" r="8" fill="${ink}"/><ellipse cx="128" cy="170" rx="14" ry="10" fill="${ink}"/><path d="M104 190c18 16 30 16 48 0" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/></g>`;
    case "bird":
      return `<g id="icon-bird"><ellipse cx="128" cy="164" rx="66" ry="48" fill="${a}"/><path d="M176 150 222 128l-22 36Z" fill="${d}"/><circle cx="154" cy="144" r="8" fill="${ink}"/><path d="M96 164c22-34 52-34 72 2-28 24-56 24-72-2Z" fill="#fff" opacity=".6"/><path d="M106 214v22M144 214v22" stroke="${d}" stroke-width="8" stroke-linecap="round"/></g>`;
    case "duck":
      return `<g id="icon-duck"><ellipse cx="126" cy="172" rx="70" ry="44" fill="${a}"/><circle cx="88" cy="132" r="34" fill="${a}"/><path d="M42 132 12 120v24Z" fill="${d}"/><circle cx="98" cy="122" r="7" fill="${ink}"/><path d="M92 178c30 14 62 12 92-8" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/></g>`;
    case "frog":
      return `<g id="icon-frog"><ellipse cx="128" cy="168" rx="76" ry="52" fill="${a}"/><circle cx="92" cy="118" r="24" fill="${a}"/><circle cx="164" cy="118" r="24" fill="${a}"/><circle cx="92" cy="118" r="10" fill="${cream}"/><circle cx="164" cy="118" r="10" fill="${cream}"/><circle cx="92" cy="118" r="5" fill="${ink}"/><circle cx="164" cy="118" r="5" fill="${ink}"/><path d="M92 178c24 20 48 20 72 0" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/></g>`;
    case "turtle":
      return `<g id="icon-turtle"><ellipse cx="130" cy="164" rx="70" ry="48" fill="${a}"/><path d="M84 164c18-34 74-34 92 0-18 36-74 36-92 0Z" fill="${d}" opacity=".35"/><circle cx="204" cy="152" r="22" fill="${a}"/><circle cx="212" cy="146" r="5" fill="${ink}"/><circle cx="78" cy="120" r="15" fill="${d}" opacity=".65"/><circle cx="78" cy="208" r="15" fill="${d}" opacity=".65"/><circle cx="164" cy="120" r="15" fill="${d}" opacity=".65"/><circle cx="164" cy="208" r="15" fill="${d}" opacity=".65"/></g>`;
    case "car":
      return `<g id="icon-car"><path d="M54 166h24l24-38h62l28 38h16c16 0 26 12 26 28v20H30v-20c0-16 10-28 24-28Z" fill="${a}"/><path d="M106 140h52l18 26H88Z" fill="#fff" opacity=".72"/><circle cx="78" cy="214" r="18" fill="${d}"/><circle cx="184" cy="214" r="18" fill="${d}"/></g>`;
    case "bus":
      return `<g id="icon-bus"><rect x="42" y="98" width="176" height="118" rx="18" fill="${a}"/><rect x="62" y="120" width="42" height="38" rx="6" fill="#fff" opacity=".75"/><rect x="114" y="120" width="42" height="38" rx="6" fill="#fff" opacity=".75"/><rect x="166" y="120" width="32" height="38" rx="6" fill="#fff" opacity=".75"/><circle cx="82" cy="218" r="16" fill="${d}"/><circle cx="178" cy="218" r="16" fill="${d}"/><path d="M54 178h152" stroke="${d}" stroke-width="8" stroke-linecap="round" opacity=".35"/></g>`;
    case "tree":
      return `<g id="icon-tree"><rect x="116" y="150" width="28" height="76" rx="8" fill="${d}"/><circle cx="104" cy="132" r="40" fill="${a}"/><circle cx="150" cy="126" r="46" fill="${a}"/><circle cx="128" cy="88" r="38" fill="${a}"/><circle cx="86" cy="160" r="30" fill="${a}"/><circle cx="176" cy="162" r="32" fill="${a}"/></g>`;
    case "flower":
      return `<g id="icon-flower"><path d="M128 172v66" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M128 204c-34-8-50-24-58-52 32 2 54 16 58 52Z" fill="${a}" opacity=".55"/><g fill="${a}"><ellipse cx="128" cy="112" rx="22" ry="46"/><ellipse cx="128" cy="180" rx="22" ry="46"/><ellipse cx="94" cy="146" rx="46" ry="22"/><ellipse cx="162" cy="146" rx="46" ry="22"/></g><circle cx="128" cy="146" r="24" fill="${d}"/></g>`;
    case "book":
      return `<g id="icon-book"><path d="M42 84c34-10 58-2 86 18v128c-28-20-52-28-86-18Z" fill="${a}"/><path d="M214 84c-34-10-58-2-86 18v128c28-20 52-28 86-18Z" fill="#fff" opacity=".85"/><path d="M128 102v128M62 126h42M62 154h42M154 126h42M154 154h42" stroke="${d}" stroke-width="7" stroke-linecap="round" opacity=".45"/></g>`;
    case "bag":
      return `<g id="icon-bag"><rect x="62" y="116" width="132" height="108" rx="18" fill="${a}"/><path d="M92 118c0-44 72-44 72 0" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/><circle cx="96" cy="146" r="6" fill="${d}"/><circle cx="160" cy="146" r="6" fill="${d}"/></g>`;
    case "cup":
      return `<g id="icon-cup"><path d="M70 104h110l-12 104c-2 18-16 28-34 28H116c-18 0-32-10-34-28Z" fill="${a}"/><path d="M178 134h18c24 0 24 48-4 48h-18" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/><path d="M64 238h132" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M94 78c-10 16-10 28 0 42M128 72c-10 16-10 28 0 42M162 78c-10 16-10 28 0 42" stroke="${d}" stroke-width="7" stroke-linecap="round" opacity=".42"/></g>`;
    case "milk":
      return `<g id="icon-milk"><path d="M82 90 116 54h74v170H70V112Z" fill="${a}"/><path d="M82 90h108M116 54v58" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round" opacity=".45"/><rect x="92" y="132" width="76" height="50" rx="10" fill="#fff" opacity=".8"/><text x="130" y="166" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="22" font-weight="900" fill="${d}">MILK</text></g>`;
    case "cake":
      return `<g id="icon-cake"><rect x="58" y="150" width="142" height="76" rx="14" fill="${a}"/><path d="M58 172c26 20 44-20 70 0s44-20 72 0v-22H58Z" fill="#fff" opacity=".82"/><path d="M128 84v46" stroke="${d}" stroke-width="8" stroke-linecap="round"/><path d="M128 62c14 16 14 28 0 38-14-10-14-22 0-38Z" fill="${a}"/><circle cx="88" cy="194" r="8" fill="${d}" opacity=".45"/><circle cx="132" cy="198" r="8" fill="${d}" opacity=".45"/><circle cx="172" cy="190" r="8" fill="${d}" opacity=".45"/></g>`;
    case "egg":
      return `<g id="icon-egg"><path d="M128 58c48 0 78 66 78 112 0 44-34 72-78 72s-78-28-78-72c0-46 30-112 78-112Z" fill="${cream}" stroke="${d}" stroke-width="8"/><circle cx="128" cy="172" r="34" fill="${a}"/><circle cx="104" cy="116" r="8" fill="#fff" opacity=".9"/></g>`;
    case "hat":
      return `<g id="icon-hat"><path d="M78 158c8-58 92-58 100 0Z" fill="${a}"/><path d="M36 174c44-20 136-20 184 0 8 4 8 24-4 28-52 14-124 14-176 0-12-4-12-24-4-28Z" fill="${d}"/><path d="M90 158h76" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".65"/></g>`;
    case "shoe":
      return `<g id="icon-shoe"><path d="M52 172c48 10 72-20 96-50 20 32 42 50 76 54 10 26-6 48-42 48H62c-28 0-38-34-10-52Z" fill="${a}"/><path d="M46 214h170" stroke="${d}" stroke-width="12" stroke-linecap="round"/><path d="M118 142h42M104 160h44" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".78"/></g>`;
    case "hand":
      return `<g id="icon-hand"><path d="M92 154V86c0-18 26-18 26 0v54-66c0-18 28-18 28 0v66-54c0-18 26-18 26 0v78l12-20c10-16 34-4 26 14l-36 70c-10 18-26 28-48 28h-8c-38 0-62-28-62-68v-34c0-18 36-18 36 0Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/></g>`;
    case "nose":
      return `<g id="icon-nose"><path d="M130 74c-8 40-14 70-34 104-14 24 2 48 34 42" fill="none" stroke="${a}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 218c24 10 52 0 62-22" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><circle cx="132" cy="198" r="6" fill="${d}"/><circle cx="158" cy="198" r="6" fill="${d}"/></g>`;
    default:
      return `<g id="icon-word"><circle cx="128" cy="160" r="74" fill="${a}" opacity=".22"/><circle cx="128" cy="160" r="52" fill="${a}"/><path d="M76 160c22-34 58-50 100-38v76c-42 12-78-4-100-38Z" fill="${a}"/><path d="M176 160l48-34-15 34 15 34Z" fill="${d}"/><circle cx="104" cy="144" r="14" fill="${cream}"/><circle cx="108" cy="144" r="8" fill="${ink}"/></g>`;
  }
}

function createWordImage(word, color) {
  const theme = wordThemes[color] || wordThemes.yellow;
  const title = word.toUpperCase();
  const fontSize = title.length > 7 ? 76 : title.length > 5 ? 92 : 110;
  const icon = createWordIcon(word, theme);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" role="img" aria-label="${word}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${theme.bg1}"/>
      <stop offset="1" stop-color="${theme.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="720" height="320" rx="48" fill="url(#bg)"/>
  ${icon}
  <circle cx="254" cy="75" r="13" fill="#fff" opacity="0.85"/>
  <circle cx="286" cy="105" r="9" fill="#fff" opacity="0.72"/>
  <text x="280" y="205" font-family="Arial Rounded MT Bold, Nunito, Arial, sans-serif" font-size="${fontSize}" font-weight="900" letter-spacing="0" fill="${theme.accent}">${title}</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function updateScore() {
  dots.forEach((dot, index) => dot.classList.toggle("done", index < caught.size));
}

function showWord(word, color) {
  clearTimeout(hideWordTimer);
  clearTimeout(resetTimer);
  lastWord = word;
  lastVoiceColor = color;
  wordPanel.hidden = false;
  wordImage.src = createWordImage(word, color);
  wordImage.alt = word;
  wordPanel.dataset.color = color;
  requestAnimationFrame(() => wordPanel.classList.add("show"));
  clearTimeout(wordPlayTimer);
  wordPlayTimer = window.setTimeout(() => speak(word), 180);

  hideWordTimer = window.setTimeout(() => {
    hideWord();
    if (caught.size >= fish.length) {
      completeRoundIfReady();
      resetTimer = window.setTimeout(resetRound, 260);
    }
  }, caught.size >= fish.length ? 3600 : 2800);
}

function hideWord() {
  clearTimeout(hideWordTimer);
  wordPanel.classList.remove("show");
  window.setTimeout(() => {
    if (!wordPanel.classList.contains("show")) wordPanel.hidden = true;
  }, 190);
}

function sparkleAt(element, color) {
  const rect = element.getBoundingClientRect();
  const center = rectCenter(rect);
  const palette = {
    red: ["#ff4d63", "#ff9a5f", "#fff"],
    green: ["#98d873", "#d8f2b6", "#fff"],
    purple: ["#a949ef", "#d897ff", "#fff"],
    yellow: ["#ffbd19", "#fff1a5", "#fff"]
  }[color] || ["#fff"];

  for (let i = 0; i < 14; i += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${center.x}px`;
    spark.style.top = `${center.y}px`;
    spark.style.background = palette[i % palette.length];
    spark.style.setProperty("--dx", `${Math.cos(i * 0.85) * (54 + i * 2)}px`);
    spark.style.setProperty("--dy", `${Math.sin(i * 0.85) * (42 + i * 2)}px`);
    sparkLayer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }
}

function resetRound() {
  clearTimeout(resetTimer);
  roundCompleteHandled = false;
  caught.clear();
  fish.forEach(target => {
    target.classList.remove("caught");
  });
  fishStates.forEach(state => resetFishState(state));
  hooks.forEach(hook => {
    hook.classList.remove("done", "success", "miss", "dragging", "returning");
    setPull(hook, 0, 0, false);
  });
  document.body.classList.remove("dragging-hook");
  updateScore();
}

function markSuccess(hook, target) {
  const color = target.dataset.color;
  const word = pickWord();
  caught.add(color);
  target.classList.add("caught");
  hook.classList.add("success", "done");
  sparkleAt(target, color);
  playSfx("catch");
  updateScore();
  showWord(word, color);

  window.setTimeout(() => {
    setPull(hook, 0, 0, true);
    hook.classList.remove("success");
  }, 620);
}

function markMiss(hook) {
  playSfx("miss");
  hook.classList.add("miss");
  window.setTimeout(() => hook.classList.remove("miss"), 320);
}

function finishDrag(hook) {
  const target = nearestFish(hook);

  if (target && target.dataset.color === hook.dataset.color) {
    markSuccess(hook, target);
    return;
  }

  if (target) markMiss(hook);
  setPull(hook, 0, 0, true);
}

function beginDrag(hook, point, pointerId = null) {
  if (hook.classList.contains("done")) return;
  unlockMediaAudio();
  primeVoices();
  if (!musicOn && !musicUserMuted) startMusic();
  hideWord();
  activeHook = hook;
  activePointerId = pointerId;
  startX = point.x;
  startY = point.y;
  startDragX = dragValue(hook);
  startPull = pullValue(hook);
  hook.classList.remove("returning");
  hook.classList.add("dragging");
  document.body.classList.add("dragging-hook");
}

function moveDrag(point) {
  if (!activeHook) return;
  const dx = point.x - startX;
  const dy = point.y - startY;
  setPull(activeHook, startPull + dy, startDragX + dx, false);
}

function endDrag() {
  if (!activeHook) return;
  const hook = activeHook;
  activeHook = null;
  activePointerId = null;
  hook.classList.remove("dragging");
  document.body.classList.remove("dragging-hook");
  finishDrag(hook);
}

function pointFromTouchEvent(event) {
  const touch = event.touches[0] || event.changedTouches[0];
  return touch ? { x: touch.clientX, y: touch.clientY } : null;
}

function onPointerDown(event) {
  if (event.button !== undefined && event.button !== 0) return;
  const hook = event.currentTarget;
  beginDrag(hook, { x: event.clientX, y: event.clientY }, event.pointerId);
  try {
    hook.setPointerCapture?.(event.pointerId);
  } catch {
    activePointerId = event.pointerId;
  }
  event.preventDefault();
}

function onPointerMove(event) {
  if (!activeHook) return;
  if (activePointerId !== null && event.pointerId !== activePointerId) return;
  moveDrag({ x: event.clientX, y: event.clientY });
  event.preventDefault();
}

function onPointerUp(event) {
  if (!activeHook) return;
  if (activePointerId !== null && event.pointerId !== activePointerId) return;
  try {
    if (event.currentTarget?.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  } catch {}
  endDrag();
  event.preventDefault();
}

function onTouchStart(event) {
  if (activeHook || event.touches.length !== 1) return;
  const hook = event.currentTarget;
  const point = pointFromTouchEvent(event);
  if (!point) return;
  beginDrag(hook, point, null);
  event.preventDefault();
}

function onTouchMove(event) {
  if (!activeHook) return;
  const point = pointFromTouchEvent(event);
  if (!point) return;
  moveDrag(point);
  event.preventDefault();
}

function onTouchEnd(event) {
  if (!activeHook) return;
  endDrag();
  event.preventDefault();
}

function onMouseDown(event) {
  if (window.PointerEvent || event.button !== 0 || activeHook) return;
  beginDrag(event.currentTarget, { x: event.clientX, y: event.clientY }, null);
  event.preventDefault();
}

function onMouseMove(event) {
  if (window.PointerEvent || !activeHook) return;
  moveDrag({ x: event.clientX, y: event.clientY });
  event.preventDefault();
}

function onMouseUp(event) {
  if (window.PointerEvent || !activeHook) return;
  endDrag();
  event.preventDefault();
}

hooks.forEach(hook => {
  setPull(hook, 0, 0);
  hook.addEventListener("pointerdown", onPointerDown);
  hook.addEventListener("touchstart", onTouchStart, { passive: false });
  hook.addEventListener("mousedown", onMouseDown);
});

window.addEventListener("pointermove", onPointerMove, { passive: false });
window.addEventListener("pointerup", onPointerUp, { passive: false });
window.addEventListener("pointercancel", onPointerUp, { passive: false });
window.addEventListener("touchmove", onTouchMove, { passive: false });
window.addEventListener("touchend", onTouchEnd, { passive: false });
window.addEventListener("touchcancel", onTouchEnd, { passive: false });
window.addEventListener("mousemove", onMouseMove);
window.addEventListener("mouseup", onMouseUp);

document.addEventListener("touchstart", () => { unlockMediaAudio(); }, { capture: true, passive: true });
document.addEventListener("pointerdown", () => { unlockMediaAudio(); }, { capture: true, passive: true });

soundButton.addEventListener("click", () => { unlockMediaAudio(); toggleMusic(); });

packButtons.forEach(button => {
  button.addEventListener("click", () => { unlockMediaAudio(); setWordPack(button.dataset.pack); });
});

replayButton.addEventListener("click", () => { unlockMediaAudio(); speak(lastWord); });
closeWordButton.addEventListener("click", () => {
  const shouldReset = caught.size >= fish.length;
  hideWord();
  if (shouldReset) {
    completeRoundIfReady();
    resetTimer = window.setTimeout(resetRound, 220);
  }
});

window.addEventListener("resize", () => {
  hooks.forEach(hook => setPull(hook, pullValue(hook), dragValue(hook)));
  fishStates.forEach(state => {
    state.homeXPct = percentValue(state.element, "--x", state.homeXPct);
    state.homeYPct = percentValue(state.element, "--y", state.homeYPct);
    resetFishState(state);
  });
});

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener?.("voiceschanged", primeVoices);
}

updatePackButtons();
updateLevel();
updateScore();
setupFishSwim();
requestAnimationFrame(updateFishSwim);
