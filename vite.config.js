import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projets: resolve(__dirname, 'projets.html'),
        apropos: resolve(__dirname, 'a-propos.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
