import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Container from './layout/Container';
import { BRAND, NAV_LINKS, SOCIAL_LINKS } from '../data/portfolioData';

/**
 * Light-blue editorial footer with navigation, social links, dynamic year, and Back to Top.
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
    <footer className="border-t border-border bg-light-blue py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-baseline font-serif text-2xl font-semibold tracking-[-0.02em] text-navy"
            >
              <span>{BRAND.mark}</span>
              <span className="text-secondary-blue">.</span>
            </a>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-secondary">
              {BRAND.tagline}
            </p>
            <p className="mt-5 text-caption text-secondary">
              &copy; {currentYear} Preethi R. All rights reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-eyebrow font-semibold uppercase text-navy">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-ink transition-colors duration-200 hover:text-navy"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="md:text-right">
              <p className="text-eyebrow font-semibold uppercase text-navy">
                Profiles
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors duration-200 hover:text-navy"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} className="text-secondary-blue" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-caption font-semibold text-navy transition-colors duration-200 hover:border-secondary-blue hover:bg-pastel"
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
