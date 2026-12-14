import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import react from '@vitejs/plugin-react';

const icons = [192, 512].map(size => {
  const source = readFileSync(`src/assets/icons/icon-${size}.png`);
  const hash = createHash('sha256').update(source).digest('hex').slice(0, 12);
  return { source, src: `assets/icon-${size}-${hash}.png`, sizes: `${size}x${size}` };
});

// base '/' works on GitHub Pages user-pages and via dev server;
// adjust to '/<repo>/' if deploying to a project page.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'version-manifest-icons',
      apply: 'build',
      buildStart() {
        for (const { src, source } of icons) {
          this.emitFile({ type: 'asset', fileName: src, source });
        }
      },
    },
    VitePWA({
      injectRegister: false,
      includeManifestIcons: false,
      manifest: {
        name: 'Вишкіл · 122 ОБЗ',
        short_name: 'Вишкіл',
        lang: 'uk',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#000000',
        icons: icons.map(({ src, sizes }) => ({ src, sizes, type: 'image/png' })),
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,svg,webp,png,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
  base: './',
});
