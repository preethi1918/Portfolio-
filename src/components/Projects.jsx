import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import Reveal from './ui/Reveal';
import ProjectModal from './ProjectModal';
import { PROJECTS_DATA } from '../data/portfolioData';

/**
 * Alternating image-based editorial project gallery on white cards.
 */
export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Projects
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                {PROJECTS_DATA.heading}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={60}>
              <p className="max-w-prose text-lead text-secondary lg:ml-auto">
                {PROJECTS_DATA.subtitle}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 space-y-10 sm:space-y-12">
          {PROJECTS_DATA.items.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="group grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-colors duration-200 hover:border-secondary-blue lg:grid-cols-12">
                  {/* Large Visual Preview Side */}
                  <div
                    className={[
                      'bg-light-blue p-4 sm:p-6 lg:col-span-6',
                      isReversed ? 'lg:order-2' : 'lg:order-1',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} project details`}
                      className="block h-full w-full overflow-hidden rounded-md border border-border bg-canvas text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue focus-visible:ring-offset-2"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        {project.image?.src ? (
                          <img
                            src={project.image.src}
                            alt={project.image.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-light-blue via-canvas to-pastel p-5 sm:p-7 transition-transform duration-500 group-hover:scale-[1.02]">
                            <div className="flex items-center justify-between text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-secondary-blue">
                              <span>Project {project.number}</span>
                              <span>Preview Frame</span>
                            </div>

                            <div className="my-auto py-4 text-center">
                              <p className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.01em] text-navy">
                                {project.title}
                              </p>
                              <p className="mt-2 text-caption text-secondary">
                                {project.image?.subtitle}
                              </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-border/70 pt-3 text-[0.6875rem] text-secondary">
                              <span>{project.technologies.slice(0, 3).join(' · ')}</span>
                              <span className="font-medium text-navy">16:10</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Editorial Project Copy Side */}
                  <div
                    className={[
                      'flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10',
                      isReversed ? 'lg:order-1' : 'lg:order-2',
                    ].join(' ')}
                  >
                    <div className="flex items-center gap-2.5 text-eyebrow font-semibold uppercase text-secondary-blue">
                      <span className="tabular-nums text-navy">{project.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-h2 sm:text-[1.875rem] font-medium text-navy transition-colors duration-200 group-hover:text-secondary-blue">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-prose text-body leading-[1.7] text-secondary">
                      {project.description}
                    </p>

                    <ul
                      className="mt-6 flex flex-wrap gap-2"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-pastel/75 px-3 py-1 text-caption font-medium text-navy"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Button
                        variant="primary"
                        size="sm"
                        iconRight={ArrowUpRight}
                        onClick={() => setSelectedProject(project)}
                      >
                        View Project
                      </Button>

                      {project.githubUrl && (
                        <Button
                          href={project.githubUrl}
                          variant="secondary"
                          size="sm"
                          iconLeft={FolderGit2}
                        >
                          GitHub
                        </Button>
                      )}

                      {project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          variant="link"
                          iconRight={ExternalLink}
                          className="ml-1"
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
