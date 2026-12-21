import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Match the API's new and legacy short codes without claiming app routes.
const SHORT_CODE_PROXY_KEY =
  '^/(?!(?:api|health|expired|admin|login|logout|assets|static|favicon|robots|sitemap|index)/?(?:\\?|$))[0-9a-zA-Z_-]{4,16}/?(?:\\?.*)?$';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5500,
    proxy: {
      '^/api/': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      [SHORT_CODE_PROXY_KEY]: {
        target: 'http://localhost:8080',
        changeOrigin: true,
        bypass: (req) => (['GET', 'HEAD'].includes(req.method) ? undefined : req.url),
      },
    },
  },
});
