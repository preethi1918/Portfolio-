import React from 'react';
import { FileBadge2 } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { CERTIFICATIONS_LIST } from '../data/portfolioData';

/**
 * Dark-theme Certifications grid on #111827 with thin #253247 borders.
 */
export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-18 border-y border-border bg-elevated py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Certifications
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                Verified learning &amp; credentials.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <Reveal delay={60}>
              <p className="max-w-prose text-lead text-secondary">
                Cloud computing, IoT, and Python for Data Science certifications earned alongside
                academic coursework and national internship programs.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CERTIFICATIONS_LIST.map((cert, idx) => (
            <Reveal
              key={cert.id}
              delay={idx * 60}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-colors duration-200 hover:border-cyan/45 hover:bg-surface-hover"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <span className="font-mono text-xs font-medium text-cyan">
                  {cert.issuer}
                </span>
                <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-secondary">
                  <span>{cert.index}</span>
                  <FileBadge2 size={16} strokeWidth={1.75} className="text-ink" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                  {cert.title}
                </h3>
                <p className="mt-2.5 font-mono text-xs font-medium tabular-nums text-secondary">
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
