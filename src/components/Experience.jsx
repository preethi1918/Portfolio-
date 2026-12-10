import React from 'react';
import { Briefcase } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { EXPERIENCE_DATA } from '../data/portfolioData';

/**
 * Dark vertical Experience timeline on #111827 showcasing verified internships.
 */
export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-18 border-y border-border bg-elevated py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Experience
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                {EXPERIENCE_DATA.heading}
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">
                Internships across software development, data analytics, and enterprise
                engineering programs.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-9">
              {EXPERIENCE_DATA.items.map((item, idx) => (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={idx * 60}
                  className="group relative rounded-lg border border-border bg-surface p-5 sm:p-6 shadow-card transition-colors duration-200 hover:border-cyan/45"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.0625rem] sm:-left-[2.8125rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-cyan bg-elevated transition-colors duration-200 group-hover:border-electric group-hover:bg-electric"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Briefcase
                        size={17}
                        strokeWidth={1.75}
                        className="shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <h3 className="break-words font-display text-xl sm:text-2xl font-semibold text-ink">
                        {item.company}
                      </h3>
                    </div>

                    {item.duration && (
                      <span className="font-mono text-xs font-medium tabular-nums text-secondary whitespace-nowrap shrink-0">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[0.9375rem] font-medium text-cyan">
                    {item.role}
                  </p>

                  {item.description && (
                    <p className="mt-3 max-w-prose text-sm sm:text-[0.9375rem] leading-[1.7] text-secondary">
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
