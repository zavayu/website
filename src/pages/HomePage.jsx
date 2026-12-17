import { profile } from '../data/profile.js';
import Arrow from '../components/Arrow.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import NameArtwork from '../components/artwork/NameArtwork.jsx';

export default function HomePage() {
  return (
    <main id="main" className="home-page" tabIndex={-1}>
      <section className="home-artwork" aria-labelledby="home-title">
        <h1 id="home-title" className="sr-only">
          {profile.name} — Software Engineer
        </h1>
        <NameArtwork />
        <div className="artwork-caption">
          <p>{profile.name}</p>
          <p>Software Engineer</p>
        </div>
      </section>
      <section className="home-intro" aria-label="Introduction and contact">
        <div>
          <p className="intro-statement">
            I like building things.
            <br />
            From useful tools to thoughtful interfaces.
          </p>
          <p className="home-context">
            Currently organizing hackathons at {' '}
            <a href="https://www.tidaltamu.com/" target="_blank" rel="noopener noreferrer">
            tidalTAMU
            </a>
            .
            <br />
             Previously interned at {' '}
            <a href="https://www.oracle.com/" target="_blank" rel="noopener noreferrer">
              Oracle
            </a>
            {' '} and {' '}
            <a href="https://www.hpe.com/" target="_blank" rel="noopener noreferrer">
              HPE
            </a>
            .
          </p>
          <div className="page-links">
            <a className="text-link leading-link" href="/projects">
              Explore projects
              <Arrow direction="right" />
            </a>
            <a className="text-link" href="/about">
              A little about me
              <Arrow direction="right" />
            </a>
          </div>
        </div>
        <SocialLinks />
      </section>
    </main>
  );
}
