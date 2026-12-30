import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';
import { LUXURY_EASE } from './motion/EditorialMotion';

interface HeroSectionProps {
  onExploreServices: () => void;
  onBookAppointment: () => void;
}

export function HeroSection({
  onExploreServices,
  onBookAppointment,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const whatsAppUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);

  return (
    <section
      id="home"
      aria-label="Hero showcase"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#382A26] pb-12 pt-28 text-[#FAF6F0] sm:min-h-screen sm:items-center sm:pb-20 sm:pt-28"
    >
      {/* Editorial Background Photography */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.05, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: prefersReduced ? 0 : 1.35, ease: LUXURY_EASE }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-bridal.jpg"
          alt="Luxury bride wearing luminous bridal makeup and delicate henna artistry"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_25%] sm:object-center"
        />
        {/* Layered editorial scrim for typography contrast without flattening warmth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#382A26]/88 via-[#382A26]/55 to-[#382A26]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#382A26]/75 via-transparent to-[#382A26]/35 sm:from-[#382A26]/45"
        />
      </motion.div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="h-px w-8 bg-[#E9DCCB]/75" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#E9DCCB]">
              Mobile Henna &amp; Bridal Makeover Artistry
            </p>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.85, delay: 0.22, ease: LUXURY_EASE }}
            className="font-serif text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-[#FAF6F0] sm:text-6xl sm:leading-[1.05] lg:text-[4.55rem]"
          >
            Luxury Beauty,
            <span className="block italic text-[#E9DCCB]">
              Brought to Your Doorstep.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.8, delay: 0.36, ease: LUXURY_EASE }}
            className="mt-6 max-w-lg text-sm font-light leading-relaxed text-[#FAF6F0]/86 sm:text-base"
          >
            ARTISAN GLAM is a mobile bridal beauty service travelling to clients&apos;
            homes across every district in Kerala, India—bringing bespoke organic henna
            artistry and luminous occasion makeovers directly to your doorstep.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.8, delay: 0.48, ease: LUXURY_EASE }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.button
              type="button"
              onClick={onBookAppointment}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-3 bg-[#FAF6F0] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#382A26] transition-colors duration-300 hover:bg-[#E9DCCB] sm:py-4"
            >
              <span>Book Your Appointment</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              onClick={onExploreServices}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-[#FAF6F0]/55 bg-[#382A26]/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6F0] backdrop-blur-sm transition-colors duration-300 hover:border-[#E9DCCB] hover:bg-[#FAF6F0]/12 sm:py-4"
            >
              Explore Services
            </motion.button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-2 py-2 text-[11px] uppercase tracking-[0.2em] text-[#E9DCCB] transition-colors hover:text-[#FAF6F0]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.9, delay: 0.75 }}
        className="pointer-events-none absolute bottom-7 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#E9DCCB]/80 sm:right-10 lg:flex"
      >
        <span>Scroll to Explore</span>
        <span className="h-px w-10 bg-[#E9DCCB]/60" aria-hidden="true" />
      </motion.div>
    </section>
  );
}
