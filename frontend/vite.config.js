import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Matches exact 7-character Base62 short codes (plus optional query string)
// while excluding reserved application routes (including 7-letter "expired").
const SHORT_CODE_PROXY_KEY =
  '^/(?!(?:api|health|expired|admin|login|logout|assets|static|favicon|robots|sitemap|index)(?:\\?|$))[0-9a-zA-Z]{7}(?:\\?.*)?$';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5500,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      [SHORT_CODE_PROXY_KEY]: {
        target: 'http://localhost:8080',
        changeOrigin: true,
        bypass: (req) => (req.method !== 'GET' ? req.url : undefined),
      },
    },
  },
});
