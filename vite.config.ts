import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import react from '@vitejs/plugin-react';

// base '/' works on GitHub Pages user-pages and via dev server;
// adjust to '/<repo>/' if deploying to a project page.
export default defineConfig({
  plugins: [
    react(),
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
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,svg,webp,png,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
  base: './',
});
