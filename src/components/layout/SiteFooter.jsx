import { profile } from '../../data/profile.js';
import Arrow from '../Arrow.jsx';
import SocialLinks from '../SocialLinks.jsx';

export default function SiteFooter({ showMobileSocialLinks }) {
  return (
    <footer className={showMobileSocialLinks ? 'site-footer site-footer--home' : 'site-footer'}>
      {showMobileSocialLinks && <SocialLinks />}
      <p>Made with ❤ by {profile.name}</p>
      <a className="text-link site-footer-email" href={`mailto:${profile.email}`}>
        {profile.email}
        <Arrow />
      </a>
    </footer>
  );
}
