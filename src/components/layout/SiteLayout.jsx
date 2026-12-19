import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';

export default function SiteLayout({ currentPath, children }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader currentPath={currentPath} />
      {children}
      <SiteFooter showMobileSocialLinks={currentPath === '/'} />
    </div>
  );
}
