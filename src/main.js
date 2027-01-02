import './style.css';

const LAST_PLAYED_KEY = 'kids-game-hub:last-played';

const games = [
  {
    id: 'ultraman-battle',
    title: '奥特曼 · 打怪兽',
    tag: '6 位奥特曼 · 小芽童声 · 超级必杀',
    desc: '选迪迦、赛罗、赛文、初代、艾斯或泰罗出战，发必杀光线打跑小怪兽！',
    href: './games/ultraman-battle/index.html',
    bg: 'linear-gradient(135deg, #5d8bff 0%, #7d56e8 55%, #e85d99 100%)',
    shadow: '#3e358c',
    tagBg: '#efe8ff',
    tagInk: '#3d2580',
    btnBg: 'linear-gradient(180deg, #ff7b52, #e53f3c)',
    btnShadow: '#9e2121',
    svg: `
      <svg viewBox="0 0 140 120" aria-hidden="true">
        <defs>
          <linearGradient id="umBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#fffef0"/>
            <stop offset="0.45" stop-color="#69f0ff"/>
            <stop offset="1" stop-color="#69f0ff" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect x="74" y="64" width="60" height="14" rx="7" fill="url(#umBeam)"/>
        <circle cx="76" cy="71" r="10" fill="#fffdf0" opacity="0.9"/>
        <path d="M52 24 C56 9 62 9 66 24 Z" fill="#eef3fa" stroke="#2a243b" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="59" cy="44" rx="22" ry="20" fill="#eef3fa" stroke="#2a243b" stroke-width="4.2"/>
        <path d="M39 36 C44 26 52 28 54 38 L41 44 Z" fill="#794ee0"/>
        <path d="M79 36 C74 26 66 28 64 38 L77 44 Z" fill="#794ee0"/>
        <path d="M59 26 L63 34 L59 38 L55 34 Z" fill="#fff494" stroke="#2a243b" stroke-width="2"/>
        <ellipse cx="50" cy="45" rx="6.5" ry="5" transform="rotate(-10 50 45)" fill="#fff294" stroke="#2a243b" stroke-width="2.6"/>
        <ellipse cx="68" cy="45" rx="6.5" ry="5" transform="rotate(10 68 45)" fill="#fff294" stroke="#2a243b" stroke-width="2.6"/>
        <path d="M43 64 H75 L71 96 H47 Z" fill="#e04040" stroke="#2a243b" stroke-width="4" stroke-linejoin="round"/>
        <path d="M44 82 H74 L71 96 H47 Z" fill="#794ee0"/>
        <path d="M47 65 L59 77 L71 65" fill="none" stroke="#ffd447" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="59" cy="77" r="6" fill="#46ebff" stroke="#2a243b" stroke-width="2.8"/>
        <path d="M114 22 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z" fill="#ffe44f" stroke="#7a4212" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
  {
    id: 'ocean', title: '鲨鱼抓章鱼', tag: '8 关 · 6 位海洋伙伴',
    desc: '按住上浮，松手下潜。游满 8 秒，喷一团墨汁，把鲨鱼甩在后面！',
    href: './games/ocean/index.html?v=ipad4', bg: 'linear-gradient(#75efdd, #159acf 70%, #1676b6)',
    shadow: '#277dac', tagBg: '#d5f7fc', tagInk: '#005b83',
    btnBg: 'linear-gradient(#20c8d3,#088ebc)', btnShadow: '#006b98',
    svg: '<img class="shark" src="./games/ocean/portraits/shark.webp" alt=""><img class="diver" src="./games/ocean/portraits/octopus.webp" alt="">',
  },
  {
    id: 'puzzle', title: '自然拼图乐园', tag: '91 张彩色拼图 · 含 30 张恐龙',
    desc: '拼 30 张恐龙、花朵和海底动物！新增 20 张恐龙拖拽拼图，还能点两块换位置。',
    href: './games/puzzle/index.html?v=dino20', bg: 'linear-gradient(135deg,#bddf57,#43be85)',
    shadow: '#31976f', tagBg: '#e8f7c9', tagInk: '#336428',
    btnBg: 'linear-gradient(#62ce64,#29ad70)', btnShadow: '#208355',
    svg: '<img class="pic a" src="./games/puzzle/plants/art/sunflower.svg" alt=""><img class="pic b" src="./games/puzzle/animals/art/panda.svg" alt="">',
  },
  {
    id: 'draw', title: '小鱼涂色房', tag: '38 张涂色画 · 颜料混色 · 自由画',
    desc: '红黄蓝颜料能混出不同颜色！10 张趣味涂色 + 28 张彩虹画室模板，还能自由画画贴贴纸。',
    href: './games/draw/index.html?v=mix1', bg: 'linear-gradient(135deg,#ffb2bc,#db7ccb)',
    shadow: '#b84989', tagBg: '#ffe2f4', tagInk: '#952f6c',
    btnBg: 'linear-gradient(#ff8bc5,#e54893)', btnShadow: '#b72978',
    svg: `<svg viewBox="0 0 140 130" aria-hidden="true">
     <path d="M77 9C36-1 2 35 6 74C10 110 57 129 83 117Q105 109 89 90Q74 68 108 68C144 67 131 20 77 9Z" fill="#fff6dd" stroke="#752f60" stroke-width="5"/>
     <circle cx="40" cy="44" r="12" fill="#ff5a5d"/><circle cx="73" cy="31" r="12" fill="#ffbc1a"/>
     <circle cx="29" cy="76" r="12" fill="#1de6be"/><circle cx="55" cy="98" r="12" fill="#4a88ff"/>
     <circle cx="68" cy="65" r="11" fill="#eb91c3" stroke="#752f60" stroke-width="4"/>
     <g transform="rotate(31 98 65)" stroke="#752f60" stroke-width="4"><rect x="91" y="5" width="18" height="83" rx="9" fill="#ffe553"/><rect x="89" y="69" width="22" height="22" rx="4" fill="#dceefd"/><path d="M108 87Q127 123 87 120Q97 116 90 105Q84 89 98 87Z" fill="#447cee"/></g></svg>`,
  },
  {
    id: 'color-fishing',
    title: '颜色钓鱼小游戏',
    tag: '10种颜色 · 自由选关 · 海洋贴纸',
    desc: '10 种彩色小鱼和彩虹彩蛋鱼！9 关随时选、换海底场景、集贴纸、听真人英语。',
    href: './games/color-fishing/index.html',
    bg: 'linear-gradient(135deg, #5bd6ff 0%, #2ca7e0 100%)',
    shadow: '#2782b0',
    tagBg: '#dff5ff',
    tagInk: '#136089',
    btnBg: 'linear-gradient(180deg, #32b9f2, #1891cc)',
    btnShadow: '#126b99',
    svg: `
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <path d="M64 8 v32 c0 12 18 14 18 0" fill="none" stroke="#fff7d6" stroke-width="6" stroke-linecap="round"/>
        <circle cx="64" cy="14" r="6" fill="#ffd166" stroke="#fff" stroke-width="3"/>
        <path d="M26 78 C38 50 78 48 92 78 C78 108 38 106 26 78 Z" fill="#ffbd19" stroke="#fff" stroke-width="5"/>
        <path d="M90 78 L112 60 L108 96 Z" fill="#ff8f1f" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="48" cy="74" r="7" fill="#fff"/>
        <circle cx="46" cy="74" r="3.5" fill="#3a2614"/>
        <circle cx="32" cy="54" r="5" fill="#fff" opacity="0.8"/>
        <circle cx="22" cy="40" r="3.5" fill="#fff" opacity="0.7"/>
      </svg>
    `,
  },
  {
    id: 'wolf-rabbit',
    title: '狼抓兔子 · 3D 动物园',
    tag: '六大地图 · 小芽童声版',
    desc: '可爱 3D 森林和动物园六张地图，听小芽童声一起闯关救小兔。',
    href: './games/wolf-rabbit/index.html',
    bg: 'linear-gradient(135deg, #ffd166 0%, #ff8c42 100%)',
    shadow: '#c96b28',
    tagBg: '#fff1d4',
    tagInk: '#9c4a12',
    btnBg: 'linear-gradient(180deg, #ff9f43, #f0721d)',
    btnShadow: '#b8500b',
    svg: `
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <ellipse cx="48" cy="34" rx="11" ry="25" transform="rotate(-10 48 34)" fill="#fffdf8" stroke="#7c4b2d" stroke-width="4.5"/>
        <ellipse cx="48" cy="36" rx="5.5" ry="15" transform="rotate(-10 48 36)" fill="#ffb3c1"/>
        <ellipse cx="80" cy="34" rx="11" ry="25" transform="rotate(10 80 34)" fill="#fffdf8" stroke="#7c4b2d" stroke-width="4.5"/>
        <ellipse cx="80" cy="36" rx="5.5" ry="15" transform="rotate(10 80 36)" fill="#ffb3c1"/>
        <circle cx="64" cy="74" r="33" fill="#fffdf8" stroke="#7c4b2d" stroke-width="5"/>
        <circle cx="52" cy="70" r="5" fill="#4f311c"/>
        <circle cx="76" cy="70" r="5" fill="#4f311c"/>
        <ellipse cx="64" cy="80" rx="5.5" ry="4" fill="#ff8fab"/>
        <circle cx="42" cy="80" r="6" fill="#ffccd5" opacity="0.85"/>
        <circle cx="86" cy="80" r="6" fill="#ffccd5" opacity="0.85"/>
        <path d="M58 86 Q64 92 70 86" fill="none" stroke="#4f311c" stroke-width="4" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: 'star-lawn-3d',
    title: '星星草坪 · 立体花园',
    tag: '3D 互动 · 小芽童声',
    desc: '会发光的 3D 小花园，听小芽童声指引、收星星，保护立体草坪。',
    href: './games/star-lawn-3d/index.html',
    bg: 'linear-gradient(135deg, #8ee86d 0%, #34b86a 100%)',
    shadow: '#278b4f',
    tagBg: '#e4f9df',
    tagInk: '#1e6e3c',
    btnBg: 'linear-gradient(180deg, #48c96b, #28a14c)',
    btnShadow: '#1a7536',
    svg: `
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <rect x="59" y="64" width="10" height="44" rx="5" fill="#2c8f41"/>
        <ellipse cx="44" cy="88" rx="16" ry="9" transform="rotate(-24 44 88)" fill="#58d669" stroke="#fff" stroke-width="3.5"/>
        <ellipse cx="84" cy="88" rx="16" ry="9" transform="rotate(24 84 88)" fill="#58d669" stroke="#fff" stroke-width="3.5"/>
        <path d="M64 14 L73 37 L98 38 L78 53 L85 76 L64 62 L43 76 L50 53 L30 38 L55 37 Z"
              fill="#ffe45c" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="56" cy="46" r="4" fill="#6d4117"/>
        <circle cx="72" cy="46" r="4" fill="#6d4117"/>
        <path d="M58 54 Q64 59 70 54" fill="none" stroke="#6d4117" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: 'star-lawn-2d',
    title: '星星草坪 · 花园闯关',
    tag: '2D 闯关 · 小芽童声',
    desc: '轻巧好上手的 2D 草坪闯关版，配小芽童声提示，手机也能畅玩。',
    href: './games/star-lawn-2d/index.html',
    bg: 'linear-gradient(135deg, #6ce5c7 0%, #24b0a8 100%)',
    shadow: '#1a827d',
    tagBg: '#dcf8f6',
    tagInk: '#126360',
    btnBg: 'linear-gradient(180deg, #2cc2b8, #1c9690)',
    btnShadow: '#136b67',
    svg: `
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <rect x="20" y="76" width="88" height="30" rx="14" fill="#64d96b" stroke="#fff" stroke-width="4.5"/>
        <circle cx="48" cy="54" r="22" fill="#ffe156" stroke="#fff" stroke-width="4.5"/>
        <circle cx="41" cy="51" r="3.5" fill="#613a18"/>
        <circle cx="55" cy="51" r="3.5" fill="#613a18"/>
        <path d="M43 60 Q48 65 53 60" fill="none" stroke="#613a18" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M88 30 L94 46 L110 47 L97 56 L101 72 L88 63 L75 72 L79 56 L66 47 L82 46 Z"
              fill="#fff7a8" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
  {
    id: 'lawn-atlas',
    title: '草坪伙伴图鉴',
    tag: '24株植物 + 7位动物 · 小芽童声',
    desc: '翻开会说话的草坪大百科，听小芽童声介绍 24 株植物和 7 位动物伙伴。',
    href: './games/lawn-atlas/index.html',
    bg: 'linear-gradient(135deg, #c09eff 0%, #8667f2 100%)',
    shadow: '#6045bd',
    tagBg: '#efe8ff',
    tagInk: '#4f35a6',
    btnBg: 'linear-gradient(180deg, #987aff, #7453e8)',
    btnShadow: '#5135b3',
    svg: `
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <rect x="24" y="28" width="40" height="72" rx="10" fill="#fffaf0" stroke="#fff" stroke-width="4"/>
        <rect x="64" y="28" width="40" height="72" rx="10" fill="#fff1c9" stroke="#fff" stroke-width="4"/>
        <line x1="64" y1="28" x2="64" y2="100" stroke="#d5b8ff" stroke-width="5"/>
        <circle cx="44" cy="58" r="11" fill="#78e06c"/>
        <rect x="41" y="69" width="6" height="16" rx="3" fill="#3da84a"/>
        <rect x="74" y="48" width="20" height="6" rx="3" fill="#b48eff"/>
        <rect x="74" y="62" width="16" height="6" rx="3" fill="#ff9f6e"/>
        <rect x="74" y="76" width="18" height="6" rx="3" fill="#68d1ff"/>
        <circle cx="96" cy="24" r="9" fill="#ffd95a" stroke="#fff" stroke-width="3"/>
      </svg>
    `,
  },
];

let lastPlayedId = '';
try {
  lastPlayedId = localStorage.getItem(LAST_PLAYED_KEY) || '';
} catch {
  // Ignore storage restrictions
}

const grid = document.getElementById('gameGrid');
grid.innerHTML = games
  .map(
    (g) => `
    <a class="card" href="${g.href}" data-game-id="${g.id}"
       style="--card-bg:${g.bg};--card-shadow:${g.shadow};--tag-bg:${g.tagBg};--tag-ink:${g.tagInk};--btn-bg:${g.btnBg};--btn-shadow:${g.btnShadow};">
      <div class="card-art">
        ${lastPlayedId === g.id ? '<span class="last-badge">⭐ 上次在玩</span>' : ''}
        ${g.svg}
      </div>
      <div class="card-body">
        <span class="card-tag">${g.tag}</span>
        <h2 class="card-title">${g.title}</h2>
        <p class="card-desc">${g.desc}</p>
        <span class="play-pill">▶ 开始玩</span>
      </div>
    </a>
  `,
  )
  .join('');

grid.addEventListener('click', (event) => {
  const card = event.target.closest('a[data-game-id]');
  if (!card) return;
  try {
    localStorage.setItem(LAST_PLAYED_KEY, card.dataset.gameId);
  } catch {
    // Ignore storage restrictions
  }
});

const installBtn = document.getElementById('installBtn');
const installDialog = document.getElementById('installDialog');
const closeDialogBtn = document.getElementById('closeDialogBtn');
const confirmDialogBtn = document.getElementById('confirmDialogBtn');

installBtn?.addEventListener('click', () => {
  if (typeof installDialog?.showModal === 'function') {
    installDialog.showModal();
  }
});

closeDialogBtn?.addEventListener('click', () => installDialog?.close());
confirmDialogBtn?.addEventListener('click', () => installDialog?.close());
installDialog?.addEventListener('click', (event) => {
  if (event.target === installDialog) installDialog.close();
});
