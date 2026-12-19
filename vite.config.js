import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { projects } from './src/data/projects.js';
import {
  NIGHT_SIGNAL_THEME,
  ORIGINAL_THEME,
  THEME_STORAGE_KEY,
  restoreThemePreference,
} from './src/theme.js';

function pageEntry(path) {
  return fileURLToPath(new URL(path, import.meta.url));
}

function hasProjectMarkdown(slug) {
  return existsSync(fileURLToPath(new URL(`./src/content/projects/${slug}.md`, import.meta.url)));
}

function themePreferenceScript() {
  return {
    name: 'theme-preference',
    transformIndexHtml() {
      const args = [THEME_STORAGE_KEY, [ORIGINAL_THEME, NIGHT_SIGNAL_THEME]]
        .map((arg) => JSON.stringify(arg))
        .join(', ');

      return [
        {
          tag: 'script',
          children: `(${restoreThemePreference})(${args});`,
          injectTo: 'head-prepend',
        },
      ];
    },
  };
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
        if (!hasProjectMarkdown(slug)) continue;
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
  plugins: [react(), themePreferenceScript(), projectRoutePages()],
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
