const game = document.getElementById("game");
const hooksContainer = document.getElementById("hooks");
const fishLayer = document.getElementById("fishLayer");
const scoreDotsEl = document.getElementById("scoreDots");
const levelLabel = document.getElementById("levelLabel");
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
const OCEAN_THEMES = ["sunny", "sunset", "starry", "lagoon"];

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
let startX = 0;
let startY = 0;
let startDragX = 0;
let startPull = 0;
let lastWord = "";
let lastVoiceColor = "yellow";
let hideWordTimer = 0;
let resetTimer = 0;
let celebrateTimer = 0;
let audioContext = null;
let musicGain = null;
let musicTimer = 0;
let musicStep = 0;
let musicOn = false;
let musicUserMuted = false;
let userPickedTheme = false;
let currentTheme = "sunny";

const unlockedStickers = new Set();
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
} catch {}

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
    default:
      return `<svg viewBox="0 0 80 80"><defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#ff5f6d"/><stop offset=".33" stop-color="#ffe95c"/><stop offset=".66" stop-color="#4facfe"/><stop offset="1" stop-color="#a949ef"/></linearGradient></defs><path d="M22 42 8 28v28Z" fill="url(#rb)"/><ellipse cx="44" cy="42" rx="23" ry="15" fill="url(#rb)" stroke="#fff" stroke-width="3"/><path d="M36 27l5-10 4 6 4-8 4 12Z" fill="#ffd166"/><circle cx="58" cy="38" r="3.5" fill="#fff"/><circle cx="59" cy="38" r="1.8" fill="#23152a"/></svg>`;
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

function hookPositions(count) {
  if (count === 4) return [22, 41, 59, 78];
  if (count === 5) return [16, 33, 50, 67, 84];
  return [13, 27.8, 42.6, 57.4, 72.2, 87];
}

function fishSlots(count) {
  if (count === 4) {
    return [
      { x: 26, y: 42 }, { x: 70, y: 54 },
      { x: 30, y: 69 }, { x: 68, y: 80 }
    ];
  }
  if (count === 5) {
    return [
      { x: 24, y: 41 }, { x: 74, y: 48 },
      { x: 46, y: 60 }, { x: 26, y: 74 },
      { x: 72, y: 80 }
    ];
  }
  return [
    { x: 22, y: 40 }, { x: 76, y: 43 },
    { x: 48, y: 55 }, { x: 24, y: 69 },
    { x: 74, y: 72 }, { x: 49, y: 81 }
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

  hooksContainer.innerHTML = hookOrder.map((colorId, i) => {
    const c = COLOR_CATALOG[colorId];
    return `<button class="hook" type="button" data-color="${colorId}" data-word="${colorId}" style="--hook-x:${xs[i]}%; --hook-fill:${c.hookFill};" aria-label="${colorId} hook">
      <span class="cord"></span>
      <span class="hook-head">
        <span class="ring"></span>
        <span class="j-hook"></span>
      </span>
      <span class="hook-tip"></span>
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
    fishHtml.push(`<article class="fish fish-rainbow shape-rainbow" data-color="rainbow" data-bonus="true" style="--x:50%; --y:49%; --fish:#ff8cc6; --fish-dark:#7b35d8; --fish-accent:#ffe14d; --scale:0.96;" aria-label="rainbow bonus fish">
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
    hook.addEventListener("pointerdown", onPointerDown);
    hook.addEventListener("touchstart", onTouchStart, { passive: false });
    hook.addEventListener("mousedown", onMouseDown);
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
  return 1 + Math.min(level - 1, 8) * 0.1;
}

function completeRoundIfReady() {
  if (caught.size < activeColors.length || roundCompleteHandled) return false;
  roundCompleteHandled = true;
  const newSticker = unlockNextSticker();
  const prevLevel = level;
  level = Math.min(level + 1, 9);
  updateLevel();
  if (!userPickedTheme) {
    applyTheme(OCEAN_THEMES[(level - 1) % OCEAN_THEMES.length]);
  }
  playSfx("levelup");
  burstConfetti();
  showCelebrateBanner(prevLevel, newSticker);
  return true;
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
  }, 1650);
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
  currentPack = pack;
  level = 1;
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

function setPull(hook, value, dragX = dragValue(hook), returning = false) {
  const maxPull = Math.max(160, game.clientHeight - 170);
  const maxDrag = Math.max(140, game.clientWidth * 0.44);
  const pull = clamp(value, 0, maxPull);
  const x = clamp(dragX, -maxDrag, maxDrag);
  const baseLine = pull + Math.min(120, Math.max(82, game.clientWidth * 0.08));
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
  let best = null;

  for (const target of fish) {
    const color = target.dataset.color;
    const isBonus = target.dataset.bonus === "true";
    if (isBonus && bonusCaught) continue;
    if (!isBonus && caught.has(color)) continue;
    const rect = target.getBoundingClientRect();
    const center = rectCenter(rect);
    const radius = Math.max(rect.width, rect.height) * 0.56;
    const d = distance(tip, center);
    const withinBox = tip.x >= rect.left - 24 && tip.x <= rect.right + 24 && tip.y >= rect.top - 26 && tip.y <= rect.bottom + 26;
    if ((d <= radius || withinBox) && (!best || d < best.distance)) {
      best = { target, distance: d };
    }
  }
  return best && best.target;
}

function clearTargetHighlights() {
  fish.forEach(el => el.classList.remove("target-match", "target-wrong"));
}

function fishHome(state) {
  return {
    x: game.clientWidth * state.homeXPct / 100,
    y: game.clientHeight * state.homeYPct / 100
  };
}

function fishSwimBounds(state) {
  const home = fishHome(state);
  const margin = Math.max(46, game.clientWidth * 0.06);
  const waterTop = Math.max(195, game.clientHeight * 0.3);
  const waterBottom = game.clientHeight * 0.86;
  const levelRange = 1 + Math.min(level - 1, 6) * 0.04;
  const radiusX = clamp(game.clientWidth * 0.14 * levelRange, 48, 190);
  const radiusY = clamp(game.clientHeight * 0.065 * levelRange, 28, 86);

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
  state.duration = randomBetween(4200, 7600) / levelSpeedMultiplier();
  state.nextAt = state.startedAt + state.duration + randomBetween(240, 820);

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
    if (state.isBonus ? bonusCaught : caught.has(state.color)) continue;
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
    const isBonus = element.dataset.bonus === "true";
    const meta = COLOR_CATALOG[color];
    const state = {
      element,
      color,
      isBonus,
      homeXPct: percentValue(element, "--x", 50),
      homeYPct: percentValue(element, "--y", 60),
      baseDirection: meta ? meta.baseDirection : 1,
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

function primeMediaEl(el, preserveSrc = false) {
  try {
    if (preserveSrc) {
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
  const meta = colorId === "rainbow" ? RAINBOW_META : (COLOR_CATALOG[colorId] || COLOR_CATALOG.yellow);
  const theme = meta.theme;
  const title = word.toUpperCase();
  const fontSize = title.length > 9 ? 60 : title.length > 7 ? 74 : title.length > 5 ? 90 : 108;
  const icon = createWordIcon(word, theme, colorId);
  const pillText = `${meta.label} · ${meta.zh}`;
  const pillBg = colorId === "white" ? "#e2e8f0" : (colorId === "rainbow" ? "#a949ef" : meta.theme.accent);
  const pillInk = colorId === "white" ? "#334155" : "#fff";
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 320" role="img" aria-label="${word}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${theme.bg1}"/>
      <stop offset="1" stop-color="${theme.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="740" height="320" rx="44" fill="url(#bg)"/>
  <rect x="498" y="28" width="210" height="44" rx="22" fill="${pillBg}"/>
  <text x="603" y="57" text-anchor="middle" font-family="Arial Rounded MT Bold, PingFang SC, sans-serif" font-size="21" font-weight="900" fill="${pillInk}">${pillText}</text>
  ${icon}
  <text x="274" y="206" font-family="Arial Rounded MT Bold, Nunito, Arial, sans-serif" font-size="${fontSize}" font-weight="900" fill="${theme.accent}">${title}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function updateScore() {
  dots.forEach((dot, index) => {
    const colorId = activeColors[index];
    dot.classList.toggle("done", Boolean(colorId && caught.has(colorId)));
  });
}

function showWord(word, colorId, isBonus = false) {
  clearTimeout(hideWordTimer);
  clearTimeout(resetTimer);
  lastWord = word;
  lastVoiceColor = colorId;
  wordPanel.hidden = false;
  wordImage.src = createWordImage(word, colorId);
  wordImage.alt = word;
  wordPanel.dataset.color = colorId;
  requestAnimationFrame(() => wordPanel.classList.add("show"));
  clearTimeout(wordPlayTimer);
  wordPlayTimer = window.setTimeout(() => speak(word), 160);

  const isDone = !isBonus && caught.size >= activeColors.length;
  hideWordTimer = window.setTimeout(() => {
    hideWord();
    if (isDone) {
      completeRoundIfReady();
      resetTimer = window.setTimeout(resetRound, 1550);
    }
  }, isDone ? 2400 : 2300);
}

function hideWord() {
  clearTimeout(hideWordTimer);
  wordPanel.classList.remove("show");
  window.setTimeout(() => {
    if (!wordPanel.classList.contains("show")) wordPanel.hidden = true;
  }, 190);
}

function sparkleAt(element, colorId) {
  const rect = element.getBoundingClientRect();
  const center = rectCenter(rect);
  const palette = colorId === "rainbow"
    ? RAINBOW_META.sparkle
    : (COLOR_CATALOG[colorId]?.sparkle || ["#fff"]);

  for (let i = 0; i < 16; i += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${center.x}px`;
    spark.style.top = `${center.y}px`;
    spark.style.background = palette[i % palette.length];
    spark.style.setProperty("--dx", `${Math.cos(i * 0.78) * (52 + i * 2.5)}px`);
    spark.style.setProperty("--dy", `${Math.sin(i * 0.78) * (40 + i * 2)}px`);
    sparkLayer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }
}

function resetRound() {
  clearTimeout(resetTimer);
  clearTargetHighlights();
  roundCompleteHandled = false;
  caught.clear();
  bonusCaught = false;
  document.body.classList.remove("dragging-hook");
  buildRound();
}

function markSuccess(hook, target) {
  const isBonus = target.dataset.bonus === "true";
  const color = target.dataset.color;
  const word = pickWordForColor(color);

  if (isBonus) {
    bonusCaught = true;
    target.classList.add("caught");
    hook.classList.add("success");
    sparkleAt(target, "rainbow");
    playSfx("bonus");
    showWord(word, "rainbow", true);
    // Do NOT lock the hook — it returns ready to catch its own color!
    window.setTimeout(() => {
      setPull(hook, 0, 0, true);
      hook.classList.remove("success");
    }, 520);
    return;
  }

  caught.add(color);
  target.classList.add("caught");
  hook.classList.add("success", "done");
  sparkleAt(target, color);
  playSfx("catch");
  updateScore();
  showWord(word, color, false);

  window.setTimeout(() => {
    setPull(hook, 0, 0, true);
    hook.classList.remove("success");
  }, 560);
}

function markMiss(hook) {
  playSfx("miss");
  hook.classList.add("miss");
  window.setTimeout(() => hook.classList.remove("miss"), 320);
}

function finishDrag(hook) {
  clearTargetHighlights();
  const target = nearestFish(hook);
  if (target && (target.dataset.bonus === "true" || target.dataset.color === hook.dataset.color)) {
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

  clearTargetHighlights();
  const near = nearestFish(activeHook);
  if (near) {
    const match = near.dataset.bonus === "true" || near.dataset.color === activeHook.dataset.color;
    near.classList.add(match ? "target-match" : "target-wrong");
  }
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
  try { hook.setPointerCapture?.(event.pointerId); } catch { activePointerId = event.pointerId; }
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
  const point = pointFromTouchEvent(event);
  if (!point) return;
  beginDrag(event.currentTarget, point, null);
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
themeButton?.addEventListener("click", () => { unlockMediaAudio(); cycleTheme(); });
albumButton?.addEventListener("click", () => {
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
  const shouldReset = caught.size >= activeColors.length;
  hideWord();
  if (shouldReset) {
    completeRoundIfReady();
    resetTimer = window.setTimeout(resetRound, 1550);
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

applyTheme(currentTheme);
updateAlbumUI();
updatePackButtons();
updateLevel();
buildRound();
requestAnimationFrame(updateFishSwim);
