import React from 'react';
import { Award, Trophy } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

/**
 * Dark-theme achievements section with an electric-blue accented featured honor
 * and clean hairline-separated competition rows.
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
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Achievements
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                {ACHIEVEMENTS_DATA.heading}
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">
                Hackathon awards and technical paper presentation recognitions.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {featured && (
              <Reveal>
                <div className="rounded-lg border border-electric/50 bg-surface p-6 sm:p-8 shadow-glow-blue">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyan">
                      <Trophy size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>{featured.achievement}</span>
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold tabular-nums text-cyan">
                      {featured.highlightMetric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-[1.85rem] font-bold text-ink">
                    {featured.event}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-secondary">
                    {featured.details.map((detail) => (
                      <p key={detail.label}>
                        <span>{detail.label}: </span>
                        <span className="font-medium text-ink">{detail.value}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            <div className="divide-y divide-border border-y border-border">
              {others.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={(idx + 1) * 60}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div>
                    <div className="flex items-center gap-2.5 font-mono text-xs font-medium text-cyan">
                      <Award size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>{item.achievement}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-ink">
                      {item.event}
                    </h3>

                    <div className="mt-1.5 text-sm text-secondary">
                      {item.details.map((detail) => (
                        <p key={detail.label}>
                          {detail.label}:{' '}
                          <span className="font-medium text-ink">{detail.value}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span className="font-mono text-base font-semibold tabular-nums text-ink">
                      {item.highlightMetric}
                    </span>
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
