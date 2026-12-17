import ExternalLink from '../ExternalLink.jsx';

export default function ProjectRow({ project }) {
  return (
    <article className="project-row">
      <h3>
        <a href={project.url} target="_blank" rel="noopener noreferrer">
          {project.name}
        </a>
      </h3>
      <div>
        <p>{project.description}</p>
        <p className="project-stack">{project.stack}</p>
      </div>
      <ExternalLink
        className="project-source"
        href={project.url}
        aria-label={`${project.name} on GitHub`}
      >
        GitHub
      </ExternalLink>
    </article>
  );
}
