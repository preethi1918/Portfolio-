import React from 'react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { HERO_DATA } from '../data/portfolioData';

/**
 * Two-column editorial Hero featuring greeting, circular portrait with pastel blue
 * backdrop, and floating exploration card.
 */
export function Hero() {
  const { eyebrow, greetingPrefix, name, title, portrait, floatingCard } = HERO_DATA;

  return (
    <section id="home" className="scroll-mt-18 bg-canvas pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Reveal immediate delay={0}>
              <p className="inline-flex items-center gap-2 rounded-sm bg-pastel/80 px-3 py-1.5 text-eyebrow font-semibold uppercase text-navy">
                {eyebrow}
              </p>
            </Reveal>

            <Reveal immediate delay={70}>
              <h1 className="mt-6 font-serif text-display font-medium text-ink">
                {greetingPrefix} <span className="text-navy">{name}</span>
              </h1>
              <p className="mt-3 font-sans text-lg sm:text-xl font-medium text-secondary-blue">
                {title}
              </p>
            </Reveal>
          </div>

          {/* Right Column: Circular Portrait with Pastel Blue Backdrop & Floating Card */}
          <div className="lg:col-span-5">
            <Reveal immediate delay={150}>
              <div className="relative mx-auto max-w-[23rem] sm:max-w-[25rem] pb-10 sm:pb-8">
                <div
                  aria-hidden="true"
                  className="mx-auto aspect-square w-full rounded-full bg-pastel p-4 sm:p-5"
                >
                  <div className="h-full w-full overflow-hidden rounded-full border-4 border-surface bg-light-blue shadow-card">
                    <img
                      src={portrait.src}
                      alt={portrait.alt}
                      className="h-full w-full object-cover object-[50%_15%]"
                    />
                  </div>
                </div>

                <aside
                  aria-label="Current exploration focus"
                  className="relative -mt-10 mx-4 rounded-md border border-border bg-surface p-4 sm:absolute sm:bottom-0 sm:left-0 sm:right-8 sm:mx-0 sm:mt-0 sm:p-5 shadow-float"
                >
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-secondary-blue">
                    {floatingCard.heading}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-navy">
                    {floatingCard.content}
                  </p>
                </aside>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
