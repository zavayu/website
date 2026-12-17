import { featuredProjects, moreProjects } from '../data/projects.js';
import FeaturedProject from '../components/projects/FeaturedProject.jsx';
import ProjectRow from '../components/projects/ProjectRow.jsx';

export default function ProjectsPage() {
  return (
    <main id="main" className="content-page projects-page" tabIndex={-1}>
      <div className="page-heading">
        <h1>Projects</h1>
        <p>Useful tools, experiments, and things built for a community.</p>
      </div>
      <section className="featured-grid" aria-label="Selected projects">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.slug} project={project} />
        ))}
      </section>
      <section className="project-catalogue" aria-labelledby="more-work">
        <h2 id="more-work">More work</h2>
        <div>
          {moreProjects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
