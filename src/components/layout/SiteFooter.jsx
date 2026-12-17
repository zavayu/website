import { profile } from '../../data/profile.js';
import Arrow from '../Arrow.jsx';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Made with ❤ by {profile.name}</p>
      <a className="text-link" href={`mailto:${profile.email}`}>
        {profile.email}
        <Arrow />
      </a>
    </footer>
  );
}
