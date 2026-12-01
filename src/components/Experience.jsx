import React from 'react';
import { Briefcase } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { EXPERIENCE_DATA } from '../data/portfolioData';

/**
 * Light-blue Experience timeline showcasing verified internships.
 */
export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-18 border-y border-border bg-light-blue py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Experience
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                {EXPERIENCE_DATA.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary max-w-xs">
                Internships across software development, data analytics, and enterprise
                engineering programs.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-7 border-l-2 border-secondary-blue/40 pl-6 sm:pl-9">
              {EXPERIENCE_DATA.items.map((item, idx) => (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={idx * 70}
                  className="group relative rounded-md border border-border bg-surface p-5 sm:p-6 shadow-card transition-colors duration-200 hover:border-secondary-blue"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.1875rem] sm:-left-[2.9375rem] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-secondary-blue bg-light-blue transition-colors duration-200 group-hover:border-navy group-hover:bg-navy"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-navy group-hover:bg-surface" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Briefcase
                        size={17}
                        strokeWidth={1.75}
                        className="shrink-0 text-secondary-blue"
                        aria-hidden="true"
                      />
                      <h3 className="break-words font-serif text-xl sm:text-2xl font-medium text-navy">
                        {item.company}
                      </h3>
                    </div>

                    {item.duration && (
                      <span className="rounded-sm bg-pastel px-2.5 py-1 text-caption font-medium text-navy">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[0.9375rem] font-semibold text-secondary-blue">
                    {item.role}
                  </p>

                  {item.description && (
                    <p className="mt-3 max-w-prose text-sm sm:text-[0.9375rem] leading-[1.7] text-ink">
                      {item.description}
                    </p>
                  )}
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Experience;
