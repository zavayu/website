import { profile } from '../../data/profile.js';
import Arrow from '../Arrow.jsx';
import SocialLinks from '../SocialLinks.jsx';

export default function SiteFooter({ showMobileSocialLinks }) {
  return (
    <footer className={showMobileSocialLinks ? 'site-footer site-footer--home' : 'site-footer'}>
      {showMobileSocialLinks && <SocialLinks />}
      <p>
        Made with{' '}
        <svg className="site-footer-heart" viewBox="0 0 24 24" role="img" aria-label="love">
          <path
            fill="currentColor"
            d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 7.5 3 6 6 0 0 1 12 5.09 6 6 0 0 1 16.5 3 5.5 5.5 0 0 1 22 8.5c0 3.78-3.4 6.86-8.55 11.54Z"
          />
        </svg>{' '}
        by {profile.name}
      </p>
      <a className="text-link site-footer-email" href={`mailto:${profile.email}`}>
        {profile.email}
        <Arrow />
      </a>
    </footer>
  );
}
