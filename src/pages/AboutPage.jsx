import { profile } from '../data/profile.js';
import { notes } from '../data/notes.js';
import Arrow from '../components/Arrow.jsx';
import ExternalLink from '../components/ExternalLink.jsx';

export default function AboutPage() {
  return (
    <main id="main" className="content-page about-page" tabIndex={-1}>
      <section className="about-grid" aria-labelledby="about-heading">
        <div>
          <h1 id="about-heading">About Me</h1>
          <div className="about-copy">
            <p>
              Howdy, I'm Zavier! I was born and raised in the great state of Texas, 
              and I'm currently learning about computers at{' '}
              <a href="https://www.tamu.edu/" target="_blank" rel="noopener noreferrer">
                Texas A&amp;M University
              </a>
              .
            </p>
            <p>When I'm not staring at code, you can find me doomscrolling, hiking, or playing the tuba!</p>
          </div>
          <div className="background">
            <h2>A little background</h2>
            <p>
              Building tools and organizing hackathons with{' '}
              <a href="https://www.tidaltamu.com/" target="_blank" rel="noopener noreferrer">
                tidalTAMU
              </a>
              .
            </p>
            <p>Previously interned at Oracle and HPE.</p>
            <a className="text-link" href={`mailto:${profile.email}`}>
              Feel free to say hello
              <Arrow />
            </a>
          </div>
        </div>
        <figure className="portrait">
          <img
            src="/images/portrait.webp"
            alt="Zavier by the water in the evening sunlight"
            width="1200"
            height="900"
            decoding="async"
          />
        </figure>
      </section>
      <section className="personal-notes" aria-labelledby="notes-heading">
        <h2 id="notes-heading">Patch notes</h2>
        <div>
          {notes.map((note) => (
            <article key={note.date}>
              <time dateTime={note.date}>{note.displayDate}</time>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="about-links">
        <a className="text-link" href="/projects">
          See what I’ve been building
          <Arrow direction="right" />
        </a>
        <ExternalLink href={profile.resume}>Read my resume</ExternalLink>
      </div>
    </main>
  );
}
