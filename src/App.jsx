import { useEffect } from 'react';
import SiteLayout from './components/layout/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { pageMetadata } from './data/pageMetadata.js';
import { projects } from './data/projects.js';
import ProjectArticlePage from './pages/ProjectArticlePage.jsx';
import { projectMarkdownBySlug } from './components/projects/ProjectMarkdown.jsx';

const pages = {
  '/': HomePage,
  '/projects': ProjectsPage,
  '/about': AboutPage,
};

const notFoundMetadata = {
  title: 'Page not found â€” Zavier Vega-Yu',
  description: 'Explore projects and learn about Zavier Vega-Yu.',
};

export default function App() {
  // Normal links keep browser history and direct page loads native.
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const projectSlug = currentPath.startsWith('/projects/')
    ? currentPath.slice('/projects/'.length)
    : null;
  const project = projects.find(({ slug }) => slug === projectSlug && projectMarkdownBySlug[slug]);
  const Page = project
    ? ProjectArticlePage
    : pages[currentPath] ?? NotFoundPage;
  const metadata = project
    ? {
        title: `${project.name} â€” Projects â€” Zavier Vega-Yu`,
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

