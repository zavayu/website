import { useEffect } from 'react';
import SiteLayout from './components/layout/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { pageMetadata } from './data/pageMetadata.js';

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
  const Page = pages[currentPath] ?? NotFoundPage;
  const metadata = pageMetadata[currentPath] ?? notFoundMetadata;

  useEffect(() => {
    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', metadata.description);
  }, [metadata]);

  return (
    <SiteLayout currentPath={currentPath}>
      <Page />
    </SiteLayout>
  );
}
