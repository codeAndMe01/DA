import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Sectors', href: '#sectors' },
  { label: 'Projects', href: '#projects' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'About', href: '#about' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Lock page scroll behind the mobile menu; Escape closes it.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMobileMenuOpen(false);
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onResize = () => desktop.matches && setMobileMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [mobileMenuOpen]);

  const solid = scrolled && !mobileMenuOpen;

  const handleLinkClick = () => {
    document.body.style.overflow = '';
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        mobileMenuOpen
          ? 'border-white/10 bg-[#0A0E14]'
          : solid
            ? 'border-slate-200/80 bg-white/90 backdrop-blur-xl'
            : 'border-white/10 bg-gradient-to-b from-[#0A0E14]/70 to-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label="Dania Advertising home" onClick={handleLinkClick}>
          <BrandLogo inverted={!solid} />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[0.9375rem] font-medium transition-colors ${
                  solid
                    ? isActive ? 'text-[#0A0E14]' : 'text-slate-500 hover:text-[#0A0E14]'
                    : isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#009FE3]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenQuote}
            className={`btn hidden !min-h-11 lg:inline-flex ${solid ? 'btn-dark' : 'btn-light'}`}
          >
            Get a quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              solid ? 'border-slate-200 text-[#0A0E14]' : 'border-white/20 text-white'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto bg-[#0A0E14] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="wrap flex min-h-full flex-col pt-4 pb-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`border-b border-white/10 py-5 font-display text-3xl font-semibold [font-stretch:112%] ${
                    activeSection === link.href ? 'text-[#38BDF8]' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    // Wait for the scroll lock to lift before scrolling.
                    setTimeout(onOpenQuote, 50);
                  }}
                  className="btn btn-primary w-full"
                >
                  Get a quote
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
