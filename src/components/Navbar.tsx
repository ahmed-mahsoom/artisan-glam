import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { LUXURY_EASE } from './motion/EditorialMotion';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleBookNow = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#382A26]/12 bg-[#FAF6F0]/95 py-3.5 sm:py-4 text-[#382A26] shadow-[0_6px_30px_rgba(56,42,38,0.05)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#382A26]/55 via-[#382A26]/22 to-transparent py-4 sm:py-6 text-[#FAF6F0]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-10 lg:px-12">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="group flex flex-col"
            aria-label="ARTISAN GLAM Home"
          >
            <span className="font-serif text-xl tracking-[0.22em] sm:text-2xl">
              {STUDIO_CONFIG.brand.name}
            </span>
            <span
              className={`text-[8px] uppercase tracking-[0.2em] transition-colors duration-300 sm:text-[9px] sm:tracking-[0.34em] ${
                scrolled ? 'text-[#8A7062]' : 'text-[#E9DCCB]/85'
              }`}
            >
              At-Home Henna &amp; Bridal Artistry
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {STUDIO_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#382A26]/80 hover:text-[#382A26]'
                    : 'text-[#FAF6F0]/85 hover:text-[#FAF6F0]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#382A26]' : 'bg-[#E9DCCB]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <motion.button
              type="button"
              onClick={handleBookNow}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              className={`hidden cursor-pointer border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? 'border-[#382A26] bg-[#382A26] text-[#FAF6F0] hover:bg-[#8A7062] hover:border-[#8A7062]'
                  : 'border-[#FAF6F0]/70 bg-[#FAF6F0]/10 text-[#FAF6F0] backdrop-blur-sm hover:bg-[#FAF6F0] hover:text-[#382A26]'
              }`}
            >
              Book Appointment
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors lg:hidden ${
                scrolled
                  ? 'border-[#382A26]/20 text-[#382A26] hover:bg-[#E9DCCB]/40'
                  : 'border-[#FAF6F0]/35 text-[#FAF6F0] hover:bg-[#FAF6F0]/15'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF6F0] px-6 py-6 text-[#382A26] sm:px-10 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#382A26]/12 pb-5">
              <div className="flex flex-col">
                <span className="font-serif text-xl tracking-[0.22em]">
                  {STUDIO_CONFIG.brand.name}
                </span>
                <span className="text-[9px] uppercase tracking-[0.34em] text-[#8A7062]">
                  At-Home Henna &amp; Bridal Artistry
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#382A26]/20 text-[#382A26] transition-colors hover:bg-[#E9DCCB]/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto flex flex-col gap-5 py-8">
              {STUDIO_CONFIG.navigation.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  initial={prefersReduced ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : 0.05 * idx,
                    ease: LUXURY_EASE,
                  }}
                  className="flex items-baseline justify-between border-b border-[#382A26]/10 pb-4 font-serif text-3xl text-[#382A26] transition-colors hover:text-[#8A7062]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#8A7062]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#382A26]/12 pt-6">
              <button
                type="button"
                onClick={handleBookNow}
                className="w-full cursor-pointer bg-[#382A26] py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
              >
                Book Appointment
              </button>
              <p className="text-center text-xs text-[#8A7062]">
                {STUDIO_CONFIG.brand.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
