import { projects } from '../data/projects.js';
import ProjectRow from '../components/projects/ProjectRow.jsx';

export default function ProjectsPage() {
  return (
    <main id="main" className="content-page projects-page" tabIndex={-1}>
      <div className="page-heading">
        <h1>Projects</h1>
        <p>A list of some of the things I've built.</p>
      </div>
      <section className="project-catalogue" aria-label="Projects">
        <div>
          {projects.map((project) => (
            <ProjectRow key={project.slug ?? project.name} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
