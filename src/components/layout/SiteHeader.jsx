import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile.js';
import ExternalLink from '../ExternalLink.jsx';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

function Navigation({ currentPath, onNavigate }) {
  return (
    <nav aria-label="Main navigation">
      {navigation.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          aria-current={
            currentPath === href ||
            (href === '/projects' && currentPath.startsWith('/projects/'))
              ? 'page'
              : undefined
          }
          onClick={onNavigate}
        >
          {label}
        </a>
      ))}
      <ExternalLink href={profile.resume} onClick={onNavigate}>
        Resume
      </ExternalLink>
    </nav>
  );
}

export default function SiteHeader({ currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const menuDialog = useRef(null);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 600px)');
    function closeOnDesktop(event) {
      if (!event.matches) menuDialog.current?.close();
    }
    mobile.addEventListener('change', closeOnDesktop);
    return () => mobile.removeEventListener('change', closeOnDesktop);
  }, []);

  function openMenu() {
    menuDialog.current.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    menuDialog.current.close();
  }

  function handleMenuClose(event) {
    if (event.currentTarget.open) return;

    setMenuOpen(false);
    if (menuButton.current?.getClientRects().length) {
      menuButton.current.focus({ preventScroll: true });
    }
  }

  return (
    <header className="site-header">
      <a className="site-name" href="/" aria-label={`${profile.name}, home`}>
        {profile.name}
      </a>
      <Navigation currentPath={currentPath} />
      <button
        className="site-menu-toggle"
        type="button"
        ref={menuButton}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <span className="site-menu-icon" aria-hidden="true" />
        Menu
      </button>
      <dialog
        id="site-menu"
        className="site-menu"
        aria-label="Site menu"
        ref={menuDialog}
        onClose={handleMenuClose}
      >
        <div className="site-menu-header">
          <span className="site-name">{profile.name}</span>
          <button className="site-menu-toggle" type="button" onClick={closeMenu}>
            <span className="site-menu-close-icon" aria-hidden="true" />
            Close
          </button>
        </div>
        <Navigation currentPath={currentPath} onNavigate={closeMenu} />
      </dialog>
    </header>
  );
}
