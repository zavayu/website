import Arrow from '../components/Arrow.jsx';
import ExternalLink from '../components/ExternalLink.jsx';
import { MarkdownArticle, projectMarkdownBySlug } from '../components/projects/ProjectMarkdown.jsx';

function scrollToTop(event) {
  event.currentTarget.closest('main')?.focus({ preventScroll: true });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
}

export default function ProjectArticlePage({ project }) {
  const markdown = projectMarkdownBySlug[project.slug];

  return (
    <main id="main" className="content-page project-article-page" tabIndex={-1}>
      <a className="text-link project-article-back" href="/projects">
        <Arrow direction="right" />
        All projects
      </a>
      <article className="project-article-body">
        {markdown ? (
          <div className="markdown-content">
            <MarkdownArticle content={markdown} />
          </div>
        ) : (
          project.overview?.map(({ title, description }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </section>
          ))
        )}
        <div className="project-article-links">
          {project.github && <ExternalLink href={project.github}>GitHub</ExternalLink>}
          {project.primaryLink && (
            <ExternalLink href={project.primaryLink.url}>{project.primaryLink.label}</ExternalLink>
          )}
          {!project.github && !project.primaryLink && project.url && (
            <ExternalLink href={project.url}>GitHub</ExternalLink>
          )}
          <button className="project-article-top" type="button" onClick={scrollToTop}>
            Back to top
            <Arrow direction="up" />
          </button>
        </div>
      </article>
    </main>
  );
}
