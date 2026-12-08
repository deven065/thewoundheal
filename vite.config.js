import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Two HTML entry points keep the same URLs as the old static site:
//   /                     -> index.html
//   /privacy-policy.html  -> privacy-policy.html
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy-policy.html'),
      },
    },
  },
});
