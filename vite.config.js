import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Pages, served at clean URLs:
//   /                -> index.html
//   /privacy-policy  -> privacy-policy.html
// On Vercel, "cleanUrls" in vercel.json does this. The plugin below does the same
// for `npm run dev` and `npm run preview`.
const cleanPages = { '/privacy-policy': '/privacy-policy.html' };

function cleanUrlsInDev() {
  const rewrite = (req, _res, next) => {
    const [path, query = ''] = req.url.split('?');
    const target = cleanPages[path.replace(/\/$/, '')];
    if (target) req.url = target + (query ? `?${query}` : '');
    next();
  };
  return {
    name: 'clean-urls-in-dev',
    configureServer: (server) => server.middlewares.use(rewrite),
    configurePreviewServer: (server) => server.middlewares.use(rewrite),
  };
}

export default defineConfig({
  plugins: [react(), cleanUrlsInDev()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy-policy.html'),
      },
    },
  },
});
