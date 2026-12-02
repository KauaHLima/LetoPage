import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/site';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import Button from './Button';
import Container from './Container';

export default function Header({ showBrandWordmark = true }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  // Encolhe e adiciona sombra ao rolar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Destaca o link ativo conforme a seção visível via IntersectionObserver
  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) => link.href.replace('#', ''));
    const observed = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    const attachSections = () => {
      sectionIds.forEach((id) => {
        if (observed.has(id)) return;
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          observed.add(id);
        }
      });
    };

    attachSections();

    return () => {
      observer.disconnect();
    };
  }, []);

  // Fecha menu mobile com Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300 motion-reduce:transition-none ${
        isScrolled
          ? 'border-slate-200/90 bg-white/95 shadow-soft'
          : 'border-slate-200/60 bg-white/80 shadow-none'
      }`}
    >
      <Container
        className={`flex items-center justify-between gap-4 transition-all duration-300 motion-reduce:transition-none ${
          isScrolled ? 'h-14' : 'h-16'
        }`}
      >
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className={`relative inline-flex min-w-[68px] items-center font-heading font-extrabold tracking-tight text-leto-navy transition-all duration-300 hover:opacity-90 ${
            isScrolled ? 'text-xl' : 'text-2xl'
          }`}
        >
          {showBrandWordmark ? (
            <motion.span
              layoutId={prefersReducedMotion ? undefined : 'leto-brand-wordmark'}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {siteConfig.name}
            </motion.span>
          ) : (
            <span className="invisible" aria-hidden="true">
              {siteConfig.name}
            </span>
          )}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-leto-navy'
                    : 'text-leto-body hover:text-leto-blue-dark'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-leto-teal transition-all duration-200 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button
            href={siteConfig.headerCta.href}
            variant="primary"
            size="sm"
            className="whitespace-nowrap"
          >
            {siteConfig.headerCta.label}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-leto-navy transition-colors hover:border-leto-blue hover:text-leto-blue lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="border-t border-slate-200/80 bg-white/95 px-4 pb-6 pt-4 shadow-soft backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'border-l-4 border-l-leto-teal bg-leto-surface font-semibold text-leto-navy'
                        : 'text-leto-body hover:bg-leto-surface hover:text-leto-blue-dark'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <Button
              href={siteConfig.headerCta.href}
              variant="primary"
              size="md"
              className="w-full"
              onClick={handleLinkClick}
            >
              {siteConfig.headerCta.label}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
