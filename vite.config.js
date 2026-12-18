import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { projects } from './src/data/projects.js';

function pageEntry(path) {
  return fileURLToPath(new URL(path, import.meta.url));
}

function projectRoutePages() {
  return {
    name: 'project-route-pages',
    enforce: 'post',
    generateBundle(_, bundle) {
      const projectsPage = bundle['projects/index.html'];
      if (!projectsPage || projectsPage.type !== 'asset') {
        return;
      }

      for (const { slug } of projects) {
        this.emitFile({
          type: 'asset',
          fileName: `projects/${slug}/index.html`,
          source: projectsPage.source,
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), projectRoutePages()],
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
