import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Home, MessageCircle, Sparkles, Clock } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from './motion/EditorialMotion';

interface AtHomeExperienceSectionProps {
  onBookClick: () => void;
}

const AT_HOME_PILLARS = [
  {
    index: '01',
    icon: Home,
    title: 'Zero Travel, Pure Comfort',
    description:
      'Skip wedding-day traffic and waiting rooms. Relax in familiar surroundings with family nearby while we set up discreetly in your chosen room.',
  },
  {
    index: '02',
    icon: Sparkles,
    title: 'Curated Kit Brought to You',
    description:
      'From freshly prepared organic henna cones to luxury skin-first complexion essentials and hygienic tools, everything arrives ready at your door.',
  },
  {
    index: '03',
    icon: Clock,
    title: 'Aligned to Your Schedule',
    description:
      'Dedicated one-on-one attention paced carefully around your mehendi ritual, photography timeline, and bridal dressing schedule.',
  },
];

export function AtHomeExperienceSection({
  onBookClick,
}: AtHomeExperienceSectionProps) {
  const prefersReduced = useReducedMotion();
  const whatsAppUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);

  return (
    <section
      id="at-home"
      aria-labelledby="at-home-heading"
      className="border-t border-[#382A26]/10 bg-[#E9DCCB]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <EditorialReveal className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              Private Mobile Service
            </p>
            <h2
              id="at-home-heading"
              className="mt-4 font-serif text-3xl leading-[1.14] text-[#382A26] sm:text-5xl"
            >
              Your Beauty Experience,{' '}
              <span className="italic text-[#8A7062]">At Home</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#382A26]/82 sm:text-base">
              ARTISAN GLAM travels directly to clients&apos; homes across every place and
              district in Kerala, India—transforming your bedroom, living space, or
              bridal suite into a calm sanctuary of bespoke artistry. Enjoy unhurried
              henna application and editorial makeover styling without ever stepping
              outside.
            </p>
          </EditorialReveal>

          <EditorialReveal
            delay={0.1}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end"
          >
            <motion.button
              type="button"
              onClick={onBookClick}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 bg-[#382A26] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
            >
              <span>Request Home Visit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-[#382A26]/30 bg-[#FAF6F0] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#382A26] transition-colors hover:border-[#382A26] hover:bg-[#E9DCCB]/40"
            >
              <MessageCircle className="h-4 w-4 text-[#8A7062]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </EditorialReveal>
        </div>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {AT_HOME_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.index}>
                <article className="flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#FAF6F0] p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#382A26]/10 pb-4">
                      <span className="font-serif text-sm tracking-[0.22em] text-[#B99B88]">
                        {item.index}
                      </span>
                      <Icon className="h-4 w-4 text-[#8A7062]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-[#382A26]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#382A26]/78 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
