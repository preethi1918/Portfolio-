import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Braces,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import Container from './layout/Container';
import Reveal from './ui/Reveal';
import { SKILL_FILTER_CATEGORIES, SKILLS_LIST } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  java: Braces,
  python: Terminal,
  c: Cpu,
  sql: Database,
  mysql: Database,
  mongodb: Layers,
  excel: FileSpreadsheet,
  'power-bi': BarChart3,
  react: Globe,
  fastapi: Server,
  git: GitBranch,
  github: FolderGit2,
  vscode: Code2,
};

const CATEGORY_FALLBACK_ICON = {
  programming: Code2,
  databases: Database,
  'data-analytics': BarChart3,
  frameworks: Layers,
  tools: Wrench,
};

/**
 * Interactive dark-theme Skills section with category filtering,
 * clean technology icons, and architectural #151E2E tiles.
 */
export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS_LIST;
    return SKILLS_LIST.filter((skill) => skill.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="scroll-mt-18 border-y border-border bg-elevated py-18 sm:py-22 lg:py-26"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-eyebrow font-medium uppercase text-cyan">
                Technical Stack
              </p>
              <h2 className="mt-3 font-display text-h1 font-bold text-ink">
                Languages, frameworks &amp; data tools.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={60}>
              <p className="max-w-prose text-lead text-secondary">
                Core technologies spanning software development, relational and NoSQL
                databases, data analytics, web APIs, and version control.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <Reveal delay={90}>
          <div className="mt-10 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-canvas p-1.5"
            >
              {SKILL_FILTER_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={[
                      'rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200',
                      isSelected
                        ? 'bg-electric text-white shadow-glow-blue'
                        : 'text-secondary hover:bg-surface hover:text-ink',
                    ].join(' ')}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs tabular-nums text-secondary whitespace-nowrap shrink-0">
              {filteredSkills.length} / {SKILLS_LIST.length} technologies
            </p>
          </div>
        </Reveal>

        {/* Clean Technology Tiles Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill) => {
            const Icon =
              SKILL_ICON_MAP[skill.id] ||
              CATEGORY_FALLBACK_ICON[skill.categoryId] ||
              Code2;

            return (
              <div
                key={skill.id}
                className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-all duration-200 hover:border-cyan/45 hover:bg-surface-hover"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-canvas text-cyan transition-colors duration-200 group-hover:border-electric/60 group-hover:bg-electric group-hover:text-white">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <span className="text-right font-mono text-[0.6875rem] font-medium text-secondary">
                    {skill.categoryLabel}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-lg font-semibold text-ink transition-colors duration-200 group-hover:text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-caption leading-relaxed text-secondary">
                    {skill.context}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
