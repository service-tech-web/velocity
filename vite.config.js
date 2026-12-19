import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        history: resolve(__dirname, 'history.html'),
        spinning: resolve(__dirname, 'spinning.html'),
        collector: resolve(__dirname, 'collector.html'),
        gallery: resolve(__dirname, 'gallery.html'),
      },
    },
  },
});