import React from 'react';
import { BarChart3, Code, Database, Layers, Users, Wrench } from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code,
  database: Database,
  'data-analytics': BarChart3,
  frameworks: Layers,
  tools: Wrench,
  'soft-skills': Users,
};

/**
 * Light-blue Skills section with minimal pastel blue tags and no fake progress indicators.
 */
export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-18 border-y border-border bg-light-blue py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase text-secondary-blue">
                Skills
              </p>
              <h2 className="mt-3 font-serif text-h1 font-medium text-navy">
                Technologies I work with.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <Reveal delay={60}>
              <p className="max-w-prose text-lead text-secondary">
                Organized technical capabilities across programming, databases, data
                analytics, web frameworks, developer tooling, and collaboration.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code;
            return (
              <Reveal
                key={group.id}
                delay={idx * 50}
                className="border-b border-border py-7 md:px-6 md:odd:pl-0 md:even:border-l lg:odd:pl-6 lg:border-l lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-pastel text-navy">
                      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                      {group.title}
                    </h3>
                  </div>
                  <span className="text-caption tabular-nums text-secondary-blue">
                    {group.index}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-secondary-blue hover:bg-pastel/60 hover:text-navy"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
