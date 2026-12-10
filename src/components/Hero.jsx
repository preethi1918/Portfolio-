import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  FolderGit2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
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
 * Dark-theme asymmetric two-column Hero with electric blue & cyan accents,
 * geometric-circular portrait with subtle cyan glow, and academic profile block.
 */
export function Hero() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const {
    name,
    role,
    headline,
    description,
    location,
    portrait,
    academicProfile,
    resume,
  } = HERO_DATA;

  return (
    <section
      id="home"
      className="scroll-mt-18 bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Reveal immediate delay={0}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-medium tracking-[0.14em] text-ink">
                <span>{name}</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="text-cyan">{role}</span>
              </div>
            </Reveal>

            <Reveal immediate delay={60}>
              <h1 className="mt-5 max-w-2xl font-display text-display font-bold text-ink">
                {headline}
              </h1>
            </Reveal>

            <Reveal immediate delay={120}>
              <p className="mt-6 max-w-prose text-lead text-secondary">
                {description}
              </p>
            </Reveal>

            <Reveal immediate delay={180}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button href="#projects" variant="primary" size="lg" iconRight={ArrowRight}>
                  Explore My Work
                </Button>
                <Button
                  href={resume.url}
                  download={resume.filename}
                  variant="secondary"
                  size="lg"
                  iconLeft={Download}
                >
                  {resume.label}
                </Button>
              </div>
            </Reveal>

            <Reveal immediate delay={230}>
              <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <ul className="flex flex-wrap items-center gap-x-7 gap-y-3" aria-label="Developer profiles">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = SOCIAL_ICON_MAP[item.id] || ArrowUpRight;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-cyan"
                        >
                          <Icon
                            size={16}
                            strokeWidth={1.75}
                            className="text-secondary transition-colors duration-200 group-hover:text-cyan"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.75}
                            className="text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="inline-flex items-center gap-2 text-sm text-secondary whitespace-nowrap shrink-0">
                  <MapPin size={15} strokeWidth={1.75} className="text-cyan" aria-hidden="true" />
                  <span>{location}</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Circular Portrait with Subtle Cyan Glow & Geometric Framing */}
          <div className="lg:col-span-5">
            <Reveal immediate delay={140}>
              <div className="relative mx-auto max-w-[24rem]">
                {/* Geometric Corner Frames */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rounded-full border border-cyan/25 bg-electric/5"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3 top-14 h-12 w-12 rounded-md border border-border bg-surface/60"
                />

                {/* Portrait with Subtle Cyan Glow */}
                <div className="portrait-glow-ring relative mx-auto aspect-square w-full max-w-[20.5rem] rounded-full border border-cyan/30 bg-surface p-3.5 sm:p-4">
                  <div className="h-full w-full overflow-hidden rounded-full border border-border bg-elevated">
                    {!portraitFailed ? (
                      <img
                        src={portrait.src}
                        alt={portrait.alt}
                        decoding="async"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-[50%_15%] transition-transform duration-500 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-surface p-6 text-center">
                        <span className="font-display text-4xl font-bold text-cyan">PR</span>
                        <span className="mt-2 font-mono text-xs text-secondary">
                          {name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Small Professional Information Element */}
                <aside
                  aria-label="Academic profile summary"
                  className="relative mt-5 rounded-lg border border-border bg-surface p-5 shadow-card"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                    <span className="inline-flex items-center gap-2 text-caption font-semibold text-ink">
                      <GraduationCap size={16} strokeWidth={1.75} className="text-cyan" aria-hidden="true" />
                      <span>{academicProfile.heading}</span>
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-cyan">
                      {academicProfile.timeline}
                    </span>
                  </div>

                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                    {academicProfile.degree}
                  </p>
                  <p className="mt-1 text-sm text-secondary">
                    {academicProfile.institution}
                  </p>
                  <p className="mt-2 text-caption text-secondary">
                    {academicProfile.focus}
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
