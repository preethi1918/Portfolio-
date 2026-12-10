import React from 'react';
import { GraduationCap } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { EDUCATION_LIST } from '../data/portfolioData';

/**
 * Dark vertical Education timeline on #090D18.
 */
export function Education() {
  return (
    <section id="education" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Education
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                Academic foundation.
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">
                Structured academic progression in Artificial Intelligence, Data Science,
                and secondary education.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-9">
              {EDUCATION_LIST.map((item, idx) => (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={idx * 60}
                  className="group relative rounded-lg border border-border bg-surface p-5 sm:p-6 shadow-card transition-colors duration-200 hover:border-cyan/45"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.0625rem] sm:-left-[2.8125rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-cyan bg-canvas transition-colors duration-200 group-hover:border-electric group-hover:bg-electric"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <GraduationCap
                        size={18}
                        strokeWidth={1.75}
                        className="shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <h3 className="break-words font-display text-xl sm:text-2xl font-semibold text-ink">
                        {item.institution}
                      </h3>
                    </div>

                    <span className="font-mono text-xs font-medium tabular-nums text-cyan whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[0.9375rem] font-medium text-ink/90">
                    {item.degree}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-secondary">
                    <span className="font-mono font-semibold tabular-nums text-ink">{item.metric}</span>
                    {item.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </>
                    )}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Education;
