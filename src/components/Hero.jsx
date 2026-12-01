import React from 'react';
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Download, FolderGit2, MapPin } from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import Reveal from './ui/Reveal';
import { HERO_DATA, SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICON_MAP = {
  github: FolderGit2,
  linkedin: Briefcase,
  leetcode: Code2,
};

/**
 * Reference-inspired two-column editorial Hero with circular portrait,
 * pastel blue backdrop, floating exploration card, and minimal social strip.
 */
export function Hero() {
  const {
    eyebrow,
    greetingPrefix,
    name,
    title,
    description,
    location,
    portrait,
    floatingCard,
    resume,
  } = HERO_DATA;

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
                {greetingPrefix}{' '}
                <span className="text-navy">
                  {name}
                </span>
              </h1>
              <p className="mt-3 font-sans text-lg sm:text-xl font-medium text-secondary-blue">
                {title}
              </p>
            </Reveal>

            <Reveal immediate delay={140}>
              <p className="mt-5 max-w-prose text-lead text-secondary">
                {description}
              </p>
            </Reveal>

            <Reveal immediate delay={210}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button href="#projects" variant="primary" size="lg" iconRight={ArrowRight}>
                  View My Work
                </Button>
                <Button href="#about" variant="secondary" size="lg">
                  About Me
                </Button>
                <Button
                  href={resume.url}
                  download={resume.filename}
                  variant="link"
                  iconLeft={Download}
                  className="ml-1 py-2"
                >
                  {resume.label}
                </Button>
              </div>

              <div className="mt-7 inline-flex items-center gap-2 text-sm text-secondary">
                <MapPin size={16} strokeWidth={1.75} className="text-secondary-blue" aria-hidden="true" />
                <span>{location}</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Circular Portrait with Pastel Blue Backdrop & Floating Card */}
          <div className="lg:col-span-5">
            <Reveal immediate delay={150}>
              <div className="relative mx-auto max-w-[23rem] sm:max-w-[25rem] pb-10 sm:pb-8">
                {/* Soft Pastel Blue Circular Backdrop */}
                <div
                  aria-hidden="true"
                  className="mx-auto aspect-square w-full rounded-full bg-pastel p-4 sm:p-5"
                >
                  <div className="h-full w-full overflow-hidden rounded-full border-4 border-surface bg-light-blue shadow-card">
                    <img
                      src={portrait.src}
                      alt={portrait.alt}
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-[50%_15%] transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Floating Information Card */}
                <aside
                  aria-label="Current exploration focus"
                  className="hero-float-card relative -mt-10 mx-4 rounded-md border border-border bg-surface p-4 sm:absolute sm:bottom-0 sm:left-0 sm:right-8 sm:mx-0 sm:mt-0 sm:p-5 shadow-float"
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

        {/* Minimal Horizontal Social Profile Strip */}
        <Reveal immediate delay={260}>
          <div className="mt-12 border-t border-border pt-7 sm:mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-eyebrow font-semibold uppercase text-secondary">
                Profiles
              </span>

              <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICON_MAP[item.id] || ArrowUpRight;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-navy"
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.75}
                          className="text-secondary-blue transition-colors duration-200 group-hover:text-navy"
                          aria-hidden="true"
                        />
                        <span className="border-b border-transparent pb-0.5 transition-colors duration-200 group-hover:border-secondary-blue">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.75}
                          className="text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Hero;
