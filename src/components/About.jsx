import React from 'react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { ABOUT_DATA } from '../data/portfolioData';

/**
 * Light-blue editorial About Me band with personal narrative and three highlight blocks.
 */
export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-18 border-y border-border bg-light-blue py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                About
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                {ABOUT_DATA.heading}
              </h2>
            </Reveal>
          </div>

          {/* Right Column: Narrative & 3 Editorial Information Blocks */}
          <div className="lg:col-span-8">
            <Reveal delay={70}>
              <div className="space-y-4 text-body sm:text-[1.0625rem] leading-[1.75] text-ink max-w-prose">
                {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
                {ABOUT_DATA.highlights.map((block) => (
                  <div
                    key={block.label}
                    className="border-l-2 border-secondary-blue/60 pl-4 transition-colors duration-200 hover:border-navy"
                  >
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-secondary-blue">
                      {block.label}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-navy">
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
