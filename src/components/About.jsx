import React from 'react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { ABOUT_DATA } from '../data/portfolioData';

/**
 * Secondary-dark (#111827) asymmetric split About section.
 */
export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-18 border-y border-border bg-elevated py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & Quick Facts Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                About Me
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                {ABOUT_DATA.heading}
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <dl className="divide-y divide-border border-y border-border">
                {ABOUT_DATA.summaryFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                  >
                    <dt className="text-secondary">{fact.label}</dt>
                    <dd className="text-right font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right Column: Narrative & 3 Clean Structured Blocks */}
          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <div className="max-w-prose space-y-4 text-body sm:text-[1.0625rem] leading-[1.75] text-ink/90">
                {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_DATA.highlights.map((block) => (
                  <div
                    key={block.label}
                    className="rounded-lg border border-border bg-surface p-5 transition-colors duration-200 hover:border-cyan/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-caption font-semibold text-cyan">
                        {block.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-secondary">
                        {block.index}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-ink">
                      {block.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
