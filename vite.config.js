import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

function pageEntry(path) {
  return fileURLToPath(new URL(path, import.meta.url));
}

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: pageEntry('./index.html'),
        projects: pageEntry('./projects/index.html'),
        about: pageEntry('./about/index.html'),
        notFound: pageEntry('./404.html'),
      },
    },
  },
});
