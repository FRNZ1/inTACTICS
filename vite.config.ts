import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/** `vite build --mode standalone` folds everything, pictures included, into one HTML file that also opens from disk. */
function inlineEverything(): Plugin {
  return {
    name: 'inline-everything',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') return;
      let page = String(html.source);
      for (const [file, item] of Object.entries(bundle)) {
        if (item.type === 'chunk') {
          // The lazy page is part of this file, so Vite's preload placeholder has nothing to load.
          const code = item.code.replace(/__VITE_PRELOAD__/g, 'void 0').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
          page = page.replace(new RegExp(`<script[^>]*src="[^"]*${item.fileName}"[^>]*></script>`), '');
          page = page.replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
          delete bundle[file];
        } else if (file.endsWith('.css')) {
          page = page.replace(new RegExp(`<link[^>]*href="[^"]*${item.fileName}"[^>]*>`), () => `<style>${String(item.source)}</style>`);
          delete bundle[file];
        }
      }
      const media = path.resolve(__dirname, 'public/media');
      const pictures = Object.fromEntries(fs.readdirSync(media).map((name) => [name, fs.readFileSync(path.join(media, name), 'base64')]));
      page = page.replace('<body>', () => `<body>\n<script type="application/json" id="embedded-images">${JSON.stringify(pictures)}</script>`);
      html.source = page;
    },
  };
}

export default defineConfig(({mode}) => {
  const standalone = mode === 'standalone';
  return {
    // Relative, so the site also works in the subfolder GitHub Pages uses (name.github.io/repository/).
    base: './',
    plugins: [react(), tailwindcss(), ...(standalone ? [inlineEverything()] : [])],
    build: standalone
      ? {target: 'es2022', outDir: 'dist-standalone', copyPublicDir: false, modulePreload: false, assetsInlineLimit: 1e8, chunkSizeWarningLimit: 5000, rollupOptions: {output: {inlineDynamicImports: true}}}
      : {target: 'es2022', chunkSizeWarningLimit: 3000},
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
