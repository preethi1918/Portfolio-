import React from 'react';
import { Award, Trophy } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

/**
 * Milestones and achievements section with subtle pastel & navy highlights.
 */
export function Achievements() {
  const featured = ACHIEVEMENTS_DATA.items.find((item) => item.featured);
  const others = ACHIEVEMENTS_DATA.items.filter((item) => !item.featured);

  return (
    <section id="achievements" className="scroll-mt-18 bg-canvas py-18 sm:py-22 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Achievements
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                {ACHIEVEMENTS_DATA.heading}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {featured && (
              <Reveal>
                <div className="rounded-lg border border-border border-l-4 border-l-navy bg-surface p-6 sm:p-8 shadow-card transition-colors duration-200 hover:border-secondary-blue">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-sm bg-pastel px-3 py-1 text-caption font-semibold uppercase tracking-[0.08em] text-navy">
                      <Trophy size={14} strokeWidth={1.75} aria-hidden="true" />
                      {featured.achievement}
                    </span>
                    <span className="text-caption tabular-nums font-medium text-secondary-blue">
                      {featured.index}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-[1.75rem] font-medium text-navy">
                    {featured.event}
                  </h3>

                  <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-2">
                    {featured.details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="text-caption uppercase tracking-[0.1em] text-secondary">
                          {detail.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-navy">
                          {detail.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            )}

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {others.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={(idx + 1) * 70}
                  className="rounded-lg border border-border bg-surface p-6 shadow-card transition-colors duration-200 hover:border-secondary-blue"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-light-blue px-2.5 py-1 text-caption font-semibold text-navy">
                      <Award size={14} strokeWidth={1.75} className="text-secondary-blue" aria-hidden="true" />
                      {item.achievement}
                    </span>
                    <span className="text-caption tabular-nums text-secondary-blue">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-medium text-navy">
                    {item.event}
                  </h3>

                  <div className="mt-3 space-y-1 text-sm text-secondary">
                    {item.details.map((detail) => (
                      <p key={detail.label}>
                        {detail.label}:{' '}
                        <span className="font-medium text-ink">{detail.value}</span>
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Achievements;
