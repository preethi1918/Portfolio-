import React from 'react';
import { FileBadge2 } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { CERTIFICATIONS_LIST } from '../data/portfolioData';

/**
 * Light-blue Certification showcase with replaceable certificate image placeholders.
 */
export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-18 border-y border-border bg-light-blue py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Certifications
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                Verified learning &amp; credentials.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <Reveal delay={60}>
              <p className="max-w-prose text-lead text-secondary">
                Academic, cloud computing, IoT, and data science certifications completed
                alongside degree coursework and internship programs.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS_LIST.map((cert, idx) => (
            <Reveal
              key={cert.id}
              delay={idx * 60}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-colors duration-200 hover:border-secondary-blue"
            >
              {/* Certificate Image Placeholder */}
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-canvas">
                {cert.image?.src ? (
                  <img
                    src={cert.image.src}
                    alt={cert.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-canvas to-pastel/80 p-4">
                    <div className="flex items-center justify-between text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-secondary-blue">
                      <span>{cert.index}</span>
                      <FileBadge2 size={15} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <p className="my-auto text-center text-xs font-medium uppercase tracking-[0.12em] text-secondary">
                      Certificate Image Placeholder
                    </p>
                    <span className="text-[0.6875rem] text-secondary">Add image later</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <h3 className="font-serif text-lg font-medium leading-snug text-navy">
                  {cert.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-secondary-blue">
                  {cert.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Certifications;
