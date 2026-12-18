import { profile } from '../../data/profile.js';
import ExternalLink from '../ExternalLink.jsx';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader({ currentPath }) {
  return (
    <header className="site-header">
      <a className="site-name" href="/" aria-label={`${profile.name}, home`}>
        {profile.name}
      </a>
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
          >
            {label}
          </a>
        ))}
        <ExternalLink href={profile.resume}>Resume</ExternalLink>
      </nav>
    </header>
  );
}
