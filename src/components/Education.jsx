import React from 'react';
import { GraduationCap } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { EDUCATION_LIST } from '../data/portfolioData';

/**
 * Vertical editorial Education timeline.
 */
export function Education() {
  return (
    <section id="education" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Education
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                Academic foundation.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary max-w-xs">
                Structured academic progression in Artificial Intelligence, Data Science,
                and secondary education.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-8 border-l-2 border-pastel pl-6 sm:pl-9">
              {EDUCATION_LIST.map((item, idx) => (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={idx * 70}
                  className="group relative rounded-md border border-border bg-surface p-5 sm:p-6 shadow-card transition-colors duration-200 hover:border-secondary-blue"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.1875rem] sm:-left-[2.9375rem] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-secondary-blue bg-canvas transition-colors duration-200 group-hover:bg-navy group-hover:border-navy"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-navy group-hover:bg-surface" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <GraduationCap
                        size={18}
                        strokeWidth={1.75}
                        className="shrink-0 text-secondary-blue"
                        aria-hidden="true"
                      />
                      <h3 className="break-words font-serif text-xl sm:text-2xl font-medium text-navy">
                        {item.institution}
                      </h3>
                    </div>

                    <span className="rounded-sm bg-pastel px-2.5 py-1 text-caption font-medium text-navy">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[0.9375rem] font-medium text-ink">
                    {item.degree}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-secondary">
                    <span className="font-semibold text-navy">{item.metric}</span>
                    {item.location && <span>{item.location}</span>}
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
