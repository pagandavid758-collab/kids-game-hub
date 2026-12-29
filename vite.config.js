import { defineConfig } from 'vite';

// Keep the small home menu operable with just the HTML response. Photos,
// game scripts, 3D assets and audio remain outside that response.
function fastMenu() {
  return {
    name: 'fast-game-menu',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(options, files) {
        const home = files['index.html'];
        if (!home || home.type !== 'asset') return;
        let html = String(home.source);
        const pictures = new Set();
        for (const item of Object.values(files)) {
          const url = './' + item.fileName;
          if (!html.includes('"' + url + '"')) continue;
          if (item.type === 'chunk' && item.isEntry && !item.imports.length &&
              item.code.length < 24000 && !/<\/script/i.test(item.code)) {
            // Keep an inline module deferred until after the menu container is parsed.
            html = html.replace(/<script [^>]*src="([^"]+)"[^>]*><\/script>/g,
              (tag, src) => src === url ? '<script type="module">' + item.code + '</script>' : tag);
            for (const match of item.code.matchAll(/<img [^>]*src="(\.\/games\/[a-z0-9./-]+\.(?:webp|svg))"/g)) {
              pictures.add(match[1]);
            }
          }
          if (item.type === 'asset' && url.endsWith('.css') && item.source.length < 16000 &&
              !/<\/style|url\(/i.test(String(item.source))) {
            html = html.replace(/<link [^>]*href="([^"]+)"[^>]*>/g,
              (tag, href) => href === url ? '<style>' + item.source + '</style>' : tag);
          }
        }
        const hints = [...pictures].slice(0,4).map(src =>
          '<link rel="preload" as="image" href="' + src + '">');
        home.source = html.replace('</head>', hints.join('\n    ') + '\n  </head>');
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [fastMenu()],
  build: {
    outDir: 'dist',
  },
});
