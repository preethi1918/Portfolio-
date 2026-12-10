import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, FolderGit2, Layers, X } from 'lucide-react';
import Button from './ui/Button';

/**
 * Accessible dark-theme project inspection modal.
 */
export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium text-cyan">
            <span className="tabular-nums text-ink">{project.number}</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span>{project.category}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-canvas text-ink transition-colors duration-200 hover:border-cyan/60 hover:bg-surface-hover"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <h3 id="project-modal-title" className="mt-5 font-display text-h1 font-bold text-ink">
          {project.title}
        </h3>

        <div className="mt-5 overflow-hidden rounded-md border border-border bg-elevated">
          <div className="aspect-[16/9] w-full overflow-hidden">
            {project.image?.src && !imgFailed ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-surface to-canvas p-6">
                <div className="flex items-center justify-between font-mono text-xs text-cyan">
                  <span>Project {project.number}</span>
                  <Layers size={16} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="my-auto text-center">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    {project.title}
                  </p>
                  <p className="mt-1.5 text-caption text-secondary">
                    {project.image?.subtitle}
                  </p>
                </div>
                <div className="font-mono text-xs text-secondary">
                  {project.technologies.join(' · ')}
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-body leading-[1.7] text-ink/90">{project.description}</p>

        <div className="mt-6 border-t border-border pt-5">
          <p className="font-mono text-xs font-medium text-cyan">Technologies Used</p>
          <p className="mt-2 font-mono text-sm leading-relaxed text-ink">
            {project.technologies.join(' · ')}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-border pt-5">
          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              variant="primary"
              size="md"
              iconLeft={FolderGit2}
            >
              View on GitHub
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
