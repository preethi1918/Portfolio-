import React, { useEffect, useRef } from 'react';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import Button from './ui/Button';

/**
 * Accessible project inspection modal in the pastel blue & dark navy palette.
 */
export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-float"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="inline-flex items-center gap-2.5 text-eyebrow font-semibold uppercase text-secondary-blue">
            <span className="tabular-nums text-navy">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-canvas text-navy transition-colors duration-200 hover:border-secondary-blue hover:bg-pastel"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <h3 id="project-modal-title" className="mt-5 font-serif text-h1 font-medium text-navy">
          {project.title}
        </h3>

        <div className="mt-5 overflow-hidden rounded-md border border-border bg-light-blue">
          <div className="aspect-[16/9] w-full overflow-hidden">
            {project.image?.src ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-light-blue to-pastel p-6">
                <div className="flex items-center justify-between text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-secondary-blue">
                  <span>Project {project.number}</span>
                  <span>Screenshot Ready</span>
                </div>
                <div className="my-auto text-center">
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                    {project.title}
                  </p>
                  <p className="mt-1.5 text-caption text-secondary">
                    {project.image?.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[0.6875rem] text-secondary">
                  <span>Add screenshot in portfolioData.js</span>
                  <span>16:9</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-body leading-[1.7] text-ink">{project.description}</p>

        <div className="mt-6 border-t border-border pt-5">
          <p className="text-eyebrow font-semibold uppercase text-secondary">
            Technologies
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-light-blue px-3 py-1 text-caption font-medium text-navy"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-border pt-5">
          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              variant="primary"
              size="md"
              iconLeft={FolderGit2}
            >
              GitHub
            </Button>
          )}
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              variant="secondary"
              size="md"
              iconRight={ExternalLink}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
