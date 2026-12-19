import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { profile } from '../../data/profile.js';
import {
  getTheme,
  NIGHT_SIGNAL_THEME,
  ORIGINAL_THEME,
  setTheme,
  subscribeToTheme,
} from '../../theme.js';
import ExternalLink from '../ExternalLink.jsx';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme);
  const dark = theme === NIGHT_SIGNAL_THEME;

  return (
    <button
      className="theme-toggle"
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      onClick={() => setTheme(dark ? ORIGINAL_THEME : NIGHT_SIGNAL_THEME)}
    >
      <span className="theme-toggle-icons" aria-hidden="true">
        <svg className="theme-toggle-sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </svg>
        <svg className="theme-toggle-moon" viewBox="0 0 24 24">
          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
        </svg>
      </span>
    </button>
  );
}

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
      <ThemeToggle />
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
