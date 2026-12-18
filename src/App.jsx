import { useEffect } from 'react';
import SiteLayout from './components/layout/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { pageMetadata } from './data/pageMetadata.js';
import { projects } from './data/projects.js';
import ProjectArticlePage from './pages/ProjectArticlePage.jsx';

const pages = {
  '/': HomePage,
  '/projects': ProjectsPage,
  '/about': AboutPage,
};

const notFoundMetadata = {
  title: 'Page not found — Zavier Vega-Yu',
  description: 'Explore projects and learn about Zavier Vega-Yu.',
};

export default function App() {
  // Normal links keep browser history and direct page loads native.
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const projectSlug = currentPath.startsWith('/projects/')
    ? currentPath.slice('/projects/'.length)
    : null;
  const project = projects.find(({ slug }) => slug === projectSlug);
  const Page = project
    ? ProjectArticlePage
    : pages[currentPath] ?? NotFoundPage;
  const metadata = project
    ? {
        title: `${project.name} — Projects — Zavier Vega-Yu`,
        description: project.description,
      }
    : pageMetadata[currentPath] ?? notFoundMetadata;

  useEffect(() => {
    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', metadata.description);
  }, [metadata]);

  return (
    <SiteLayout currentPath={currentPath}>
      <Page {...(project ? { project } : {})} />
    </SiteLayout>
  );
}
