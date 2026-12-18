import Arrow from '../components/Arrow.jsx';
import ExternalLink from '../components/ExternalLink.jsx';

export default function ProjectArticlePage({ project }) {
  return (
    <main id="main" className="content-page project-article-page" tabIndex={-1}>
      <a className="text-link project-article-back" href="/projects">
        <Arrow direction="right" />
        All projects
      </a>
      <header className="project-article-header">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </header>
      {project.image && (
        <figure className="project-article-image">
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            width={project.imageWidth}
            height={project.imageHeight}
            decoding="async"
          />
        </figure>
      )}
      <article className="project-article-body">
        {project.overview?.map(({ title, description }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </section>
        ))}
        <section>
          <h2>Built with</h2>
          <p>{project.stack}</p>
        </section>
        <div className="project-article-links">
          {project.github && (
            <ExternalLink href={project.github}>GitHub</ExternalLink>
          )}
          {project.primaryLink && (
            <ExternalLink href={project.primaryLink.url}>
              {project.primaryLink.label}
            </ExternalLink>
          )}
          {!project.github && !project.primaryLink && project.url && (
            <ExternalLink href={project.url}>GitHub</ExternalLink>
          )}
        </div>
      </article>
    </main>
  );
}
