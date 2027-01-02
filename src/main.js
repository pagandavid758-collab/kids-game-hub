import './style.css';

const LAST_PLAYED_KEY = 'kids-game-hub:last-played';

const games = [
  {
    id: 'ultraman-fps',
    title: '奥特曼 · 第一视角打怪兽',
    tag: '第一视角 · 3位奥特曼 · 冰冻与必杀',
    desc: '戴上奥特曼目镜，点一下发射光线、冰冻光环和超级必杀，保护阳光城市！',
    href: './games/ultraman-fps/index.html',
    bg: 'linear-gradient(135deg, #4b9eff 0%, #6d5eff 55%, #ff6399 100%)',
    shadow: '#3b3794',
    tagBg: '#e8efff',
    tagInk: '#2a3c9e',
    btnBg: 'linear-gradient(180deg, #ff6c5c, #e53953)',
    btnShadow: '#9e1c33',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><defs><linearGradient id="fpsRay" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fffef2"/><stop offset="0.55" stop-color="#69f0ff"/><stop offset="1" stop-color="#69f0ff" stop-opacity="0"/></linearGradient></defs><circle cx="70" cy="44" r="24" fill="none" stroke="#fff7a8" stroke-width="3.5" stroke-dasharray="7 5"/><circle cx="70" cy="44" r="15" fill="#7be05c" stroke="#2c3e26" stroke-width="3.2"/><circle cx="64" cy="42" r="3.5" fill="#fff"/><circle cx="76" cy="42" r="3.5" fill="#fff"/><circle cx="64" cy="42" r="1.8" fill="#2c3e26"/><circle cx="76" cy="42" r="1.8" fill="#2c3e26"/><path d="M65 50 Q70 54 75 50" fill="none" stroke="#2c3e26" stroke-width="2.6" stroke-linecap="round"/><path d="M30 100 L68 48 L78 54 L46 108 Z" fill="url(#fpsRay)"/><g transform="rotate(-16 26 96)"><rect x="14" y="68" width="24" height="44" rx="10" fill="#eef4fc" stroke="#2a243b" stroke-width="3.5"/><rect x="16" y="76" width="20" height="8" rx="3" fill="#ffd447"/><rect x="16" y="88" width="20" height="10" rx="3" fill="#794ee0"/></g><g transform="rotate(16 114 96)"><rect x="102" y="68" width="24" height="44" rx="10" fill="#eef4fc" stroke="#2a243b" stroke-width="3.5"/><rect x="104" y="76" width="20" height="8" rx="3" fill="#ffd447"/><rect x="104" y="88" width="20" height="10" rx="3" fill="#e53f3c"/></g><circle cx="70" cy="14" r="7" fill="#46ebff" stroke="#fff" stroke-width="3"/></svg>`,
  },
  {
    id: 'claw-machine',
    title: '魔法抓娃娃机',
    tag: '4台主题机 · 恐龙·奥特曼·植物',
    desc: '选恐龙、奥特曼、阳光植物或彩虹惊喜机，左右对准下爪，把萌萌娃娃抱回家！',
    href: './games/claw-machine/index.html',
    bg: 'linear-gradient(135deg, #ff9bd2 0%, #ff7a8a 52%, #ffb85c 100%)',
    shadow: '#b84266',
    tagBg: '#ffe6f2',
    tagInk: '#9c2557',
    btnBg: 'linear-gradient(180deg, #ff6b8b, #e03c68)',
    btnShadow: '#9e1f45',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><rect x="26" y="12" width="88" height="96" rx="16" fill="#ff5e84" stroke="#5c2438" stroke-width="4"/><rect x="35" y="24" width="70" height="62" rx="10" fill="#e8fbff" stroke="#5c2438" stroke-width="3.5"/><line x1="70" y1="24" x2="70" y2="44" stroke="#7c6370" stroke-width="4"/><circle cx="70" cy="44" r="6" fill="#ffd447" stroke="#5c2438" stroke-width="3"/><path d="M64 48 L54 60 L60 66 M76 48 L86 60 L80 66" fill="none" stroke="#5c2438" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="70" cy="72" r="14" fill="#68d96b" stroke="#2d5c32" stroke-width="3"/><circle cx="65" cy="70" r="2.5" fill="#2d5c32"/><circle cx="75" cy="70" r="2.5" fill="#2d5c32"/><path d="M66 76 Q70 79 74 76" fill="none" stroke="#2d5c32" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="76" r="9" fill="#ffe156" stroke="#8c5a14" stroke-width="2.6"/><circle cx="92" cy="76" r="9" fill="#6cc4ff" stroke="#1e5c8c" stroke-width="2.6"/><circle cx="54" cy="97" r="6" fill="#ffe156" stroke="#5c2438" stroke-width="2.5"/><rect x="74" y="92" width="24" height="10" rx="5" fill="#ffdfea" stroke="#5c2438" stroke-width="2.5"/></svg>`,
  },
  {
    id: 'whack-monster',
    title: '小怪兽敲敲乐',
    tag: '慢悠悠/开心跳 · 萌萌软锤',
    desc: '调皮小怪兽从草洞探头啦！用软软玩具锤轻轻敲它，遇到小兔好朋友就笑一笑。',
    href: './games/whack-monster/index.html',
    bg: 'linear-gradient(135deg, #8ae66e 0%, #3ec77c 100%)',
    shadow: '#278753',
    tagBg: '#e4fad9',
    tagInk: '#1f6b3c',
    btnBg: 'linear-gradient(180deg, #ffbe3d, #f08c18)',
    btnShadow: '#b05d09',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><ellipse cx="64" cy="92" rx="44" ry="15" fill="#5c361e" stroke="#3c2211" stroke-width="4"/><path d="M38 90 C38 48 90 48 90 90 Z" fill="#9b6bff" stroke="#3c225c" stroke-width="4"/><polygon points="64,26 52,52 76,52" fill="#ffd94a" stroke="#3c225c" stroke-width="3.2" stroke-linejoin="round"/><circle cx="64" cy="24" r="5" fill="#ff6b9d" stroke="#3c225c" stroke-width="2.5"/><circle cx="53" cy="68" r="6.5" fill="#fff"/><circle cx="75" cy="68" r="6.5" fill="#fff"/><circle cx="54" cy="68" r="3.2" fill="#2c1942"/><circle cx="74" cy="68" r="3.2" fill="#2c1942"/><path d="M58 79 Q64 85 70 79" fill="none" stroke="#2c1942" stroke-width="3" stroke-linecap="round"/><g transform="rotate(28 106 54)"><rect x="102" y="42" width="10" height="44" rx="5" fill="#ff9f43" stroke="#5c361e" stroke-width="3"/><rect x="86" y="24" width="42" height="24" rx="10" fill="#ffe156" stroke="#5c361e" stroke-width="3.5"/></g></svg>`,
  },
  {
    id: 'bubble-pop',
    title: '彩虹泡泡消消乐',
    tag: '3大场景 · 2个就消 · 万能彩虹球',
    desc: '帮小恐龙瞄准发射彩色泡泡，凑齐 2 个同色就能砰砰消掉，还有彩虹万能泡泡！',
    href: './games/bubble-pop/index.html',
    bg: 'linear-gradient(135deg, #6be3ff 0%, #5ea8ff 55%, #a77dff 100%)',
    shadow: '#3b64b8',
    tagBg: '#e4f5ff',
    tagInk: '#1c5899',
    btnBg: 'linear-gradient(180deg, #52b8ff, #3080e8)',
    btnShadow: '#1e54a8',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><circle cx="44" cy="34" r="18" fill="#ff6688" stroke="#fff" stroke-width="3.5"/><circle cx="78" cy="34" r="18" fill="#ffd94a" stroke="#fff" stroke-width="3.5"/><circle cx="106" cy="52" r="16" fill="#4cc9ff" stroke="#fff" stroke-width="3.5"/><circle cx="62" cy="60" r="17" fill="#63e072" stroke="#fff" stroke-width="3.5"/><circle cx="38" cy="28" r="4.5" fill="#fff" opacity="0.75"/><circle cx="72" cy="28" r="4.5" fill="#fff" opacity="0.75"/><circle cx="56" cy="54" r="4" fill="#fff" opacity="0.75"/><circle cx="70" cy="96" r="16" fill="#63e072" stroke="#265c2c" stroke-width="3.5"/><circle cx="64" cy="94" r="3" fill="#265c2c"/><circle cx="76" cy="94" r="3" fill="#265c2c"/><path d="M66 101 Q70 104 74 101" fill="none" stroke="#265c2c" stroke-width="2.6" stroke-linecap="round"/><circle cx="70" cy="79" r="3" fill="#ff6688"/><circle cx="70" cy="70" r="3" fill="#ffd94a"/></svg>`,
  },
  {
    id: 'dino-memory',
    title: '恐龙翻翻乐',
    tag: '3大主题 · 6/8/12张 · 贴心小提示',
    desc: '翻开闪亮小卡片，帮可爱恐龙、奥特曼伙伴和美味水果找到一模一样的好朋友！',
    href: './games/dino-memory/index.html',
    bg: 'linear-gradient(135deg, #ffd85e 0%, #ff9f43 100%)',
    shadow: '#c26b1b',
    tagBg: '#fff3d4',
    tagInk: '#994b0d',
    btnBg: 'linear-gradient(180deg, #ff9d3b, #e86f1c)',
    btnShadow: '#a8470a',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><g transform="rotate(-9 48 62)"><rect x="22" y="22" width="52" height="72" rx="12" fill="#46cc72" stroke="#fff" stroke-width="4.5"/><circle cx="48" cy="60" r="9" fill="#ffe873"/><circle cx="38" cy="48" r="4.5" fill="#ffe873"/><circle cx="48" cy="44" r="4.5" fill="#ffe873"/><circle cx="58" cy="48" r="4.5" fill="#ffe873"/></g><g transform="rotate(8 92 62)"><rect x="66" y="24" width="52" height="72" rx="12" fill="#fffaf0" stroke="#fff" stroke-width="4.5"/><circle cx="92" cy="58" r="16" fill="#ff6b7a" stroke="#6b252e" stroke-width="3"/><circle cx="86" cy="56" r="2.5" fill="#6b252e"/><circle cx="98" cy="56" r="2.5" fill="#6b252e"/><path d="M88 63 Q92 67 96 63" fill="none" stroke="#6b252e" stroke-width="2.5" stroke-linecap="round"/><path d="M84 42 Q92 35 100 42" fill="#52c962" stroke="#2c6b35" stroke-width="2.5"/></g></svg>`,
  },
  {
    id: 'maze-rescue',
    title: '恐龙找妈妈小迷宫',
    tag: '3大主题 · 滑动/点击/方向键 · 萤火虫指路',
    desc: '在阳光草地迷宫里摘草莓，带小恐龙找到妈妈，迷路了还能召唤萤火虫亮光指路！',
    href: './games/maze-rescue/index.html',
    bg: 'linear-gradient(135deg, #7ee8a2 0%, #2eb886 100%)',
    shadow: '#1d8260',
    tagBg: '#e0faef',
    tagInk: '#14664a',
    btnBg: 'linear-gradient(180deg, #3ac788, #209c66)',
    btnShadow: '#146e47',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><rect x="22" y="16" width="96" height="88" rx="14" fill="#fff3cf" stroke="#3da84a" stroke-width="7"/><path d="M22 50 H64 M76 16 V68 H118 M50 76 V104" fill="none" stroke="#3da84a" stroke-width="8" stroke-linecap="round"/><circle cx="42" cy="33" r="10" fill="#58d669" stroke="#255c2d" stroke-width="2.8"/><circle cx="39" cy="32" r="2" fill="#255c2d"/><circle cx="45" cy="32" r="2" fill="#255c2d"/><circle cx="96" cy="86" r="11" fill="#32b886" stroke="#184f3b" stroke-width="2.8"/><circle cx="104" cy="74" r="4" fill="#ff6b9d"/><circle cx="70" cy="40" r="6" fill="#ff5a6e"/></svg>`,
  },
  {
    id: 'dino-kart',
    title: '小恐龙开心快车',
    tag: '3辆萌车 · 3条赛道 · 跳一跳收星星',
    desc: '开恐龙消防车、奥特曼飞船或草莓小火车，点车道换道跳一跳，开心冲过终点线！',
    href: './games/dino-kart/index.html',
    bg: 'linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)',
    shadow: '#b8373b',
    tagBg: '#ffe8e0',
    tagInk: '#9c2d1f',
    btnBg: 'linear-gradient(180deg, #ff7b52, #e5473c)',
    btnShadow: '#a32820',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><rect x="14" y="84" width="112" height="18" rx="9" fill="#ffe173" opacity="0.85"/><rect x="30" y="54" width="76" height="32" rx="12" fill="#ff4d4d" stroke="#4a1d1d" stroke-width="4"/><path d="M52 54 L60 36 H94 L102 54 Z" fill="#ff6b6b" stroke="#4a1d1d" stroke-width="4" stroke-linejoin="round"/><rect x="64" y="42" width="24" height="12" rx="4" fill="#d4f4ff" stroke="#4a1d1d" stroke-width="2.5"/><circle cx="48" cy="48" r="10" fill="#68d96b" stroke="#255c2d" stroke-width="3"/><circle cx="51" cy="46" r="2.2" fill="#255c2d"/><circle cx="48" cy="86" r="11" fill="#3a3338" stroke="#fff" stroke-width="3"/><circle cx="90" cy="86" r="11" fill="#3a3338" stroke="#fff" stroke-width="3"/><path d="M114 26 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#ffe44f" stroke="#7a4212" stroke-width="2"/></svg>`,
  },
  {
    id: 'music-rhythm',
    title: '森林彩虹小钢琴',
    tag: '4首经典儿歌 · 自由演奏 · 8位萌乐手',
    desc: '跟着发光小星星弹《小星星》《两只老虎》《小蜜蜂》和《生日快乐》，动物乐手陪你跳舞！',
    href: './games/music-rhythm/index.html',
    bg: 'linear-gradient(135deg, #ff85b3 0%, #9b7bff 52%, #52d1ff 100%)',
    shadow: '#5d47b8',
    tagBg: '#f2e8ff',
    tagInk: '#542fa3',
    btnBg: 'linear-gradient(180deg, #a378ff, #724ce0)',
    btnShadow: '#4d2ea8',
    svg: `<svg viewBox="0 0 140 120" aria-hidden="true"><rect x="16" y="48" width="16" height="58" rx="7" fill="#ff5e78" stroke="#fff" stroke-width="3"/><rect x="35" y="52" width="16" height="54" rx="7" fill="#ffa03b" stroke="#fff" stroke-width="3"/><rect x="54" y="56" width="16" height="50" rx="7" fill="#ffd94a" stroke="#fff" stroke-width="3"/><rect x="73" y="60" width="16" height="46" rx="7" fill="#5ad66f" stroke="#fff" stroke-width="3"/><rect x="92" y="64" width="16" height="42" rx="7" fill="#4cc4ff" stroke="#fff" stroke-width="3"/><rect x="111" y="68" width="16" height="38" rx="7" fill="#a275ff" stroke="#fff" stroke-width="3"/><circle cx="43" cy="34" r="11" fill="#ff9f43" stroke="#5c361e" stroke-width="2.8"/><circle cx="81" cy="40" r="11" fill="#63e072" stroke="#255c2d" stroke-width="2.8"/><path d="M108 20 V44 M108 20 L122 16 V40" fill="none" stroke="#fff7a8" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="44" r="5" fill="#fff7a8"/><circle cx="118" cy="40" r="5" fill="#fff7a8"/></svg>`,
  },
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
