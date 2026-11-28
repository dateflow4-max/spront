import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'favicon.ico',
        'apple-touch-icon.png',
        'og-image.png',
        'offline.html'
      ],
      manifest: {
        name: 'Victory Sports Hub UG',
        short_name: 'Victory Sports',
        description:
          'Sporting goods store at Arua Park Plaza, Kampala. Boots, jerseys, balls, running gear, and custom team kits.',
        display: 'standalone',
        start_url: '/',
        theme_color: '#09090a',
        background_color: '#09090a',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [
          /^https:\/\/wa\.me/,
          /^https:\/\/www\.google\.com\/maps/
        ],
        runtimeCaching: [
          {
            urlPattern: ({ url, request }) =>
              url.origin === self.location.origin &&
              (url.pathname.startsWith('/img/') ||
                request.destination === 'image'),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'vsh-images',
              expiration: {
                maxEntries: 120,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          }
        ]
      }
    })
  ]
});
