const game = document.getElementById("game");
const hooksContainer = document.getElementById("hooks");
const fishLayer = document.getElementById("fishLayer");
const scoreDotsEl = document.getElementById("scoreDots");
const levelButton = document.getElementById("levelButton");
const levelLabel = document.getElementById("levelLabel");
const levelPanel = document.getElementById("levelPanel");
const levelGrid = document.getElementById("levelGrid");
const closeLevelButton = document.getElementById("closeLevelButton");
const prevLevelBtn = document.getElementById("prevLevelBtn");
const nextLevelBtn = document.getElementById("nextLevelBtn");
const jumpLastLevelBtn = document.getElementById("jumpLastLevelBtn");
const packButtons = Array.from(document.querySelectorAll(".pack-button"));
const wordPanel = document.getElementById("wordPanel");
const wordImage = document.getElementById("wordImage");
const replayButton = document.getElementById("replayButton");
const closeWordButton = document.getElementById("closeWordButton");
const soundButton = document.getElementById("soundButton");
const themeButton = document.getElementById("themeButton");
const albumButton = document.getElementById("albumButton");
const albumCount = document.getElementById("albumCount");
const albumPanel = document.getElementById("albumPanel");
const albumHint = document.getElementById("albumHint");
const closeAlbumButton = document.getElementById("closeAlbumButton");
const stickerGrid = document.getElementById("stickerGrid");
const celebrateBanner = document.getElementById("celebrateBanner");
const celebrateSticker = document.getElementById("celebrateSticker");
const celebrateTitle = document.getElementById("celebrateTitle");
const celebrateSub = document.getElementById("celebrateSub");
const sparkLayer = document.getElementById("sparkLayer");

const THEME_KEY = "color-fishing:theme:v1";
const STICKERS_KEY = "color-fishing:stickers:v1";
const PROGRESS_KEY = "color-fishing:progress:v1";
const MAX_LEVEL = 9;
const OCEAN_THEMES = ["sunny", "sunset", "starry", "lagoon"];
const THEME_SWATCH = { sunny: "#6ccae2", sunset: "#ff9e8e", starry: "#2d4c84", lagoon: "#45cfb9" };

const COLOR_CATALOG = {
  red: {
    id: "red", label: "RED", zh: "红色", hookFill: "#ff4d63",
    fish: "#f23643", fishDark: "#bc1430", fishAccent: "#ff8559",
    shape: "tropical", baseDirection: 1, scale: 1.04,
    theme: { bg1: "#fff6f7", bg2: "#ffdbe2", accent: "#ff4d63", dark: "#c81f3d" },
    sparkle: ["#ff4d63", "#ff9a5f", "#fff"]
  },
  yellow: {
    id: "yellow", label: "YELLOW", zh: "黄色", hookFill: "#ffbd19",
    fish: "#ffba14", fishDark: "#e68a00", fishAccent: "#fff2a6",
    shape: "puffer", baseDirection: -1, scale: 1.02,
    theme: { bg1: "#fffdf0", bg2: "#ffefb0", accent: "#e89b00", dark: "#c77400" },
    sparkle: ["#ffbd19", "#fff1a5", "#fff"]
  },
  green: {
    id: "green", label: "GREEN", zh: "绿色", hookFill: "#84d45b",
    fish: "#8ad45b", fishDark: "#53a329", fishAccent: "#d8f5bf",
    shape: "round", baseDirection: -1, scale: 1.08,
    theme: { bg1: "#f6fff0", bg2: "#d8f5c4", accent: "#58a82b", dark: "#3a7d1e" },
    sparkle: ["#8ad45b", "#d8f5bf", "#fff"]
  },
  purple: {
    id: "purple", label: "PURPLE", zh: "紫色", hookFill: "#a949ef",
    fish: "#b261ef", fishDark: "#7b35d8", fishAccent: "#e0b3ff",
    shape: "bicolor", baseDirection: 1, scale: 0.98,
    theme: { bg1: "#fbf5ff", bg2: "#e9d4ff", accent: "#9e3ee8", dark: "#6f2bc9" },
    sparkle: ["#a949ef", "#d897ff", "#fff"]
  },
  blue: {
    id: "blue", label: "BLUE", zh: "蓝色", hookFill: "#2da4f4",
    fish: "#2899ec", fishDark: "#1466b8", fishAccent: "#b8e4ff",
    shape: "whale", baseDirection: 1, scale: 1.12,
    theme: { bg1: "#f2faff", bg2: "#d1ecff", accent: "#1e88e5", dark: "#0f5cb3" },
    sparkle: ["#2da4f4", "#a8e1ff", "#fff"]
  },
  orange: {
    id: "orange", label: "ORANGE", zh: "橙色", hookFill: "#ff8426",
    fish: "#ff8426", fishDark: "#d65a09", fishAccent: "#ffe2bf",
    shape: "clown", baseDirection: 1, scale: 1.02,
    theme: { bg1: "#fff8f0", bg2: "#ffe0bd", accent: "#f26b0d", dark: "#bf4c00" },
    sparkle: ["#ff8426", "#ffd29d", "#fff"]
  },
  pink: {
    id: "pink", label: "PINK", zh: "粉色", hookFill: "#ff6eb4",
    fish: "#ff72b8", fishDark: "#d63b88", fishAccent: "#ffd6ec",
    shape: "angel", baseDirection: 1, scale: 1.02,
    theme: { bg1: "#fff5fa", bg2: "#ffd6eb", accent: "#eb4899", dark: "#bd226e" },
    sparkle: ["#ff72b8", "#ffc4e4", "#fff"]
  },
  brown: {
    id: "brown", label: "BROWN", zh: "棕色", hookFill: "#a46a3f",
    fish: "#ab6f44", fishDark: "#704224", fishAccent: "#f0d3b6",
    shape: "bream", baseDirection: 1, scale: 1.0,
    theme: { bg1: "#fbf7f2", bg2: "#ebd8c5", accent: "#945a30", dark: "#693b1c" },
    sparkle: ["#c28557", "#f0d3b6", "#fff"]
  },
  white: {
    id: "white", label: "WHITE", zh: "白色", hookFill: "#f8fafc",
    fish: "#ffffff", fishDark: "#cbd5e1", fishAccent: "#bae6fd",
    shape: "pearl", baseDirection: 1, scale: 1.02,
    theme: { bg1: "#f8fafc", bg2: "#e2e8f0", accent: "#475569", dark: "#334155" },
    sparkle: ["#ffffff", "#bae6fd", "#fef08a"]
  },
  black: {
    id: "black", label: "BLACK", zh: "黑色", hookFill: "#222b3a",
    fish: "#1f2937", fishDark: "#0f172a", fishAccent: "#f8fafc",
    shape: "orca", baseDirection: 1, scale: 1.04,
    theme: { bg1: "#f1f5f9", bg2: "#cbd5e1", accent: "#1f2937", dark: "#0f172a" },
    sparkle: ["#334155", "#fde047", "#ffffff"]
  }
};

const ALL_COLOR_IDS = Object.keys(COLOR_CATALOG);

const RAINBOW_META = {
  id: "rainbow", label: "RAINBOW", zh: "彩虹",
  theme: { bg1: "#fff8fc", bg2: "#fef0c7", accent: "#e0489e", dark: "#7b35d8" },
  sparkle: ["#ff5f6d", "#ffc371", "#ffe95c", "#6be585", "#4facfe", "#a949ef", "#fff"]
};

const colorWords = [...ALL_COLOR_IDS];
const wordBank = [
  "fish", "hook", "boat", "crab", "shell", "star", "wave", "sun",
  "moon", "ball", "apple", "banana", "cat", "dog", "bird", "duck",
  "frog", "turtle", "car", "bus", "tree", "flower", "book", "bag",
  "cup", "milk", "cake", "egg", "hat", "shoe", "hand", "nose",
  "whale", "octopus", "dolphin", "shark", "grape", "cookie",
  "strawberry", "watermelon", "cloud", "train", "plane", "rocket",
  ...colorWords
];

const wordPacks = {
  all: { label: "All", words: wordBank },
  colors: { label: "Colors", words: colorWords },
  animals: { label: "Animals", words: ["fish", "crab", "whale", "octopus", "dolphin", "shark", "cat", "dog", "bird", "duck", "frog", "turtle"] },
  food: { label: "Food", words: ["apple", "banana", "grape", "strawberry", "watermelon", "cookie", "milk", "cake", "egg"] },
  nature: { label: "Nature", words: ["shell", "star", "wave", "sun", "moon", "cloud", "tree", "flower", "rainbow"] },
  things: { label: "Things", words: ["hook", "ball", "book", "bag", "cup", "hat", "shoe", "hand", "nose"] },
  rides: { label: "Rides", words: ["boat", "car", "bus", "train", "plane", "rocket"] }
};

const STICKERS = [
  { id: "starfish", name: "小海星", color: "#ff8c42", dark: "#d95d16" },
  { id: "crab", name: "红螃蟹", color: "#ff4d63", dark: "#c81f3d" },
  { id: "whale", name: "蓝鲸鱼", color: "#2899ec", dark: "#1466b8" },
  { id: "octopus", name: "紫章鱼", color: "#a949ef", dark: "#6f2bc9" },
  { id: "turtle", name: "绿海龟", color: "#58b847", dark: "#327a26" },
  { id: "clownfish", name: "小丑鱼", color: "#ff8426", dark: "#c75208" },
  { id: "pearl", name: "珍珠贝", color: "#ff99c8", dark: "#d65d94" },
  { id: "dolphin", name: "海豚宝", color: "#3ec1d3", dark: "#1f8a99" },
  { id: "sunfish", name: "金河豚", color: "#ffbe26", dark: "#d68400" },
  { id: "rainbowfish", name: "彩虹王", color: "#ff6eb4", dark: "#7b35d8" }
];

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

let hooks = [];
let fish = [];
let dots = [];
let activeColors = [];
let colorQueue = [];
const caught = new Set();
let bonusCaught = false;
const recentWords = [];
const fishStates = [];
let currentPack = "all";
let level = 1;
let roundCompleteHandled = false;
let activeHook = null;
let activePointerId = null;
let activeCaptureEl = null;
let matchedFishEl = null;
let autoBiteTimer = 0;
let autoBiteTarget = null;
let autoBiteGeneration = 0;
let roundGeneration = 0;
let wordShowRaf = 0;
let wordDelayTimer = 0;
let speechFallbackTimer = 0;
let wordRequestId = 0;
let stickerSvgSeq = 0;
const hookReturnTimers = new Map();
const hookReturnRafs = new Map();
const hookGestureIds = new WeakMap();
let startX = 0;
let startY = 0;
let startDragX = 0;
let startPull = 0;
let lastWord = "";
let lastVoiceColor = "yellow";
let hideWordTimer = 0;
let resetTimer = 0;
let celebrateTimer = 0;
let lastFrameTime = performance.now();
let audioContext = null;
let musicGain = null;
let musicTimer = 0;
let musicStep = 0;
let musicOn = false;
let musicUserMuted = false;
let userPickedTheme = false;
let currentTheme = "sunny";

const unlockedStickers = new Set();
const clearedLevels = new Set();
try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (OCEAN_THEMES.includes(savedTheme)) {
    currentTheme = savedTheme;
    userPickedTheme = true;
  }
  const savedStickers = JSON.parse(localStorage.getItem(STICKERS_KEY) || "[]");
  if (Array.isArray(savedStickers)) {
    savedStickers.filter(id => STICKERS.some(s => s.id === id)).forEach(id => unlockedStickers.add(id));
  }
  const savedProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
  if (savedProgress && typeof savedProgress === "object") {
    const lv = Number(savedProgress.lastLevel);
    if (Number.isInteger(lv) && lv >= 1 && lv <= MAX_LEVEL) level = lv;
    if (Array.isArray(savedProgress.clearedLevels)) {
      savedProgress.clearedLevels
        .filter(n => Number.isInteger(n) && n >= 1 && n <= MAX_LEVEL)
        .forEach(n => clearedLevels.add(n));
    }
  }
  if (!userPickedTheme) {
    currentTheme = OCEAN_THEMES[(level - 1) % OCEAN_THEMES.length];
  }
} catch {}

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({
      lastLevel: level,
      clearedLevels: [...clearedLevels].sort((a, b) => a - b)
    }));
  } catch {}
}

function renderLevelGrid() {
  if (!levelGrid) return;
  const rows = [];
  for (let lv = 1; lv <= MAX_LEVEL; lv += 1) {
    const hooksCount = lv === 1 ? 4 : lv === 2 ? 5 : 6;
    const desc = lv === 1 ? "4色鱼" : `${hooksCount}色+彩虹`;
    const theme = OCEAN_THEMES[(lv - 1) % OCEAN_THEMES.length];
    const isCurrent = lv === level;
    const isCleared = clearedLevels.has(lv);
    rows.push(`<button class="level-slot${isCleared ? " cleared" : ""}${isCurrent ? " current" : ""}" type="button" data-level="${lv}" aria-pressed="${isCurrent}">
      ${isCleared ? '<span class="level-slot-badge" aria-label="已通关">⭐</span>' : ""}
      <span class="level-theme-dot" style="background:${THEME_SWATCH[theme]};"></span>
      <span class="level-slot-num">L${lv}</span>
      <span class="level-slot-meta">${desc}</span>
    </button>`);
  }
  levelGrid.innerHTML = rows.join("");
}

function selectLevel(targetLevel) {
  const nextLv = clamp(Math.round(Number(targetLevel) || 1), 1, MAX_LEVEL);
  cancelDrag(false);
  hideWord();
  hideCelebrateBanner();
  level = nextLv;
  saveProgress();
  if (!userPickedTheme) {
    applyTheme(OCEAN_THEMES[(level - 1) % OCEAN_THEMES.length]);
  }
  if (levelPanel) levelPanel.hidden = true;
  updateLevel();
  renderLevelGrid();
  resetRound();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function easeInOut(value) {
  return value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function applyTheme(theme) {
  currentTheme = OCEAN_THEMES.includes(theme) ? theme : "sunny";
  game.dataset.theme = currentTheme;
}

function cycleTheme() {
  userPickedTheme = true;
  const nextIdx = (OCEAN_THEMES.indexOf(currentTheme) + 1) % OCEAN_THEMES.length;
  applyTheme(OCEAN_THEMES[nextIdx]);
  try { localStorage.setItem(THEME_KEY, currentTheme); } catch {}
  playSfx("bonus");
}

function stickerSvg(sticker) {
  const c = sticker.color;
  const d = sticker.dark;
  switch (sticker.id) {
    case "starfish":
      return `<svg viewBox="0 0 80 80"><path d="M40 8 49 29l23 1-17 15 5 23-20-12-20 12 5-23-17-15 23-1Z" fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="33" cy="39" r="3.2" fill="#3a2114"/><circle cx="47" cy="39" r="3.2" fill="#3a2114"/><path d="M35 46q5 4 10 0" fill="none" stroke="#3a2114" stroke-width="2.5" stroke-linecap="round"/></svg>`;
    case "crab":
      return `<svg viewBox="0 0 80 80"><path d="M22 36 10 22M58 36 70 22" stroke="${d}" stroke-width="6" stroke-linecap="round"/><circle cx="10" cy="20" r="8" fill="${c}"/><circle cx="70" cy="20" r="8" fill="${c}"/><ellipse cx="40" cy="46" rx="22" ry="15" fill="${c}" stroke="#fff" stroke-width="3"/><circle cx="32" cy="41" r="3.2" fill="#fff"/><circle cx="48" cy="41" r="3.2" fill="#fff"/><circle cx="32" cy="41" r="1.8" fill="#23152a"/><circle cx="48" cy="41" r="1.8" fill="#23152a"/></svg>`;
    case "whale":
      return `<svg viewBox="0 0 80 80"><ellipse cx="42" cy="46" rx="24" ry="16" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M20 46 8 34v24Z" fill="${d}"/><path d="M26 56q16 9 34 0" fill="#dff3ff"/><circle cx="52" cy="42" r="3.5" fill="#fff"/><circle cx="53" cy="42" r="1.8" fill="#1b1429"/><circle cx="44" cy="22" r="4" fill="#fff"/><circle cx="52" cy="20" r="3" fill="#fff"/></svg>`;
    case "octopus":
      return `<svg viewBox="0 0 80 80"><g stroke="${d}" stroke-width="7" stroke-linecap="round"><path d="M24 54q-6 12-12 10"/><path d="M33 56q-2 13-6 15"/><path d="M47 56q2 13 6 15"/><path d="M56 54q6 12 12 10"/></g><circle cx="40" cy="36" r="20" fill="${c}" stroke="#fff" stroke-width="3"/><circle cx="33" cy="36" r="3.5" fill="#fff"/><circle cx="47" cy="36" r="3.5" fill="#fff"/><circle cx="33" cy="36" r="1.8" fill="#23152a"/><circle cx="47" cy="36" r="1.8" fill="#23152a"/></svg>`;
    case "turtle":
      return `<svg viewBox="0 0 80 80"><circle cx="62" cy="38" r="9" fill="${c}"/><ellipse cx="38" cy="42" rx="22" ry="16" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M24 42q14-14 28 0-14 14-28 0Z" fill="${d}" opacity=".5"/><circle cx="22" cy="28" r="5" fill="${d}"/><circle cx="22" cy="56" r="5" fill="${d}"/><circle cx="50" cy="28" r="5" fill="${d}"/><circle cx="50" cy="56" r="5" fill="${d}"/></svg>`;
    case "clownfish":
      return `<svg viewBox="0 0 80 80"><path d="M24 40 8 26v28Z" fill="${d}"/><ellipse cx="44" cy="40" rx="24" ry="16" fill="${c}" stroke="#fff" stroke-width="3"/><rect x="34" y="25" width="7" height="30" rx="3" fill="#fff"/><rect x="49" y="26" width="6" height="28" rx="3" fill="#fff"/><circle cx="60" cy="36" r="3.2" fill="#23152a"/></svg>`;
    case "pearl":
      return `<svg viewBox="0 0 80 80"><path d="M16 54q4-36 24-36t24 36Z" fill="${c}" stroke="#fff" stroke-width="3"/><rect x="14" y="52" width="52" height="10" rx="5" fill="${d}"/><circle cx="40" cy="46" r="10" fill="#fffdf8" stroke="#e2e8f0" stroke-width="2"/></svg>`;
    case "dolphin":
      return `<svg viewBox="0 0 80 80"><path d="M16 50q8-28 38-26 10 1 16 14-10 4-16 10-16 2-24 12-10-2-14-10Z" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M16 50 6 44l4 14Z" fill="${d}"/><circle cx="56" cy="35" r="2.8" fill="#182230"/></svg>`;
    case "sunfish":
      return `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="22" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M18 40 8 30v20Z" fill="${d}"/><path d="M28 50q12 9 24 0" fill="#fff" opacity=".85"/><circle cx="46" cy="34" r="4" fill="#fff"/><circle cx="47" cy="34" r="2" fill="#23152a"/></svg>`;
    default: {
      const gid = `rb-${++stickerSvgSeq}`;
      return `<svg viewBox="0 0 80 80"><defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="#ff5f6d"/><stop offset=".33" stop-color="#ffe95c"/><stop offset=".66" stop-color="#4facfe"/><stop offset="1" stop-color="#a949ef"/></linearGradient></defs><path d="M22 42 8 28v28Z" fill="url(#${gid})"/><ellipse cx="44" cy="42" rx="23" ry="15" fill="url(#${gid})" stroke="#fff" stroke-width="3"/><path d="M36 27l5-10 4 6 4-8 4 12Z" fill="#ffd166"/><circle cx="58" cy="38" r="3.5" fill="#fff"/><circle cx="59" cy="38" r="1.8" fill="#23152a"/></svg>`;
    }
  }
}

function updateAlbumUI() {
  if (albumCount) albumCount.textContent = `${unlockedStickers.size}/${STICKERS.length}`;
  if (albumHint) {
    albumHint.textContent = unlockedStickers.size >= STICKERS.length
      ? "太棒啦！10 张海洋贴纸全部集齐啦！"
      : `已收集 ${unlockedStickers.size} 张，每钓满一关解锁 1 张新贴纸！`;
  }
  if (!stickerGrid) return;
  stickerGrid.innerHTML = STICKERS.map(s => {
    const ok = unlockedStickers.has(s.id);
    return `<button class="sticker-slot${ok ? " unlocked" : ""}" type="button" data-sticker="${s.id}" aria-label="${s.name}">
      ${stickerSvg(s)}
      <span>${ok ? s.name : "???"}</span>
    </button>`;
  }).join("");
}

function unlockNextSticker() {
  const next = STICKERS.find(s => !unlockedStickers.has(s.id));
  if (!next) return null;
  unlockedStickers.add(next.id);
  try { localStorage.setItem(STICKERS_KEY, JSON.stringify([...unlockedStickers])); } catch {}
  updateAlbumUI();
  return next;
}

function drawNextColors(count) {
  if (level === 1 && colorQueue.length === 0) {
    const starter = ["red", "yellow", "green", "blue"];
    const rest = shuffle(ALL_COLOR_IDS.filter(c => !starter.includes(c)));
    colorQueue = [...rest];
    return starter;
  }
  const picked = [];
  while (picked.length < count) {
    if (colorQueue.length === 0) {
      colorQueue = shuffle(ALL_COLOR_IDS);
    }
    const candidate = colorQueue.shift();
    if (!picked.includes(candidate)) picked.push(candidate);
  }
  return picked;
}

function getHookMetrics() {
  const w = game.clientWidth || window.innerWidth || 1024;
  const h = game.clientHeight || window.innerHeight || 768;
  const count = Math.max(4, activeColors.length || 4);
  const portrait = window.matchMedia
    ? window.matchMedia("(max-width: 760px) and (orientation: portrait)").matches
    : (w <= 760 && h >= w);

  let ringTop;
  let ringSize;
  if (portrait) {
    ringTop = clamp(w * 0.19, 82, 110);
    ringSize = clamp((w * 0.72) / count, 44, 72);
  } else {
    ringTop = clamp(w * 0.082, 74, 96);
    ringSize = clamp((w * 0.70) / count, 52, 92);
  }

  // Exact match with SVG viewBox 110x176: eyelet y=11, pearl center (78, 135)
  const eyeletOffsetY = (ringSize * 11) / 110;
  const tipOffset = ringSize * (135 / 110);
  const tipRestY = ringTop + tipOffset;
  return { ringTop, ringSize, eyeletOffsetY, tipOffset, tipRestY };
}

function hookPositions(count) {
  const w = game.clientWidth || window.innerWidth || 1024;
  const portrait = w <= 760;
  if (count === 4) return portrait ? [14, 38, 62, 86] : [25, 41.7, 58.3, 75];
  if (count === 5) return portrait ? [12, 31, 50, 69, 88] : [20, 35, 50, 65, 80];
  return portrait ? [11, 26.6, 42.2, 57.8, 73.4, 89] : [15, 29, 43, 57, 71, 85];
}

function buildHookSvg(colorId, c) {
  const uid = `hk-${colorId}`;
  const isWhite = colorId === "white";
  const isBlack = colorId === "black";
  const rimStroke = isWhite ? "#94a3b8" : (isBlack ? "#facc15" : "#ffffff");
  const topHighlight = isWhite ? "#f8fafc" : "#ffffff";
  const bodyLow = isWhite ? "#cbd5e1" : c.fishDark;
  const bodyMid = c.hookFill;
  const bandColor = isWhite ? "#64748b" : (isBlack ? "#e2e8f0" : "rgba(255,255,255,0.92)");
  const bandAccent = isWhite ? "#93c5fd" : (isBlack ? "#fbbf24" : c.fishAccent);

  return `<svg class="hook-svg" viewBox="0 0 110 176" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
    <defs>
      <radialGradient id="${uid}-ball" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="${topHighlight}" stop-opacity="0.88"/>
        <stop offset="28%" stop-color="${bodyMid}"/>
        <stop offset="86%" stop-color="${bodyMid}"/>
        <stop offset="100%" stop-color="${bodyLow}"/>
      </radialGradient>
      <linearGradient id="${uid}-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="45%" stop-color="#cbd5e1"/>
        <stop offset="100%" stop-color="#64748b"/>
      </linearGradient>
      <linearGradient id="${uid}-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff3b0"/>
        <stop offset="50%" stop-color="#f5b82e"/>
        <stop offset="100%" stop-color="#b87308"/>
      </linearGradient>
      <clipPath id="${uid}-clip">
        <circle cx="55" cy="58" r="39"/>
      </clipPath>
    </defs>

    <!-- Top golden eyelet -->
    <circle cx="55" cy="11" r="8.5" fill="none" stroke="url(#${uid}-gold)" stroke-width="5"/>
    <rect x="48" y="15" width="14" height="8" rx="3" fill="url(#${uid}-gold)"/>

    <!-- Glossy 3D float/bobber -->
    <circle cx="55" cy="58" r="41" fill="${rimStroke}"/>
    <g clip-path="url(#${uid}-clip)">
      <circle cx="55" cy="58" r="39" fill="url(#${uid}-ball)"/>
      <path d="M10 60 Q55 72 100 60 L100 72 Q55 84 10 72 Z" fill="${bandColor}" opacity="0.9"/>
      <path d="M10 72 Q55 84 100 72 L100 77 Q55 89 10 77 Z" fill="${bandAccent}" opacity="0.72"/>
      <ellipse cx="38" cy="36" rx="14" ry="8" transform="rotate(-32 38 36)" fill="#ffffff" opacity="${isWhite ? "0.6" : "0.52"}"/>
      <circle cx="29" cy="48" r="3.5" fill="#ffffff" opacity="0.58"/>
    </g>
    <circle cx="55" cy="58" r="39" fill="none" stroke="${rimStroke}" stroke-width="2.5" opacity="0.85"/>

    <!-- Swivel collar -->
    <rect x="46" y="96" width="18" height="10" rx="4" fill="url(#${uid}-gold)"/>
    <circle cx="55" cy="110" r="6" fill="none" stroke="url(#${uid}-metal)" stroke-width="4"/>

    <!-- Polished metallic J-hook with safe glowing pearl tip -->
    <path d="M55 113 L55 144 C55 162 79 162 79 144 L79 138" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"/>
    <path d="M55 112 L55 143 C55 161 78 161 78 143 L78 137" fill="none" stroke="url(#${uid}-metal)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M53.5 115 L53.5 142 C53.5 156 71 157 74 146" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" opacity="0.85"/>
    <circle cx="78" cy="135" r="5.6" fill="#fffdf5" stroke="#f5b82e" stroke-width="2.2"/>
    <circle cx="76.5" cy="133.5" r="1.8" fill="#ffffff"/>
  </svg>`;
}

function fishSlots(count) {
  if (count === 4) {
    return [
      { x: 26, y: 49 }, { x: 72, y: 57 },
      { x: 30, y: 69 }, { x: 70, y: 78 }
    ];
  }
  if (count === 5) {
    return [
      { x: 24, y: 48 }, { x: 75, y: 52 },
      { x: 49, y: 61 }, { x: 26, y: 72 },
      { x: 73, y: 78 }
    ];
  }
  return [
    { x: 22, y: 47 }, { x: 77, y: 49 },
    { x: 49, y: 58 }, { x: 24, y: 69 },
    { x: 75, y: 72 }, { x: 50, y: 79 }
  ];
}

function fishInnerMarkup(shape) {
  const bubbles = `<span class="fish-bubbles"><i></i><i></i>${shape === "round" ? "<i></i>" : ""}</span>`;
  if (shape === "puffer") {
    return `${bubbles}<span class="tail"></span><span class="spikes" aria-hidden="true"></span><span class="body"><i class="spot s1"></i><i class="spot s2"></i><i class="spot s3"></i><i class="spot s4"></i><span class="belly"></span><span class="eye left-eye"></span><span class="eye right-eye"></span></span>`;
  }
  if (shape === "whale") {
    return `${bubbles}<span class="spout" aria-hidden="true"></span><span class="tail"></span><span class="body"><span class="belly"></span><span class="eye"></span></span><span class="fin fin-side"></span>`;
  }
  if (shape === "clown") {
    return `${bubbles}<span class="tail"></span><span class="fin fin-top"></span><span class="body"><span class="stripe st1"></span><span class="stripe st2"></span><span class="eye"></span></span><span class="fin fin-side"></span>`;
  }
  if (shape === "angel") {
    return `${bubbles}<span class="tail"></span><span class="fin fin-top"></span><span class="body"><span class="stripe st1"></span><span class="eye"></span></span><span class="fin fin-side"></span>`;
  }
  if (shape === "bream" || shape === "orca") {
    return `${bubbles}<span class="tail"></span><span class="fin fin-top"></span><span class="body"><span class="belly"></span><i class="spot s1"></i><i class="spot s2"></i><span class="eye"></span></span><span class="fin fin-side"></span>`;
  }
  if (shape === "round" || shape === "bicolor") {
    return `${bubbles}<span class="tail"></span><span class="body"><span class="eye"></span></span><span class="fin fin-side"></span>`;
  }
  return `${bubbles}<span class="tail"></span><span class="fin fin-top"></span><span class="body"><i class="spot s1"></i><i class="spot s2"></i><i class="spot s3"></i><i class="spot s4"></i><span class="eye"></span></span><span class="fin fin-side"></span>`;
}

function buildRound() {
  const count = level === 1 ? 4 : level === 2 ? 5 : 6;
  activeColors = drawNextColors(count);
  const hookOrder = shuffle(activeColors);
  const xs = hookPositions(count);
  const slots = shuffle(fishSlots(count));

  game.style.setProperty("--hook-count", String(count));
  syncHookMetricVars();

  hooksContainer.innerHTML = hookOrder.map((colorId, i) => {
    const c = COLOR_CATALOG[colorId];
    return `<button class="hook" type="button" data-color="${colorId}" data-word="${colorId}" data-hook-x="${xs[i]}" style="--hook-x:${xs[i]}%; --hook-fill:${c.hookFill};" aria-label="${colorId} hook">
      <span class="cord"></span>
      <span class="hook-head">
        ${buildHookSvg(colorId, c)}
        <span class="hook-tip"></span>
      </span>
    </button>`;
  }).join("");

  const fishHtml = activeColors.map((colorId, i) => {
    const c = COLOR_CATALOG[colorId];
    const slot = slots[i];
    return `<article class="fish fish-${colorId} shape-${c.shape}" data-color="${colorId}" data-word="${colorId}" style="--x:${slot.x}%; --y:${slot.y}%; --fish:${c.fish}; --fish-dark:${c.fishDark}; --fish-accent:${c.fishAccent}; --scale:${c.scale};" aria-label="${colorId} fish">
      ${fishInnerMarkup(c.shape)}
    </article>`;
  });

  // Bonus Rainbow Star Fish from Level 2+
  bonusCaught = false;
  if (level >= 2) {
    fishHtml.push(`<article class="fish fish-rainbow shape-rainbow" data-color="rainbow" data-bonus="true" style="--x:50%; --y:55%; --fish:#ff8cc6; --fish-dark:#7b35d8; --fish-accent:#ffe14d; --scale:0.98;" aria-label="rainbow bonus fish">
      <span class="fish-bubbles"><i></i><i></i><i></i></span>
      <span class="crown" aria-hidden="true"></span>
      <span class="tail"></span>
      <span class="fin fin-top"></span>
      <span class="body"><span class="eye"></span></span>
      <span class="fin fin-side"></span>
    </article>`);
  }

  fishLayer.innerHTML = fishHtml.join("");
  scoreDotsEl.innerHTML = activeColors.map(colorId => {
    const c = COLOR_CATALOG[colorId];
    return `<i style="--dot-color:${c.fish};"></i>`;
  }).join("");

  hooks = Array.from(hooksContainer.querySelectorAll(".hook"));
  fish = Array.from(fishLayer.querySelectorAll(".fish"));
  dots = Array.from(scoreDotsEl.querySelectorAll("i"));

  hooks.forEach(hook => {
    setPull(hook, 0, 0);
    const grab = hook.querySelector(".hook-head") || hook;
    if (window.PointerEvent) {
      grab.addEventListener("pointerdown", onPointerDown);
    } else {
      grab.addEventListener("touchstart", onTouchStart, { passive: false });
      grab.addEventListener("mousedown", onMouseDown);
    }
  });

  setupFishSwim();
  updateScore();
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
  return 1 + Math.min(level - 1, 8) * 0.06;
}

function completeRoundIfReady() {
  if (caught.size < activeColors.length || roundCompleteHandled) return false;
  roundCompleteHandled = true;
  const newSticker = unlockNextSticker();
  const prevLevel = level;
  clearedLevels.add(prevLevel);
  level = Math.min(level + 1, MAX_LEVEL);
  saveProgress();
  updateLevel();
  renderLevelGrid();
  if (!userPickedTheme) {
    applyTheme(OCEAN_THEMES[(level - 1) % OCEAN_THEMES.length]);
  }
  playSfx("levelup");
  burstConfetti();
  showCelebrateBanner(prevLevel, newSticker);
  return true;
}

function syncHookMetricVars() {
  const { ringTop, ringSize, tipOffset } = getHookMetrics();
  game.style.setProperty("--ring-top", `${ringTop.toFixed(2)}px`);
  game.style.setProperty("--ring-size", `${ringSize.toFixed(2)}px`);
  game.style.setProperty("--tip-offset", `${tipOffset.toFixed(2)}px`);
}

function showCelebrateBanner(clearedLevel, newSticker) {
  if (!celebrateBanner) return;
  clearTimeout(celebrateTimer);
  celebrateSticker.innerHTML = newSticker ? stickerSvg(newSticker) : stickerSvg(STICKERS[9]);
  celebrateTitle.textContent = `L${clearedLevel} 通关啦！`;
  celebrateSub.textContent = newSticker ? `解锁贴纸：${newSticker.name}` : `下一关：L${level}`;
  celebrateBanner.hidden = false;
  celebrateTimer = window.setTimeout(() => {
    celebrateBanner.hidden = true;
  }, 1500);
}

function hideCelebrateBanner() {
  clearTimeout(celebrateTimer);
  celebrateTimer = 0;
  if (celebrateBanner) celebrateBanner.hidden = true;
}

function burstConfetti() {
  const palette = ["#ff4d63", "#ffbd19", "#84d45b", "#2da4f4", "#a949ef", "#ff6eb4", "#fff"];
  const cx = game.clientWidth / 2;
  const cy = game.clientHeight / 2;
  for (let i = 0; i < 28; i += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    const angle = (Math.PI * 2 * i) / 28;
    const dist = randomBetween(80, Math.min(260, game.clientWidth * 0.42));
    spark.style.left = `${cx}px`;
    spark.style.top = `${cy}px`;
    spark.style.background = palette[i % palette.length];
    spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    sparkLayer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }
}

function setWordPack(pack) {
  if (!wordPacks[pack] || pack === currentPack) return;
  cancelDrag(false);
  hideCelebrateBanner();
  currentPack = pack;
  // Preserve current level when switching word packs so kids stay on their chosen stage!
  colorQueue = [];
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

function cancelHookReturn(hook) {
  const t = hookReturnTimers.get(hook);
  if (t) {
    clearTimeout(t);
    hookReturnTimers.delete(hook);
  }
  const raf = hookReturnRafs.get(hook);
  if (raf) {
    cancelAnimationFrame(raf);
    hookReturnRafs.delete(hook);
  }
}

function animateHookReturn(hook) {
  cancelHookReturn(hook);
  const startP = pullValue(hook);
  const startX = dragValue(hook);
  if (Math.abs(startP) < 0.5 && Math.abs(startX) < 0.5) {
    setPull(hook, 0, 0, false);
    return;
  }
  const t0 = performance.now();
  const dur = 320;
  const step = (now) => {
    if (activeHook === hook || !hook.isConnected) {
      hookReturnRafs.delete(hook);
      return;
    }
    const p = clamp((now - t0) / dur, 0, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    setPull(hook, startP * (1 - eased), startX * (1 - eased), false);
    if (p < 1) {
      hookReturnRafs.set(hook, requestAnimationFrame(step));
    } else {
      hookReturnRafs.delete(hook);
    }
  };
  hookReturnRafs.set(hook, requestAnimationFrame(step));
}

function setPull(hook, value, dragX = dragValue(hook), returning = false) {
  if (returning) {
    animateHookReturn(hook);
    return;
  }
  const { ringTop, eyeletOffsetY, tipRestY } = getHookMetrics();
  const hookXPct = Number(hook.dataset.hookX || percentValue(hook, "--hook-x", 50));
  const anchorX = (game.clientWidth * hookXPct) / 100;
  const edgePad = 24;

  // Per-hook horizontal bounds so EVERY hook can sweep across the entire ocean
  const minDragX = edgePad - anchorX;
  const maxDragX = (game.clientWidth - edgePad) - anchorX;

  const minPull = -Math.min(20, ringTop * 0.25);
  const maxPull = Math.max(200, game.clientHeight - tipRestY - 26);

  const pull = clamp(value, minPull, maxPull);
  const x = clamp(dragX, minDragX, maxDragX);

  const eyeletY = Math.max(11, pull + ringTop + eyeletOffsetY);
  const cordLength = Math.hypot(x, eyeletY);
  const angle = (Math.atan2(x, eyeletY) * 180) / Math.PI;

  hook.dataset.pull = String(pull);
  hook.dataset.dragX = String(x);
  hook.style.setProperty("--pull", `${pull}px`);
  hook.style.setProperty("--drag-x", `${x}px`);
  hook.style.setProperty("--cord-length", `${cordLength}px`);
  hook.style.setProperty("--cord-angle", `${-angle}deg`);
  hook.classList.remove("returning");
}

function rectCenter(rect) {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function tipPosition(hook) {
  return rectCenter(hook.querySelector(".hook-tip").getBoundingClientRect());
}

function nearestFish(hook) {
  const tip = tipPosition(hook);
  const hookColor = hook.dataset.color;
  let bestMatch = null;
  let bestWrong = null;

  for (const target of fish) {
    const color = target.dataset.color;
    const isBonus = target.dataset.bonus === "true";
    if (isBonus && bonusCaught) continue;
    if (!isBonus && caught.has(color)) continue;

    const rect = target.getBoundingClientRect();
    const center = rectCenter(rect);
    const d = distance(tip, center);
    const isMatch = isBonus || color === hookColor;

    if (isMatch) {
      const radius = Math.max(rect.width, rect.height) * 0.85;
      const withinBox = tip.x >= rect.left - 48 && tip.x <= rect.right + 48 &&
        tip.y >= rect.top - 44 && tip.y <= rect.bottom + 44;
      if ((d <= radius || withinBox) && (!bestMatch || d < bestMatch.distance)) {
        bestMatch = { target, distance: d };
      }
    } else {
      const tightBox = tip.x >= rect.left - 12 && tip.x <= rect.right + 12 &&
        tip.y >= rect.top - 12 && tip.y <= rect.bottom + 12;
      if (tightBox && (!bestWrong || d < bestWrong.distance)) {
        bestWrong = { target, distance: d };
      }
    }
  }
  return (bestMatch && bestMatch.target) || (bestWrong && bestWrong.target) || null;
}

function clearAutoBite() {
  clearTimeout(autoBiteTimer);
  autoBiteTimer = 0;
  autoBiteTarget = null;
  autoBiteGeneration = 0;
}

function clearTargetHighlights() {
  fish.forEach(el => el.classList.remove("target-match", "target-wrong"));
  hooks.forEach(el => el.classList.remove("locked"));
  matchedFishEl = null;
}

function fishReachBox() {
  const { tipRestY } = getHookMetrics();
  const minX = Math.max(66, game.clientWidth * 0.09);
  const maxX = Math.max(minX + 40, game.clientWidth - minX);
  const minY = clamp(Math.max(tipRestY + 32, game.clientHeight * 0.36), 120, Math.max(120, game.clientHeight - 160));
  const maxY = Math.max(minY + 40, Math.min(game.clientHeight - 108, game.clientHeight * 0.84));
  return { minX, maxX, minY, maxY };
}

function fishHome(state) {
  const box = fishReachBox();
  return {
    x: clamp((game.clientWidth * state.homeXPct) / 100, box.minX, box.maxX),
    y: clamp((game.clientHeight * state.homeYPct) / 100, box.minY, box.maxY)
  };
}

function fishSwimBounds(state) {
  const box = fishReachBox();
  const home = fishHome(state);
  const levelRange = 1 + Math.min(level - 1, 6) * 0.03;
  const radiusX = clamp(game.clientWidth * 0.14 * levelRange, 42, 180);
  const radiusY = clamp(game.clientHeight * 0.06 * levelRange, 22, 74);

  return {
    minX: -Math.min(radiusX, Math.max(0, home.x - box.minX)),
    maxX: Math.min(radiusX, Math.max(0, box.maxX - home.x)),
    minY: -Math.min(radiusY, Math.max(0, home.y - box.minY)),
    maxY: Math.min(radiusY, Math.max(0, box.maxY - home.y))
  };
}

function pickFishTarget(state, now = performance.now()) {
  const bounds = fishSwimBounds(state);
  state.startX = state.x;
  state.startY = state.y;
  state.targetX = randomBetween(bounds.minX, bounds.maxX);
  state.targetY = randomBetween(bounds.minY, bounds.maxY);
  state.startedAt = now;
  state.duration = randomBetween(5600, 9200) / levelSpeedMultiplier();
  state.elapsed = 0;
  state.pauseUntil = 0;

  const deltaX = state.targetX - state.startX;
  if (Math.abs(deltaX) > 8) {
    state.face = (deltaX > 0 ? 1 : -1) / state.baseDirection;
  }
}

function applyFishState(state, now = performance.now()) {
  const bob = Math.sin((now + state.phase) / 560) * state.bobAmount;
  const box = fishReachBox();
  const home = fishHome(state);
  const rawHomeX = (game.clientWidth * state.homeXPct) / 100;
  const rawHomeY = (game.clientHeight * state.homeYPct) / 100;
  const offsetX = (home.x - rawHomeX) + state.x;
  const offsetY = (home.y - rawHomeY) + state.y;
  state.element.style.setProperty("--swim-x", `${clamp(offsetX, box.minX - rawHomeX, box.maxX - rawHomeX)}px`);
  state.element.style.setProperty("--swim-y", `${clamp(offsetY, box.minY - rawHomeY, box.maxY - rawHomeY)}px`);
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
  state.elapsed = 0;
  state.pauseUntil = now + randomBetween(180, 680);
  state.face = 1;
  applyFishState(state, now);
  pickFishTarget(state, now);
}

function updateFishSwim(now = performance.now()) {
  const dt = clamp(now - lastFrameTime, 0, 80);
  lastFrameTime = now;

  for (const state of fishStates) {
    if (state.isBonus ? bonusCaught : caught.has(state.color)) continue;

    // Slow matched fish happily down to 0.12x so it waits for the hook!
    const speedFactor = matchedFishEl === state.element ? 0.12 : 1;
    if (state.pauseUntil > 0) {
      state.pauseUntil -= dt * speedFactor;
      if (state.pauseUntil <= 0) pickFishTarget(state, now);
    } else {
      state.elapsed += dt * speedFactor;
      const progress = clamp(state.elapsed / state.duration, 0, 1);
      const eased = easeInOut(progress);
      state.x = state.startX + (state.targetX - state.startX) * eased;
      state.y = state.startY + (state.targetY - state.startY) * eased;
      if (progress >= 1) {
        state.pauseUntil = randomBetween(360, 1100);
      }
    }
    applyFishState(state, now);
  }
  requestAnimationFrame(updateFishSwim);
}

function setupFishSwim() {
  const box = fishReachBox();
  fishStates.length = 0;
  fish.forEach((element, index) => {
    const color = element.dataset.color;
    const isBonus = element.dataset.bonus === "true";
    const meta = COLOR_CATALOG[color];
    const rawYPct = percentValue(element, "--y", 60);
    const clampedY = clamp((game.clientHeight * rawYPct) / 100, box.minY, box.maxY);
    const clampedYPct = game.clientHeight > 0 ? (clampedY / game.clientHeight) * 100 : rawYPct;
    element.style.setProperty("--y", `${clampedYPct.toFixed(1)}%`);

    const state = {
      element,
      color,
      isBonus,
      homeXPct: percentValue(element, "--x", 50),
      homeYPct: clampedYPct,
      baseDirection: meta ? meta.baseDirection : 1,
      x: 0,
      y: 0,
      startX: 0,
      startY: 0,
      targetX: 0,
      targetY: 0,
      startedAt: performance.now(),
      duration: 1,
      elapsed: 0,
      pauseUntil: 0,
      face: 1,
      phase: index * 430 + Math.random() * 300,
      bobAmount: randomBetween(2, 4.5)
    };
    fishStates.push(state);
    resetFishState(state, performance.now() + index * 160);
  });
}

/* ===== iPad-bulletproof Audio Engine ===== */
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
bgmAudio.volume = 0.28;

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

let mediaUnlockPending = false;

function primeMediaEl(el, preserveSrc = false) {
  try {
    if (preserveSrc) {
      el.muted = false;
      return Promise.resolve(true);
    }
    el.muted = false;
    el.src = SILENT_WAV;
    const p = el.play();
    if (p && p.then) {
      return p.then(() => {
        el.pause();
        el.currentTime = 0;
        return true;
      }).catch(() => false);
    }
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

function unlockMediaAudio() {
  ensureAudioSession();
  if (mediaUnlocked || mediaUnlockPending) return;
  mediaUnlockPending = true;
  Promise.all([
    primeMediaEl(wordAudio, false),
    primeMediaEl(sfxAudio, false),
    primeMediaEl(bgmAudio, true)
  ]).then(results => {
    mediaUnlockPending = false;
    if (results.every(Boolean)) mediaUnlocked = true;
  }).catch(() => {
    mediaUnlockPending = false;
  });
}

function playSfx(name) {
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

function speakFallback(word, reqId) {
  if (!word || !("speechSynthesis" in window) || reqId !== wordRequestId) return;
  clearTimeout(speechFallbackTimer);
  speechFallbackTimer = 0;
  const utter = () => {
    if (reqId !== wordRequestId) return;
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
      speechFallbackTimer = window.setTimeout(() => {
        speechFallbackTimer = 0;
        utter();
      }, 60);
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
  clearTimeout(speechFallbackTimer);
  speechFallbackTimer = 0;
  const reqId = ++wordRequestId;
  let fallbackTriggered = false;
  const runFallback = () => {
    if (reqId !== wordRequestId || fallbackTriggered) return;
    fallbackTriggered = true;
    speakFallback(target, reqId);
  };
  try {
    wordAudio.onerror = runFallback;
    wordAudio.src = `./assets/audio/words/${encodeURIComponent(target)}.mp3`;
    wordAudio.muted = false;
    wordAudio.currentTime = 0;
    const p = wordAudio.play();
    if (p && p.catch) p.catch(runFallback);
  } catch {
    runFallback();
  }
}

function ensureAudio() {
  if (audioContext) return audioContext;
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) return null;
  audioContext = new AudioContextCtor();
  musicGain = audioContext.createGain();
  musicGain.gain.value = 0.22;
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

function scheduleMusicStep() {
  if (!musicOn || !audioContext) return;
  const beatMs = 310;
  const [note, beats] = musicMelody[musicStep % musicMelody.length];
  const now = audioContext.currentTime + 0.025;
  const duration = Math.max(0.16, beats * beatMs / 1000 * 0.78);
  if (note) {
    playBell(noteFrequencies[note], now, duration, 0.095);
  }
  musicStep += 1;
  musicTimer = window.setTimeout(scheduleMusicStep, beats * beatMs);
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
    bgmAudio.volume = 0.28;
    const p = bgmAudio.play();
    if (p && p.catch) p.catch(() => {
      if (musicOn && !musicUserMuted) {
        const ctx = ensureAudio();
        if (ctx) {
          if (ctx.state === "suspended") ctx.resume().catch(() => {});
          clearTimeout(musicTimer);
          scheduleMusicStep();
        }
      }
    });
  } catch {}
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
  if (musicOn) stopMusic(true);
  else startMusic();
}

function pickWordForColor(colorId) {
  if (colorId === "rainbow") return "rainbow";
  if (currentPack === "colors") return colorId;
  const words = activeWords();
  const available = words.filter(word => !recentWords.includes(word));
  const pool = available.length ? available : words;
  const word = pool[Math.floor(Math.random() * pool.length)];
  recentWords.push(word);
  while (recentWords.length > Math.min(14, words.length)) recentWords.shift();
  return word;
}

function createWordIcon(word, theme, colorId) {
  const a = theme.accent;
  const d = theme.dark;
  const cream = "#fff8e5";
  const ink = "#23152a";

  // Paint splash icon for all 10 color words
  if (colorWords.includes(word)) {
    const meta = COLOR_CATALOG[word];
    const fill = meta ? meta.fish : a;
    const stroke = word === "white" ? "#94a3b8" : d;
    return `<g id="icon-color">
      <circle cx="128" cy="158" r="64" fill="${fill}" stroke="${stroke}" stroke-width="10"/>
      <circle cx="176" cy="112" r="18" fill="${fill}" stroke="${stroke}" stroke-width="6"/>
      <circle cx="78" cy="198" r="14" fill="${fill}" stroke="${stroke}" stroke-width="5"/>
      <circle cx="106" cy="150" r="9" fill="${word === "black" ? "#fff" : "#3a2114"}"/>
      <circle cx="150" cy="150" r="9" fill="${word === "black" ? "#fff" : "#3a2114"}"/>
      <path d="M110 176q18 16 36 0" fill="none" stroke="${word === "black" ? "#fff" : "#3a2114"}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="104" cy="122" rx="16" ry="8" transform="rotate(-24 104 122)" fill="#fff" opacity="${word === "white" ? ".3" : ".45"}"/>
    </g>`;
  }

  switch (word) {
    case "rainbow":
      return `<g id="icon-rainbow" fill="none" stroke-width="14" stroke-linecap="round">
        <path d="M40 206a88 88 0 0 1 176 0" stroke="#ff5f6d"/>
        <path d="M56 206a72 72 0 0 1 144 0" stroke="#ff9f43"/>
        <path d="M72 206a56 56 0 0 1 112 0" stroke="#ffe14d"/>
        <path d="M88 206a40 40 0 0 1 80 0" stroke="#58d669"/>
        <path d="M104 206a24 24 0 0 1 48 0" stroke="#4facfe"/>
      </g>`;
    case "whale":
      return `<g id="icon-whale"><ellipse cx="134" cy="166" rx="74" ry="48" fill="${a}"/><path d="M62 166 20 130v72Z" fill="${d}"/><path d="M88 196q48 22 96-4" fill="#dff3ff"/><circle cx="164" cy="154" r="10" fill="${ink}"/><circle cx="138" cy="96" r="12" fill="${a}" opacity=".55"/><circle cx="162" cy="90" r="9" fill="${a}" opacity=".45"/></g>`;
    case "octopus":
      return `<g id="icon-octopus"><g stroke="${d}" stroke-width="18" stroke-linecap="round"><path d="M78 190q-18 32-34 26"/><path d="M106 196q-8 34-18 38"/><path d="M150 196q8 34 18 38"/><path d="M178 190q18 32 34 26"/></g><circle cx="128" cy="144" r="56" fill="${a}"/><circle cx="106" cy="144" r="11" fill="${cream}"/><circle cx="150" cy="144" r="11" fill="${cream}"/><circle cx="106" cy="144" r="5.5" fill="${ink}"/><circle cx="150" cy="144" r="5.5" fill="${ink}"/></g>`;
    case "dolphin":
      return `<g id="icon-dolphin"><path d="M44 196q22-94 114-88 30 2 52 44-34 12-54 30-46 6-70 36-30-6-42-22Z" fill="${a}"/><path d="M44 196 16 174l12 42Z" fill="${d}"/><circle cx="164" cy="140" r="8" fill="${ink}"/></g>`;
    case "shark":
      return `<g id="icon-shark"><path d="M104 122 132 70l22 52Z" fill="${d}"/><ellipse cx="132" cy="166" rx="76" ry="44" fill="${a}"/><path d="M58 166 18 134v64Z" fill="${d}"/><path d="M88 194q46 18 96 0" fill="#fff" opacity=".8"/><circle cx="170" cy="154" r="9" fill="${ink}"/></g>`;
    case "grape":
      return `<g id="icon-grape"><path d="M128 86q16-24 40-26" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><circle cx="104" cy="132" r="24" fill="${a}"/><circle cx="152" cy="132" r="24" fill="${a}"/><circle cx="88" cy="172" r="24" fill="${d}"/><circle cx="128" cy="172" r="24" fill="${a}"/><circle cx="168" cy="172" r="24" fill="${d}"/><circle cx="108" cy="210" r="24" fill="${a}"/><circle cx="148" cy="210" r="24" fill="${a}"/></g>`;
    case "cookie":
      return `<g id="icon-cookie"><circle cx="128" cy="162" r="68" fill="${a}" stroke="${d}" stroke-width="10"/><circle cx="98" cy="138" r="10" fill="${d}"/><circle cx="154" cy="142" r="9" fill="${d}"/><circle cx="126" cy="172" r="11" fill="${d}"/><circle cx="96" cy="188" r="8" fill="${d}"/><circle cx="162" cy="190" r="9" fill="${d}"/></g>`;
    case "strawberry":
      return `<g id="icon-strawberry"><path d="M128 232c-46-24-74-64-70-108 4-32 34-44 70-44s66 12 70 44c4 44-24 84-70 108Z" fill="${a}"/><path d="M88 86l40 24 40-24-20-20-20 18-20-18Z" fill="#58b847"/><g fill="#fff6b8"><circle cx="104" cy="136" r="5"/><circle cx="152" cy="136" r="5"/><circle cx="128" cy="160" r="5"/><circle cx="108" cy="186" r="5"/><circle cx="148" cy="186" r="5"/></g></g>`;
    case "watermelon":
      return `<g id="icon-watermelon"><path d="M40 132a88 88 0 0 0 176 0Z" fill="#46a352"/><path d="M56 132a72 72 0 0 0 144 0Z" fill="${a}"/><g fill="#23152a"><circle cx="100" cy="160" r="6"/><circle cx="128" cy="176" r="6"/><circle cx="156" cy="160" r="6"/></g></g>`;
    case "cloud":
      return `<g id="icon-cloud"><circle cx="88" cy="176" r="36" fill="${a}" opacity=".85"/><circle cx="128" cy="142" r="46" fill="${a}"/><circle cx="172" cy="174" r="34" fill="${a}" opacity=".9"/><rect x="86" y="166" width="88" height="46" rx="22" fill="${a}"/></g>`;
    case "train":
      return `<g id="icon-train"><rect x="44" y="112" width="168" height="90" rx="18" fill="${a}"/><rect x="64" y="132" width="44" height="36" rx="8" fill="#fff" opacity=".82"/><rect x="122" y="132" width="44" height="36" rx="8" fill="#fff" opacity=".82"/><rect x="172" y="76" width="26" height="42" rx="8" fill="${d}"/><circle cx="82" cy="212" r="18" fill="${d}"/><circle cx="128" cy="212" r="18" fill="${d}"/><circle cx="174" cy="212" r="18" fill="${d}"/></g>`;
    case "plane":
      return `<g id="icon-plane"><path d="M28 168h188l-28-24h-40l-42-56H84l22 56H60l-18-24H24Z" fill="${a}"/><path d="M108 168l-24 44h24l42-44Z" fill="${d}"/></g>`;
    case "rocket":
      return `<g id="icon-rocket"><path d="M128 50c36 30 48 80 42 130H86c-6-50 6-100 42-130Z" fill="${a}"/><path d="M86 150 56 196h34ZM170 150l30 46h-34Z" fill="${d}"/><circle cx="128" cy="126" r="18" fill="#fff"/><path d="M110 184l18 46 18-46Z" fill="#ffbd19"/></g>`;
    case "fish":
      return `<g id="icon-fish"><ellipse cx="128" cy="160" rx="72" ry="48" fill="${a}"/><path d="M58 160 18 130v60Z" fill="${d}"/><circle cx="158" cy="143" r="16" fill="${cream}"/><circle cx="163" cy="143" r="8" fill="${ink}"/></g>`;
    case "hook":
      return `<g id="icon-hook"><path d="M128 46v126c0 42-62 42-62 0" fill="none" stroke="${a}" stroke-width="22" stroke-linecap="round"/><circle cx="128" cy="62" r="28" fill="none" stroke="${d}" stroke-width="12"/></g>`;
    case "boat":
      return `<g id="icon-boat"><path d="M62 170h146l-22 44H86Z" fill="${d}"/><path d="M124 58v104" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M132 66v88h74Z" fill="${a}"/><path d="M116 82v72H62Z" fill="#fff" opacity=".9"/></g>`;
    case "crab":
      return `<g id="icon-crab"><ellipse cx="128" cy="166" rx="58" ry="42" fill="${a}"/><circle cx="106" cy="142" r="10" fill="${cream}"/><circle cx="150" cy="142" r="10" fill="${cream}"/><circle cx="106" cy="142" r="5" fill="${ink}"/><circle cx="150" cy="142" r="5" fill="${ink}"/><path d="M70 145 38 114M186 145l32-31" stroke="${d}" stroke-width="12" stroke-linecap="round"/><circle cx="34" cy="108" r="18" fill="${a}"/><circle cx="222" cy="108" r="18" fill="${a}"/></g>`;
    case "shell":
      return `<g id="icon-shell"><path d="M58 205c10-78 48-126 70-126s60 48 70 126Z" fill="${a}"/><path d="M50 204h156" stroke="${d}" stroke-width="12" stroke-linecap="round"/></g>`;
    case "star":
      return `<g id="icon-star"><path d="M128 48 151 111l66 2-52 40 19 64-56-37-56 37 19-64-52-40 66-2Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/></g>`;
    case "wave":
      return `<g id="icon-wave"><path d="M38 168c34-46 78-46 112 0 22 30 48 39 76 12-34 58-100 60-140 22-18-17-34-19-48-6Z" fill="${a}"/><path d="M42 216c32-22 58-22 90 0s58 22 90 0" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round" opacity=".45"/></g>`;
    case "sun":
      return `<g id="icon-sun"><circle cx="128" cy="160" r="54" fill="${a}"/><g stroke="${d}" stroke-width="12" stroke-linecap="round"><path d="M128 60v26M128 234v26M28 160h26M202 160h26M58 90l18 18M180 212l18 18M198 90l-18 18M76 212l-18 18"/></g></g>`;
    case "moon":
      return `<g id="icon-moon"><circle cx="132" cy="154" r="72" fill="${a}"/><circle cx="162" cy="128" r="72" fill="${theme.bg1}"/></g>`;
    case "ball":
      return `<g id="icon-ball"><circle cx="128" cy="160" r="70" fill="${a}" stroke="${d}" stroke-width="8"/><path d="M60 142c42 22 92 22 136 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/></g>`;
    case "apple":
      return `<g id="icon-apple"><path d="M130 108c34-28 84-2 78 54-7 66-52 82-78 58-26 24-71 8-78-58-6-56 44-82 78-54Z" fill="${a}"/><path d="M130 108c-2-26 14-44 34-58" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/><path d="M150 68c28-6 46 8 50 30-27 6-46-6-50-30Z" fill="#58b847"/></g>`;
    case "banana":
      return `<g id="icon-banana"><path d="M50 114c34 86 108 120 168 42-24 70-112 104-178-18Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/></g>`;
    case "cat":
      return `<g id="icon-cat"><path d="M72 118 86 62l42 36 42-36 14 56c24 17 36 41 32 72-8 54-168 54-176 0-4-31 8-55 32-72Z" fill="${a}"/><circle cx="106" cy="152" r="8" fill="${ink}"/><circle cx="150" cy="152" r="8" fill="${ink}"/><path d="M104 190c18 12 30 12 48 0" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/></g>`;
    case "dog":
      return `<g id="icon-dog"><circle cx="128" cy="154" r="58" fill="${a}"/><ellipse cx="72" cy="142" rx="26" ry="48" fill="${d}"/><ellipse cx="184" cy="142" rx="26" ry="48" fill="${d}"/><circle cx="108" cy="146" r="8" fill="${ink}"/><circle cx="148" cy="146" r="8" fill="${ink}"/><ellipse cx="128" cy="170" rx="14" ry="10" fill="${ink}"/></g>`;
    case "bird":
      return `<g id="icon-bird"><ellipse cx="128" cy="164" rx="66" ry="48" fill="${a}"/><path d="M176 150 222 128l-22 36Z" fill="${d}"/><circle cx="154" cy="144" r="8" fill="${ink}"/></g>`;
    case "duck":
      return `<g id="icon-duck"><ellipse cx="126" cy="172" rx="70" ry="44" fill="${a}"/><circle cx="88" cy="132" r="34" fill="${a}"/><path d="M42 132 12 120v24Z" fill="${d}"/><circle cx="98" cy="122" r="7" fill="${ink}"/></g>`;
    case "frog":
      return `<g id="icon-frog"><ellipse cx="128" cy="168" rx="76" ry="52" fill="${a}"/><circle cx="92" cy="118" r="24" fill="${a}"/><circle cx="164" cy="118" r="24" fill="${a}"/><circle cx="92" cy="118" r="10" fill="${cream}"/><circle cx="164" cy="118" r="10" fill="${cream}"/><circle cx="92" cy="118" r="5" fill="${ink}"/><circle cx="164" cy="118" r="5" fill="${ink}"/></g>`;
    case "turtle":
      return `<g id="icon-turtle"><ellipse cx="130" cy="164" rx="70" ry="48" fill="${a}"/><circle cx="204" cy="152" r="22" fill="${a}"/><circle cx="212" cy="146" r="5" fill="${ink}"/><circle cx="78" cy="120" r="15" fill="${d}" opacity=".65"/><circle cx="78" cy="208" r="15" fill="${d}" opacity=".65"/><circle cx="164" cy="120" r="15" fill="${d}" opacity=".65"/><circle cx="164" cy="208" r="15" fill="${d}" opacity=".65"/></g>`;
    case "car":
      return `<g id="icon-car"><path d="M54 166h24l24-38h62l28 38h16c16 0 26 12 26 28v20H30v-20c0-16 10-28 24-28Z" fill="${a}"/><circle cx="78" cy="214" r="18" fill="${d}"/><circle cx="184" cy="214" r="18" fill="${d}"/></g>`;
    case "bus":
      return `<g id="icon-bus"><rect x="42" y="98" width="176" height="118" rx="18" fill="${a}"/><rect x="62" y="120" width="42" height="38" rx="6" fill="#fff" opacity=".8"/><rect x="114" y="120" width="42" height="38" rx="6" fill="#fff" opacity=".8"/><circle cx="82" cy="218" r="16" fill="${d}"/><circle cx="178" cy="218" r="16" fill="${d}"/></g>`;
    case "tree":
      return `<g id="icon-tree"><rect x="116" y="150" width="28" height="76" rx="8" fill="${d}"/><circle cx="104" cy="132" r="40" fill="${a}"/><circle cx="150" cy="126" r="46" fill="${a}"/><circle cx="128" cy="88" r="38" fill="${a}"/></g>`;
    case "flower":
      return `<g id="icon-flower"><path d="M128 172v66" stroke="${d}" stroke-width="10" stroke-linecap="round"/><g fill="${a}"><ellipse cx="128" cy="112" rx="22" ry="46"/><ellipse cx="128" cy="180" rx="22" ry="46"/><ellipse cx="94" cy="146" rx="46" ry="22"/><ellipse cx="162" cy="146" rx="46" ry="22"/></g><circle cx="128" cy="146" r="24" fill="${d}"/></g>`;
    case "book":
      return `<g id="icon-book"><path d="M42 84c34-10 58-2 86 18v128c-28-20-52-28-86-18Z" fill="${a}"/><path d="M214 84c-34-10-58-2-86 18v128c28-20 52-28 86-18Z" fill="#fff" opacity=".88"/></g>`;
    case "bag":
      return `<g id="icon-bag"><rect x="62" y="116" width="132" height="108" rx="18" fill="${a}"/><path d="M92 118c0-44 72-44 72 0" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/></g>`;
    case "cup":
      return `<g id="icon-cup"><path d="M70 104h110l-12 104c-2 18-16 28-34 28H116c-18 0-32-10-34-28Z" fill="${a}"/><path d="M178 134h18c24 0 24 48-4 48h-18" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/></g>`;
    case "milk":
      return `<g id="icon-milk"><path d="M82 90 116 54h74v170H70V112Z" fill="${a}"/><rect x="92" y="132" width="76" height="50" rx="10" fill="#fff" opacity=".88"/><text x="130" y="166" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="22" font-weight="900" fill="${d}">MILK</text></g>`;
    case "cake":
      return `<g id="icon-cake"><rect x="58" y="150" width="142" height="76" rx="14" fill="${a}"/><path d="M58 172c26 20 44-20 70 0s44-20 72 0v-22H58Z" fill="#fff" opacity=".86"/><path d="M128 84v46" stroke="${d}" stroke-width="8" stroke-linecap="round"/><path d="M128 62c14 16 14 28 0 38-14-10-14-22 0-38Z" fill="#ffbd19"/></g>`;
    case "egg":
      return `<g id="icon-egg"><path d="M128 58c48 0 78 66 78 112 0 44-34 72-78 72s-78-28-78-72c0-46 30-112 78-112Z" fill="${cream}" stroke="${d}" stroke-width="8"/><circle cx="128" cy="172" r="34" fill="${a}"/></g>`;
    case "hat":
      return `<g id="icon-hat"><path d="M78 158c8-58 92-58 100 0Z" fill="${a}"/><path d="M36 174c44-20 136-20 184 0 8 4 8 24-4 28-52 14-124 14-176 0-12-4-12-24-4-28Z" fill="${d}"/></g>`;
    case "shoe":
      return `<g id="icon-shoe"><path d="M52 172c48 10 72-20 96-50 20 32 42 50 76 54 10 26-6 48-42 48H62c-28 0-38-34-10-52Z" fill="${a}"/><path d="M46 214h170" stroke="${d}" stroke-width="12" stroke-linecap="round"/></g>`;
    case "hand":
      return `<g id="icon-hand"><path d="M92 154V86c0-18 26-18 26 0v54-66c0-18 28-18 28 0v66-54c0-18 26-18 26 0v78l12-20c10-16 34-4 26 14l-36 70c-10 18-26 28-48 28h-8c-38 0-62-28-62-68v-34c0-18 36-18 36 0Z" fill="${a}" stroke="${d}" stroke-width="8" stroke-linejoin="round"/></g>`;
    case "nose":
      return `<g id="icon-nose"><path d="M130 74c-8 40-14 70-34 104-14 24 2 48 34 42" fill="none" stroke="${a}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 218c24 10 52 0 62-22" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/></g>`;
    default:
      return `<g id="icon-word"><circle cx="128" cy="160" r="56" fill="${a}"/><circle cx="106" cy="146" r="10" fill="${cream}"/></g>`;
  }
}

function createWordImage(word, colorId) {
  // When the word itself is a color name, use that color's own theme for educational clarity!
  const effectiveColorId = (word === "rainbow" || colorWords.includes(word)) ? word : colorId;
  const meta = effectiveColorId === "rainbow" ? RAINBOW_META : (COLOR_CATALOG[effectiveColorId] || COLOR_CATALOG.yellow);
  const theme = meta.theme;
  const title = word.toUpperCase();
  const fontSize = title.length > 9 ? 60 : title.length > 7 ? 74 : title.length > 5 ? 90 : 108;
  const icon = createWordIcon(word, theme, effectiveColorId);
  const pillText = `${meta.label} · ${meta.zh}`;
  const pillBg = effectiveColorId === "white" ? "#e2e8f0" : (effectiveColorId === "rainbow" ? "#a949ef" : meta.theme.accent);
  const pillInk = effectiveColorId === "white" ? "#334155" : "#fff";
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 320" role="img" aria-label="${word}">
  <defs>
    <linearGradient id="word-bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${theme.bg1}"/>
      <stop offset="1" stop-color="${theme.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="740" height="320" rx="44" fill="url(#word-bg)"/>
  <rect x="498" y="28" width="210" height="44" rx="22" fill="${pillBg}"/>
  <text x="603" y="57" text-anchor="middle" font-family="Arial Rounded MT Bold, PingFang SC, sans-serif" font-size="21" font-weight="900" fill="${pillInk}">${pillText}</text>
  ${icon}
  <text x="274" y="206" font-family="Arial Rounded MT Bold, Nunito, Arial, sans-serif" font-size="${fontSize}" font-weight="900" fill="${theme.accent}">${title}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function updateScore(newlyCaughtColor = null) {
  dots.forEach((dot, index) => {
    const colorId = activeColors[index];
    const isDone = Boolean(colorId && caught.has(colorId));
    dot.classList.toggle("done", isDone);
    if (newlyCaughtColor && colorId === newlyCaughtColor) {
      dot.classList.remove("pop");
      void dot.offsetWidth;
      dot.classList.add("pop");
    }
  });
}

function showWord(word, colorId, isBonus = false) {
  clearTimeout(hideWordTimer);
  clearTimeout(resetTimer);
  clearTimeout(wordDelayTimer);
  clearTimeout(wordPlayTimer);
  if (wordShowRaf) { cancelAnimationFrame(wordShowRaf); wordShowRaf = 0; }

  const gen = roundGeneration;
  const effectiveColorId = (word === "rainbow" || colorWords.includes(word)) ? word : colorId;
  const meta = effectiveColorId === "rainbow" ? RAINBOW_META : (COLOR_CATALOG[effectiveColorId] || COLOR_CATALOG.yellow);
  lastWord = word;
  lastVoiceColor = effectiveColorId;

  // Delay card pop slightly so kids savor splash rings, sparkles & callout first!
  wordDelayTimer = window.setTimeout(() => {
    wordDelayTimer = 0;
    if (gen !== roundGeneration) return;
    wordPanel.hidden = false;
    wordPanel.style.setProperty("--card-glow", meta.theme.accent);
    wordImage.src = createWordImage(word, effectiveColorId);
    wordImage.alt = word;
    wordPanel.dataset.color = effectiveColorId;
    wordShowRaf = requestAnimationFrame(() => {
      wordShowRaf = 0;
      if (gen === roundGeneration) wordPanel.classList.add("show");
    });
    wordPlayTimer = window.setTimeout(() => {
      if (gen === roundGeneration) speak(word);
    }, 100);

    const isDone = !isBonus && caught.size >= activeColors.length;
    hideWordTimer = window.setTimeout(() => {
      if (gen !== roundGeneration) return;
      hideWord();
      if (isDone) {
        completeRoundIfReady();
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (gen === roundGeneration) resetRound();
        }, 1550);
      }
    }, isDone ? 2250 : 2150);
  }, 420);
}

function hideWord() {
  clearTimeout(hideWordTimer);
  clearTimeout(wordDelayTimer);
  clearTimeout(wordPlayTimer);
  clearTimeout(speechFallbackTimer);
  wordDelayTimer = 0;
  wordPlayTimer = 0;
  speechFallbackTimer = 0;
  wordRequestId++;
  if (wordShowRaf) { cancelAnimationFrame(wordShowRaf); wordShowRaf = 0; }
  wordPanel.classList.remove("show");
  window.setTimeout(() => {
    if (!wordPanel.classList.contains("show")) wordPanel.hidden = true;
  }, 190);
}

const CATCH_CALLOUTS = ["✨ 钓到啦!", "⭐ 太棒啦!", "🎉 好厉害!"];

function spawnCatchFeedback(element, colorId, isBonus = false) {
  const rect = element.getBoundingClientRect();
  const center = rectCenter(rect);
  const palette = isBonus || colorId === "rainbow"
    ? RAINBOW_META.sparkle
    : (COLOR_CATALOG[colorId]?.sparkle || ["#fff"]);
  const ringColor = isBonus ? "#ffe14d" : (COLOR_CATALOG[colorId]?.fish || "#fff");

  // 2 expanding concentric water splash rings
  for (let r = 0; r < 2; r += 1) {
    const ring = document.createElement("span");
    ring.className = r === 0 ? "splash-ring" : "splash-ring ring-2";
    ring.style.left = `${center.x}px`;
    ring.style.top = `${center.y}px`;
    ring.style.setProperty("--ring-color", ringColor);
    sparkLayer.appendChild(ring);
    ring.addEventListener("animationend", () => ring.remove(), { once: true });
  }

  // 24 mixed star & bubble sparkles
  for (let i = 0; i < 24; i += 1) {
    const spark = document.createElement("span");
    const isStar = i % 2 === 0;
    spark.className = isStar ? "spark star-spark" : "spark";
    spark.style.left = `${center.x}px`;
    spark.style.top = `${center.y}px`;
    spark.style.background = palette[i % palette.length];
    const angle = (Math.PI * 2 * i) / 24 + randomBetween(-0.12, 0.12);
    const dist = isStar ? randomBetween(56, 126) : randomBetween(38, 96);
    spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    sparkLayer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }

  // Bold floating catch toast
  const toast = document.createElement("div");
  toast.className = isBonus ? "catch-callout bonus" : "catch-callout";
  toast.style.left = `${clamp(center.x, 90, Math.max(90, game.clientWidth - 90))}px`;
  toast.style.top = `${clamp(center.y - 26, 70, Math.max(70, game.clientHeight - 120))}px`;
  toast.style.setProperty("--callout-color", isBonus ? "#d946ef" : (COLOR_CATALOG[colorId]?.theme.accent || "#ff8426"));
  toast.textContent = isBonus ? "🌈 彩虹鱼!" : CATCH_CALLOUTS[Math.floor(Math.random() * CATCH_CALLOUTS.length)];
  sparkLayer.appendChild(toast);
  toast.addEventListener("animationend", () => toast.remove(), { once: true });
}

function resetRound() {
  roundGeneration++;
  clearTimeout(resetTimer);
  clearTimeout(wordDelayTimer);
  clearTimeout(wordPlayTimer);
  clearTimeout(hideWordTimer);
  hideCelebrateBanner();
  cancelDrag(false);
  hookReturnTimers.forEach(t => clearTimeout(t));
  hookReturnTimers.clear();
  hookReturnRafs.forEach(raf => cancelAnimationFrame(raf));
  hookReturnRafs.clear();
  roundCompleteHandled = false;
  caught.clear();
  bonusCaught = false;
  document.body.classList.remove("dragging-hook");
  buildRound();
}

function scheduleHookReturn(hook, delayMs) {
  cancelHookReturn(hook);
  const gId = hookGestureIds.get(hook) || 0;
  const t = window.setTimeout(() => {
    hookReturnTimers.delete(hook);
    if ((hookGestureIds.get(hook) || 0) !== gId || activeHook === hook || !hook.isConnected) return;
    hook.classList.remove("success");
    animateHookReturn(hook);
  }, delayMs);
  hookReturnTimers.set(hook, t);
}

function markSuccess(hook, target) {
  const isBonus = target.dataset.bonus === "true";
  const color = target.dataset.color;
  const word = pickWordForColor(color);

  clearAutoBite();
  if (isBonus) {
    bonusCaught = true;
    target.classList.add("caught");
    hook.classList.add("success");
    spawnCatchFeedback(target, "rainbow", true);
    playSfx("bonus");
    showWord(word, "rainbow", true);
    scheduleHookReturn(hook, 520);
    return;
  }

  caught.add(color);
  target.classList.add("caught");
  hook.classList.add("success", "done");
  spawnCatchFeedback(target, color, false);
  playSfx("catch");
  updateScore(color);
  showWord(word, color, false);
  scheduleHookReturn(hook, 560);
}

function markMiss(hook) {
  playSfx("miss");
  hook.classList.add("miss");
  window.setTimeout(() => hook.classList.remove("miss"), 320);
}

function releaseActiveCapture() {
  if (activeCaptureEl && activePointerId !== null) {
    try {
      if (activeCaptureEl.hasPointerCapture?.(activePointerId)) {
        activeCaptureEl.releasePointerCapture(activePointerId);
      }
    } catch {}
  }
  activeCaptureEl = null;
}

function cancelDrag(returnHook = true) {
  clearAutoBite();
  clearTargetHighlights();
  if (!activeHook) return;
  const hook = activeHook;
  releaseActiveCapture();
  activeHook = null;
  activePointerId = null;
  hook.classList.remove("dragging");
  document.body.classList.remove("dragging-hook");
  if (returnHook && hook.isConnected) animateHookReturn(hook);
}

function finishDrag(hook, forcedTarget = null) {
  clearAutoBite();
  clearTargetHighlights();
  const target = forcedTarget && forcedTarget.isConnected ? forcedTarget : nearestFish(hook);
  const validTarget = target && (target.dataset.bonus === "true" ? !bonusCaught : !caught.has(target.dataset.color));
  if (validTarget && (target.dataset.bonus === "true" || target.dataset.color === hook.dataset.color)) {
    markSuccess(hook, target);
    return;
  }
  if (validTarget) markMiss(hook);
  animateHookReturn(hook);
}

function beginDrag(hook, point, pointerId = null, captureEl = null) {
  if (activeHook || hook.classList.contains("done")) return;
  cancelHookReturn(hook);
  clearAutoBite();
  hookGestureIds.set(hook, (hookGestureIds.get(hook) || 0) + 1);
  unlockMediaAudio();
  primeVoices();
  if (!musicOn && !musicUserMuted) startMusic();
  hideWord();
  activeHook = hook;
  activePointerId = pointerId;
  activeCaptureEl = captureEl;
  startX = point.x;
  startY = point.y;
  startDragX = dragValue(hook);
  startPull = pullValue(hook);
  hook.classList.remove("returning", "success");
  hook.classList.add("dragging");
  document.body.classList.add("dragging-hook");
}

function moveDrag(point) {
  if (!activeHook) return;
  const dx = point.x - startX;
  const dy = point.y - startY;
  setPull(activeHook, startPull + dy, startDragX + dx, false);

  const prevMatched = matchedFishEl;
  clearTargetHighlights();
  const near = nearestFish(activeHook);
  if (near) {
    const match = near.dataset.bonus === "true" || near.dataset.color === activeHook.dataset.color;
    near.classList.add(match ? "target-match" : "target-wrong");
    if (match) {
      matchedFishEl = near;
      activeHook.classList.add("locked");
      if (prevMatched !== near || !autoBiteTimer) {
        clearAutoBite();
        const hookRef = activeHook;
        const targetRef = near;
        const genRef = roundGeneration;
        autoBiteTarget = targetRef;
        autoBiteGeneration = genRef;
        autoBiteTimer = window.setTimeout(() => {
          const locked = autoBiteTarget;
          const lockedGen = autoBiteGeneration;
          autoBiteTimer = 0;
          autoBiteTarget = null;
          if (activeHook === hookRef && lockedGen === roundGeneration) {
            endDrag(locked);
          }
        }, 180);
      }
      return;
    }
  }
  clearAutoBite();
}

function endDrag(forcedTarget = null) {
  if (!activeHook) return;
  // Preserve locked target BEFORE clearing highlights so early manual release never swaps targets!
  const lockedTarget = forcedTarget || matchedFishEl;
  clearAutoBite();
  const hook = activeHook;
  releaseActiveCapture();
  activeHook = null;
  activePointerId = null;
  hook.classList.remove("dragging");
  document.body.classList.remove("dragging-hook");
  finishDrag(hook, lockedTarget);
}

function pickNearestEnabledHook(clientX, clientY, fallbackHook) {
  let best = fallbackHook;
  let bestDist = Infinity;
  for (const h of hooks) {
    if (h.classList.contains("done")) continue;
    const head = h.querySelector(".hook-head");
    if (!head) continue;
    const r = head.getBoundingClientRect();
    // Ignore hooks far away vertically (e.g. a returning hook 200px below!)
    if (clientY < r.top - 12 || clientY > r.bottom + 12) continue;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const d = Math.hypot(clientX - cx, clientY - cy);
    if (d < bestDist) {
      bestDist = d;
      best = h;
    }
  }
  return best;
}

function pointFromTouchEvent(event) {
  const touch = event.touches[0] || event.changedTouches[0];
  return touch ? { x: touch.clientX, y: touch.clientY } : null;
}

function onPointerDown(event) {
  if (event.isPrimary === false || activeHook || (event.button !== undefined && event.button !== 0)) return;
  const fallback = event.currentTarget.closest(".hook");
  if (!fallback) return;
  const hook = pickNearestEnabledHook(event.clientX, event.clientY, fallback);
  const captureEl = hook.querySelector(".hook-head") || event.currentTarget;
  beginDrag(hook, { x: event.clientX, y: event.clientY }, event.pointerId, captureEl);
  try { captureEl.setPointerCapture?.(event.pointerId); } catch {}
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
  endDrag();
  event.preventDefault();
}

function onPointerCancel(event) {
  if (!activeHook) return;
  if (activePointerId !== null && event.pointerId !== activePointerId) return;
  cancelDrag(true);
}

function onTouchStart(event) {
  if (activeHook || event.touches.length !== 1) return;
  const touch = event.touches[0];
  const fallback = event.currentTarget.closest(".hook");
  if (!fallback || !touch) return;
  const hook = pickNearestEnabledHook(touch.clientX, touch.clientY, fallback);
  beginDrag(hook, { x: touch.clientX, y: touch.clientY }, touch.identifier, null);
  event.preventDefault();
}

function onTouchMove(event) {
  if (!activeHook) return;
  const touch = Array.from(event.touches).find(t => t.identifier === activePointerId);
  if (!touch) return;
  moveDrag({ x: touch.clientX, y: touch.clientY });
  event.preventDefault();
}

function onTouchEnd(event) {
  if (!activeHook) return;
  const match = Array.from(event.changedTouches).find(t => t.identifier === activePointerId);
  if (!match) return;
  endDrag();
  event.preventDefault();
}

function onTouchCancel(event) {
  if (!activeHook) return;
  const match = Array.from(event.changedTouches).find(t => t.identifier === activePointerId);
  if (!match) return;
  cancelDrag(true);
}

function onMouseDown(event) {
  if (window.PointerEvent || event.button !== 0 || activeHook) return;
  const hook = event.currentTarget.closest(".hook");
  if (!hook) return;
  beginDrag(hook, { x: event.clientX, y: event.clientY }, null, null);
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

if (window.PointerEvent) {
  window.addEventListener("pointermove", onPointerMove, { passive: false });
  window.addEventListener("pointerup", onPointerUp, { passive: false });
  window.addEventListener("pointercancel", onPointerCancel, { passive: false });
} else {
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd, { passive: false });
  window.addEventListener("touchcancel", onTouchCancel, { passive: false });
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
}

document.addEventListener("touchstart", () => { unlockMediaAudio(); }, { capture: true, passive: true });
document.addEventListener("pointerdown", () => { unlockMediaAudio(); }, { capture: true, passive: true });

levelButton?.addEventListener("click", () => {
  cancelDrag(true);
  unlockMediaAudio();
  renderLevelGrid();
  if (levelPanel) levelPanel.hidden = false;
});
closeLevelButton?.addEventListener("click", () => { if (levelPanel) levelPanel.hidden = true; });
levelPanel?.addEventListener("click", (event) => {
  if (event.target === levelPanel) levelPanel.hidden = true;
});
levelGrid?.addEventListener("click", (event) => {
  const slot = event.target.closest(".level-slot[data-level]");
  if (!slot) return;
  unlockMediaAudio();
  playSfx("bonus");
  selectLevel(slot.dataset.level);
});
prevLevelBtn?.addEventListener("click", () => {
  unlockMediaAudio();
  playSfx("bonus");
  selectLevel(level > 1 ? level - 1 : MAX_LEVEL);
});
nextLevelBtn?.addEventListener("click", () => {
  unlockMediaAudio();
  playSfx("bonus");
  selectLevel(level < MAX_LEVEL ? level + 1 : 1);
});
jumpLastLevelBtn?.addEventListener("click", () => {
  unlockMediaAudio();
  playSfx("bonus");
  selectLevel(MAX_LEVEL);
});

soundButton.addEventListener("click", () => { unlockMediaAudio(); toggleMusic(); });
themeButton?.addEventListener("click", () => { cancelDrag(true); unlockMediaAudio(); cycleTheme(); });
albumButton?.addEventListener("click", () => {
  cancelDrag(true);
  unlockMediaAudio();
  updateAlbumUI();
  albumPanel.hidden = false;
});
closeAlbumButton?.addEventListener("click", () => { albumPanel.hidden = true; });
albumPanel?.addEventListener("click", (event) => {
  if (event.target === albumPanel) albumPanel.hidden = true;
});
stickerGrid?.addEventListener("click", (event) => {
  const slot = event.target.closest(".sticker-slot.unlocked");
  if (!slot) return;
  unlockMediaAudio();
  playSfx("catch");
  slot.classList.remove("bounce");
  void slot.offsetWidth;
  slot.classList.add("bounce");
});

packButtons.forEach(button => {
  button.addEventListener("click", () => { unlockMediaAudio(); setWordPack(button.dataset.pack); });
});

replayButton.addEventListener("click", () => { unlockMediaAudio(); speak(lastWord); });
closeWordButton.addEventListener("click", () => {
  const gen = roundGeneration;
  const shouldReset = caught.size >= activeColors.length;
  hideWord();
  if (shouldReset) {
    completeRoundIfReady();
    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      if (gen === roundGeneration) resetRound();
    }, 1550);
  }
});

window.addEventListener("resize", () => {
  cancelDrag(false);
  hooks.forEach(h => cancelHookReturn(h));
  syncHookMetricVars();
  const count = hooks.length;
  if (count) {
    const xs = hookPositions(count);
    hooks.forEach((hook, i) => {
      hook.dataset.hookX = String(xs[i]);
      hook.style.setProperty("--hook-x", `${xs[i]}%`);
      setPull(hook, 0, 0, false);
    });
  }
  const box = fishReachBox();
  fishStates.forEach(state => {
    const rawYPct = percentValue(state.element, "--y", state.homeYPct);
    const clampedY = clamp((game.clientHeight * rawYPct) / 100, box.minY, box.maxY);
    state.homeXPct = percentValue(state.element, "--x", state.homeXPct);
    state.homeYPct = game.clientHeight > 0 ? (clampedY / game.clientHeight) * 100 : rawYPct;
    state.element.style.setProperty("--y", `${state.homeYPct.toFixed(1)}%`);
    resetFishState(state);
  });
});

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener?.("voiceschanged", primeVoices);
}

applyTheme(currentTheme);
updateAlbumUI();
updatePackButtons();
updateLevel();
renderLevelGrid();
buildRound();
requestAnimationFrame(updateFishSwim);
