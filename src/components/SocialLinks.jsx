import { profile } from '../data/profile.js';
import Arrow from './Arrow.jsx';
import ExternalLink from './ExternalLink.jsx';

export default function SocialLinks() {
  return (
    <div className="social-links" aria-label="Connect with Zavier">
      <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      <a className="text-link" href={`mailto:${profile.email}`}>
        Email
        <Arrow />
      </a>
      <ExternalLink href={profile.github}>GitHub</ExternalLink>
      <ExternalLink href={profile.resume}>Resume</ExternalLink>
    </div>
  );
}
