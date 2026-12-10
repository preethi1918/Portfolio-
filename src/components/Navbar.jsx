import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import { BRAND, NAV_LINKS } from '../data/portfolioData';

/**
 * Sticky dark navigation bar following the 3-zone Top Bar Contract:
 * single-line wordmark, 5 single-line nav links, and 1 primary action.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 sm:h-18 items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            onClick={closeMenu}
            className="inline-flex items-baseline whitespace-nowrap shrink-0 rounded-sm font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-ink transition-colors duration-200 hover:text-white"
          >
            <span>{BRAND.mark}</span>
            <span className="text-cyan">.</span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={[
                    'relative py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors duration-200',
                    isActive
                      ? 'font-semibold text-white'
                      : 'font-medium text-secondary hover:text-ink',
                  ].join(' ')}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-cyan"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Contact Me
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors duration-200 hover:border-cyan/60 hover:bg-surface-hover lg:hidden"
            >
              {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-elevated lg:hidden"
        >
          <Container className="py-5">
            <ul className="divide-y divide-border border-y border-border">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className={[
                        'flex items-center justify-between py-3.5 text-[0.9375rem] transition-colors duration-200',
                        isActive ? 'font-semibold text-cyan' : 'text-ink hover:text-white',
                      ].join(' ')}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono text-xs text-cyan">Active</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4">
              <Button
                href="#contact"
                variant="primary"
                size="md"
                onClick={closeMenu}
                className="w-full"
              >
                Contact Me
              </Button>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
