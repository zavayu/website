import { useLayoutEffect, useRef } from 'react';
import { projects } from '../data/projects.js';
import ProjectRow from '../components/projects/ProjectRow.jsx';

export default function ProjectsPage() {
  const catalogueRef = useRef(null);

  useLayoutEffect(() => {
    const container = catalogueRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rows = Array.from(container.querySelectorAll('.project-row'));
    container.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => rows.indexOf(a.target) - rows.indexOf(b.target));

        visible.forEach((entry, index) => {
          const row = entry.target;
          row.style.transitionDelay = `${index * 140}ms`;
          row.classList.add('is-visible');
          observer.unobserve(row);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="main" className="content-page projects-page" tabIndex={-1}>
      <div className="page-heading">
        <h1>Projects</h1>
        <p>A list of some of the things I've built.</p>
      </div>
      <section className="project-catalogue" aria-label="Projects" ref={catalogueRef}>
        <div>
          {projects.map((project) => (
            <ProjectRow key={project.slug ?? project.name} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
