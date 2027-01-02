/* Subtractive pigment color mixing engine (7-band Beer-Lambert spectral model).
 * Produces real painting colors (Yellow + Blue = Green, Red + Yellow = Orange,
 * Red + Blue = Purple, White lightens, Black darkens) with vivid ratio steps.
 */
(() => {
  'use strict';

  // 7-band visible reflectance weights (420..660 nm) mapped to linear sRGB.
  // Calibrated so primary pigments AND subtractive K/S mixes produce vivid,
  // unmistakable kid-friendly watercolor hues (bright green, vibrant orange,
  // rich grape purple, clear 1:1 / 2:1 / 1:2 ratio steps).
  const BAND_TO_RGB = [
    [0.14, 0.00, 0.52], // 420 violet-blue (gives red+blue true purple!)
    [0.00, 0.05, 0.44], // 460 pure blue
    [0.00, 0.28, 0.09], // 500 cyan-green
    [0.02, 0.46, 0.00], // 540 pure green
    [0.24, 0.21, 0.00], // 580 yellow
    [0.37, 0.00, 0.00], // 620 orange-red
    [0.23, 0.00, 0.00], // 660 deep red
  ];

  // Base pigment definitions: hex (display swatch), short Chinese name, and
  // calibrated 7-band reflectance curve [420,460,500,540,580,620,660].
  const PIGMENTS = {
    red:    { name: '红', full: '红色', hex: '#ef444d', spec: [0.14, 0.04, 0.02, 0.02, 0.14, 0.94, 0.98] },
    orange: { name: '橙', full: '橙色', hex: '#ff8e24', spec: [0.03, 0.03, 0.04, 0.19, 0.88, 0.98, 0.98] },
    yellow: { name: '黄', full: '黄色', hex: '#ffd829', spec: [0.02, 0.03, 0.22, 0.94, 0.99, 0.98, 0.94] },
    green:  { name: '绿', full: '绿色', hex: '#4fc95b', spec: [0.04, 0.08, 0.62, 0.95, 0.46, 0.05, 0.03] },
    mint:   { name: '薄荷', full: '薄荷色', hex: '#38d3b8', spec: [0.16, 0.46, 0.94, 0.86, 0.28, 0.05, 0.04] },
    cyan:   { name: '青', full: '青色', hex: '#00b596', spec: [0.09, 0.34, 0.92, 0.78, 0.14, 0.03, 0.03] },
    sky:    { name: '天蓝', full: '天蓝色', hex: '#45ccff', spec: [0.68, 0.96, 0.90, 0.48, 0.12, 0.04, 0.05] },
    blue:   { name: '蓝', full: '蓝色', hex: '#2668f0', spec: [0.88, 0.96, 0.50, 0.16, 0.02, 0.02, 0.08] },
    purple: { name: '紫', full: '紫色', hex: '#8e5ce6', spec: [0.82, 0.52, 0.10, 0.05, 0.10, 0.46, 0.78] },
    pink:   { name: '粉', full: '粉色', hex: '#ff82b8', spec: [0.68, 0.46, 0.32, 0.34, 0.54, 0.92, 0.96] },
    brown:  { name: '棕', full: '棕色', hex: '#9c5c34', spec: [0.05, 0.04, 0.05, 0.12, 0.28, 0.56, 0.60] },
    black:  { name: '黑', full: '黑色', hex: '#222b4d', spec: [0.04, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03] },
    white:  { name: '白', full: '白色', hex: '#fffdf8', spec: [0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98] },
  };

  // Alias lookup from hex string -> pigment ID for fast studio palette matching
  const HEX_TO_ID = new Map();
  for (const [id, p] of Object.entries(PIGMENTS)) {
    HEX_TO_ID.set(p.hex.toLowerCase(), id);
  }

  function clamp01(x) {
    return x < 0 ? 0 : x > 1 ? 1 : x;
  }

  function srgbToLin(c) {
    const v = clamp01(c);
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }

  function linToSrgb(c) {
    const v = clamp01(c);
    return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }

  function rgbToHex(r, g, b) {
    const f = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + f(r) + f(g) + f(b);
  }

  // Balanced watercolor optical transmittance (7 bands, 420..660 nm).
  function reflToLogT(r) {
    return Math.log(Math.max(0.02, Math.min(0.995, r)));
  }

  function specToRgb(spec) {
    let rl = 0, gl = 0, bl = 0;
    for (let i = 0; i < 7; i++) {
      const v = spec[i];
      rl += v * BAND_TO_RGB[i][0];
      gl += v * BAND_TO_RGB[i][1];
      bl += v * BAND_TO_RGB[i][2];
    }
    return [linToSrgb(rl) * 255, linToSrgb(gl) * 255, linToSrgb(bl) * 255];
  }

  // Synthesize a smooth 7-band reflectance curve from arbitrary sRGB pixels
  // (used for wet-on-wet brush blending over already-mixed pixels on canvas).
  function rgbToSpectrum(r, g, b) {
    const hexKey = rgbToHex(r, g, b).toLowerCase();
    const known = HEX_TO_ID.get(hexKey);
    if (known) return PIGMENTS[known].spec;
    const rl = srgbToLin(r / 255);
    const gl = srgbToLin(g / 255);
    const bl = srgbToLin(b / 255);
    return [
      clamp01(bl * 0.94 + rl * 0.16),
      clamp01(bl * 0.95 + gl * 0.05),
      clamp01(gl * 0.72 + bl * 0.28),
      clamp01(gl * 0.96),
      clamp01(rl * 0.54 + gl * 0.50),
      clamp01(rl * 0.96 + gl * 0.04),
      clamp01(rl * 0.98 + bl * 0.08),
    ];
  }

  // Mild HSV saturation & luminance lift (locks hue so orange stays bright orange,
  // pink stays soft strawberry pink, yellow+blue stays vivid grass green!).
  function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
  }

  function brightenChroma(rgb, amount = 0.34) {
    const [h, s, v] = rgbToHsv(rgb[0], rgb[1], rgb[2]);
    if (s < 0.06 || v < 0.12) return rgb;
    const sOut = clamp01(s * (1 + amount));
    const vOut = v < 0.85 ? Math.min(0.95, v + (0.92 - v) * 0.55) : v;
    return hsvToRgb(h, sOut, vOut);
  }

  function getSpectrum(idOrHex) {
    if (PIGMENTS[idOrHex]) return PIGMENTS[idOrHex].spec;
    const key = String(idOrHex || '').toLowerCase();
    const mapped = HEX_TO_ID.get(key);
    if (mapped) return PIGMENTS[mapped].spec;
    if (key.startsWith('#') && key.length === 7) {
      const [r, g, b] = hexToRgb(key);
      return rgbToSpectrum(r, g, b);
    }
    return PIGMENTS.white.spec;
  }

  function mixSpectra(specs, weights) {
    let wSum = 0;
    for (let i = 0; i < weights.length; i++) wSum += weights[i];
    if (wSum <= 0) return [255, 253, 248];

    const out = new Array(7);
    for (let b = 0; b < 7; b++) {
      let acc = 0;
      for (let i = 0; i < specs.length; i++) {
        acc += (weights[i] / wSum) * reflToLogT(specs[i][b]);
      }
      out[b] = clamp01(Math.exp(acc));
    }
    return brightenChroma(specToRgb(out), 0.36);
  }

  // Mix an ordered array of pigment IDs (e.g. ['yellow','blue'] or ['yellow','yellow','blue'])
  function mixDrops(drops) {
    if (!drops || !drops.length) return '#fffdf6';
    if (drops.length === 1) {
      const p = PIGMENTS[drops[0]];
      return p ? p.hex : String(drops[0]);
    }
    const counts = new Map();
    for (const id of drops) counts.set(id, (counts.get(id) || 0) + 1);
    if (counts.size === 1) {
      const only = drops[0];
      return PIGMENTS[only] ? PIGMENTS[only].hex : String(only);
    }
    const specs = [];
    const weights = [];
    for (const [id, n] of counts.entries()) {
      specs.push(getSpectrum(id));
      weights.push(id === 'white' ? n * 1.15 : id === 'black' ? n * 0.9 : n);
    }
    const rgb = mixSpectra(specs, weights);
    return rgbToHex(rgb[0], rgb[1], rgb[2]);
  }

  // Real-time pixel blending for wet-on-wet canvas brush strokes.
  // weight is the incoming brush strength (typically 0.45..0.55 per stroke).
  function mixRGB(r1, g1, b1, r2, g2, b2, weight = 0.5) {
    if (r1 > 246 && g1 > 246 && b1 > 246) return [r2, g2, b2];
    const s1 = rgbToSpectrum(r1, g1, b1);
    const s2 = rgbToSpectrum(r2, g2, b2);
    const w1 = 1 - weight;
    const out = new Array(7);
    for (let b = 0; b < 7; b++) {
      out[b] = clamp01(Math.exp(w1 * reflToLogT(s1[b]) + weight * reflToLogT(s2[b])));
    }
    const rgb = brightenChroma(specToRgb(out), 0.36);
    return [Math.round(rgb[0]), Math.round(rgb[1]), Math.round(rgb[2])];
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    const d = mx - mn;
    let h = 0;
    if (d > 0.0001) {
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (mx === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return [h, mx === 0 ? 0 : d / mx, mx];
  }

  function nameFromHex(hex) {
    const [r, g, b] = hexToRgb(hex);
    const [h, s, v] = rgbToHsv(r, g, b);
    if (v > 0.94 && s < 0.09) return '奶白色';
    if (v < 0.24) return '夜空黑';
    if (s < 0.14) return v > 0.68 ? '云朵灰' : v > 0.42 ? '石头灰' : '深灰';
    const isLight = v > 0.84 && s < 0.56;
    const isDark = v < 0.52;
    let base = '';
    if (h < 16 || h >= 342) base = isLight ? '草莓粉' : isDark ? '枣红' : '西瓜红';
    else if (h < 34) base = v < 0.64 ? '暖棕色' : isLight ? '蜜桃橙' : '橘红色';
    else if (h < 48) base = v < 0.58 ? '焦糖棕' : isLight ? '鹅蛋黄' : '活力橙';
    else if (h < 68) base = isLight ? '柠檬黄' : v < 0.62 ? '橄榄绿' : '金黄色';
    else if (h < 95) base = isLight ? '嫩草绿' : isDark ? '森林绿' : '草绿色';
    else if (h < 152) base = isLight ? '薄荷绿' : isDark ? '墨绿色' : '翠绿色';
    else if (h < 185) base = isLight ? '冰薄荷' : isDark ? '孔雀青' : '青绿色';
    else if (h < 212) base = isLight ? '天空蓝' : isDark ? '海蓝色' : '孔雀蓝';
    else if (h < 248) base = isLight ? '浅湖蓝' : isDark ? '夜空蓝' : '宝石蓝';
    else if (h < 286) base = isLight ? '薰衣草紫' : isDark ? '星空紫' : '葡萄紫';
    else if (h < 318) base = isLight ? '香芋紫' : isDark ? '桑葚紫' : '紫罗兰';
    else base = isLight ? '樱花粉' : isDark ? '莓果紫红' : '玫红色';
    return base;
  }

  function formatFormula(drops) {
    if (!drops || !drops.length) return '';
    const counts = new Map();
    for (const id of drops) counts.set(id, (counts.get(id) || 0) + 1);
    return [...counts.entries()]
      .map(([id, n]) => (PIGMENTS[id]?.name || id) + '×' + n)
      .join(' + ');
  }

  // Named exact kid-friendly recipes for crisp feedback
  function specialName(drops) {
    const counts = new Map();
    for (const id of drops) counts.set(id, (counts.get(id) || 0) + 1);
    if (counts.size === 1) return PIGMENTS[drops[0]]?.full || '';
    const keys = [...counts.keys()].sort().join('+');
    const c = (k) => counts.get(k) || 0;
    if (keys === 'blue+yellow') {
      if (c('yellow') > c('blue')) return '嫩草绿';
      if (c('blue') > c('yellow')) return '孔雀蓝绿';
      return '草绿色';
    }
    if (keys === 'red+yellow') {
      if (c('red') > c('yellow')) return '橘红色';
      if (c('yellow') > c('red')) return '鹅蛋黄';
      return '活力橙';
    }
    if (keys === 'blue+red') {
      if (c('red') > c('blue')) return '莓果紫红';
      if (c('blue') > c('red')) return '星空蓝紫';
      return '葡萄紫';
    }
    if (keys === 'red+white') return c('white') >= c('red') ? '浅草莓粉' : '草莓粉';
    if (keys === 'blue+white') return c('white') >= c('blue') ? '冰雾蓝' : '天空蓝';
    if (keys === 'green+white') return '薄荷浅绿';
    if (keys === 'purple+white') return '薰衣草紫';
    if (keys === 'orange+white') return '奶橘色';
    if (keys === 'yellow+white') return '奶油黄';
    if (keys === 'blue+red+yellow') return '巧克力棕';
    if (keys === 'blue+green') return c('blue') > c('green') ? '大海蓝绿' : '翡翠绿';
    if (keys === 'green+yellow') return c('yellow') > c('green') ? '黄绿嫩芽' : '果绿色';
    if (keys === 'orange+red') return '西柚橙红';
    if (keys === 'orange+yellow') return '芒果金黄';
    if (keys === 'pink+purple') return '粉紫云朵';
    if (keys === 'blue+pink') return '香芋紫';
    if (keys === 'blue+purple') return '深蓝紫';
    return '';
  }

  function describeMix(drops) {
    const hex = mixDrops(drops);
    const name = specialName(drops) || nameFromHex(hex);
    const formula = formatFormula(drops);
    return { hex, name, formula };
  }

  window.ColorMix = {
    PIGMENTS,
    mixDrops,
    mixRGB,
    describeMix,
    nameFromHex,
    formatFormula,
    hexToRgb,
    rgbToHex,
  };
})();
