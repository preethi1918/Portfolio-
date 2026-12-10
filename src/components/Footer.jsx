import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Container from './layout/Container';
import { BRAND, FOOTER_LINKS, SOCIAL_LINKS } from '../data/portfolioData';

/**
 * Dark-theme footer on #111827 with navigation, developer profiles, and Back to Top.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-elevated py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-baseline font-display text-2xl font-bold tracking-[-0.03em] text-ink"
            >
              <span>{BRAND.mark}</span>
              <span className="text-cyan">.</span>
            </a>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-secondary">
              {BRAND.tagline}
            </p>
            <p className="mt-5 font-mono text-xs text-secondary">
              &copy; {currentYear} Preethi R. All rights reserved.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium text-ink">Navigation</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-secondary transition-colors duration-200 hover:text-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="md:text-right">
              <p className="font-mono text-xs font-medium text-ink">Profiles</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-200 hover:text-cyan"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} className="text-cyan" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-caption font-semibold text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-cyan/60 hover:bg-surface-hover hover:text-cyan"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
