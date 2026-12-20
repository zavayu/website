import ExternalLink from '../ExternalLink.jsx';
import Arrow from '../Arrow.jsx';
import { projectMarkdownBySlug } from './ProjectMarkdown.jsx';

export default function ProjectRow({ project }) {
  const hasArticle = Boolean(projectMarkdownBySlug[project.slug]);
  const hasLaptopFrame = project.imageFrame === 'laptop';
  const image = project.image && (
    <img
      src={project.image}
      alt={project.imageAlt ?? ''}
      width={project.imageWidth}
      height={project.imageHeight}
      style={{
        objectPosition: project.imagePosition,
        transformOrigin: project.imagePosition,
      }}
      decoding="async"
      loading="lazy"
    />
  );
  const title = project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer">
      {project.name}
    </a>
  ) : (
    project.name
  );

  return (
    <article
      className={`project-row${project.image ? ' project-row-with-image' : ''}`}
    >
      {image && (
        <a
          className={`project-row-image${hasLaptopFrame ? ' project-row-image-laptop' : ''}`}
          href={project.primaryLink?.url ?? project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: ${project.primaryLink?.label ?? 'Visit project'}`}
        >
          {hasLaptopFrame ? <span className="project-laptop-screen">{image}</span> : image}
        </a>
      )}
      <div className="project-copy">
        <h3>{title}</h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.stack}</p>
        {(project.github || project.primaryLink || hasArticle) && (
          <div className="project-actions">
            {project.github && (
              <ExternalLink href={project.github}>GitHub</ExternalLink>
            )}
            {project.primaryLink && (
              <ExternalLink href={project.primaryLink.url}>
                {project.primaryLink.label}
              </ExternalLink>
            )}
            {hasArticle && (
              <a className="text-link" href={`/projects/${project.slug}`}>
                Read more
                <Arrow />
              </a>
            )}
          </div>
        )}
      </div>
      {project.url && !project.primaryLink && !project.github && (
        <ExternalLink
          className="project-source"
          href={project.url}
          aria-label={`${project.name} on GitHub`}
        >
          GitHub
        </ExternalLink>
      )}
    </article>
  );
}
