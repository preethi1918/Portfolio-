import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import Reveal from './ui/Reveal';
import ProjectModal from './ProjectModal';
import { PROJECTS_DATA } from '../data/portfolioData';

/**
 * Resilient dark-mode project preview frame with graceful fallback.
 */
function ProjectPreviewMedia({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image?.src && !imgFailed) {
    return (
      <img
        src={project.image.src}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface via-elevated to-canvas p-6">
      <div className="flex items-center justify-between font-mono text-xs text-cyan">
        <span>Project {project.number}</span>
        <Layers size={16} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <div className="my-auto py-4 text-center">
        <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {project.title}
        </p>
        <p className="mt-2 text-caption text-secondary">{project.image?.subtitle}</p>
      </div>
      <div className="border-t border-border pt-3 font-mono text-xs text-secondary">
        {project.technologies.slice(0, 4).join(' · ')}
      </div>
    </div>
  );
}

/**
 * Dark-theme asymmetric project showcase with large previews, subtle hover glow,
 * unboxed technology metadata, GitHub link, and conditional Live Demo link.
 */
export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Project Showcase
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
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

        <div className="mt-12 space-y-10 sm:space-y-14">
          {PROJECTS_DATA.items.map((project, idx) => {
            const isLead = idx === 0;
            const isReversed = idx === 1;

            return (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="group grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-all duration-300 hover:border-cyan/45 hover:shadow-glow-cyan lg:grid-cols-12">
                  {/* Large Project Preview Side */}
                  <div
                    className={[
                      'bg-elevated p-4 sm:p-6',
                      isLead ? 'lg:col-span-7' : 'lg:col-span-6',
                      isReversed ? 'lg:order-2' : 'lg:order-1',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} project details`}
                      className="block h-full w-full overflow-hidden rounded-md border border-border bg-canvas text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-elevated"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <ProjectPreviewMedia project={project} />
                      </div>
                    </button>
                  </div>

                  {/* Editorial Project Copy Side */}
                  <div
                    className={[
                      'flex flex-col justify-center p-6 sm:p-8 lg:p-10',
                      isLead ? 'lg:col-span-5' : 'lg:col-span-6',
                      isReversed ? 'lg:order-1' : 'lg:order-2',
                    ].join(' ')}
                  >
                    <div className="flex items-center gap-2.5 font-mono text-xs font-medium text-cyan">
                      <span className="tabular-nums text-ink">{project.number}</span>
                      <span aria-hidden="true" className="text-border">
                        /
                      </span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3 font-display text-h2 sm:text-[1.9rem] font-bold text-ink transition-colors duration-200 group-hover:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-prose text-body leading-[1.7] text-secondary">
                      {project.description}
                    </p>

                    {/* Unboxed Technology Stack */}
                    <div className="mt-6 border-t border-border pt-4">
                      <p className="font-mono text-xs leading-relaxed text-secondary">
                        <span className="text-cyan">Stack: </span>
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button
                        variant="primary"
                        size="sm"
                        iconRight={ArrowUpRight}
                        onClick={() => setSelectedProject(project)}
                      >
                        Inspect Project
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
