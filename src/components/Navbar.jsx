import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Container from './layout/Container';
import Button from './ui/Button';
import { BRAND, NAV_LINKS } from '../data/portfolioData';

/**
 * Sticky editorial navigation bar with active section indicator and mobile menu.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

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
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-18 items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={closeMenu}
            className="inline-flex items-baseline rounded-sm font-serif text-2xl font-semibold tracking-[-0.02em] text-navy transition-colors duration-200 hover:text-secondary-blue"
          >
            <span>{BRAND.mark}</span>
            <span className="text-secondary-blue">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-5 lg:gap-7 lg:flex">
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={[
                        'relative py-1.5 text-sm transition-colors duration-200',
                        isActive
                          ? 'font-semibold text-navy'
                          : 'font-medium text-secondary hover:text-navy',
                      ].join(' ')}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-secondary-blue"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <Button href="#contact" variant="primary" size="sm">
              Let&apos;s Talk
            </Button>
          </nav>

          {/* Tablet/Mobile Right Actions */}
          <div className="flex items-center gap-3 lg:hidden">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Let&apos;s Talk
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-navy transition-colors duration-200 hover:border-secondary-blue hover:bg-light-blue"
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
          className="border-t border-border bg-surface lg:hidden"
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
                        isActive ? 'font-semibold text-navy' : 'text-ink hover:text-secondary-blue',
                      ].join(' ')}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-secondary-blue" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex justify-end">
              <Button href="#contact" variant="primary" size="md" onClick={closeMenu} className="w-full sm:w-auto">
                Let&apos;s Talk
              </Button>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
