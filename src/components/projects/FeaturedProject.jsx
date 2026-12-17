import Arrow from '../Arrow.jsx';
import ExternalLink from '../ExternalLink.jsx';

export default function FeaturedProject({ project }) {
  return (
    <article className="featured-project">
      <a
        className={`project-image project-image-${project.slug}`}
        href={project.link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name}: ${project.link.label}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          decoding="async"
        />
        <span className="image-action">
          <Arrow />
        </span>
      </a>
      <h2>{project.name}</h2>
      <p className="project-description">{project.description}</p>
      <p className="project-stack">{project.stack}</p>
      <div className="project-actions">
        <ExternalLink href={project.github}>GitHub</ExternalLink>
        <ExternalLink href={project.link.url}>{project.link.label}</ExternalLink>
      </div>
      <details className="project-overview">
        <summary>
          Project overview
          <Arrow direction="down" />
        </summary>
        <dl>
          {project.overview.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}
