import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from './motion/EditorialMotion';

export function ServiceAreasSection() {
  const prefersReduced = useReducedMotion();
  const availabilityWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${STUDIO_CONFIG.brand.name}, I would like to check home-service availability for my area.`
  );

  return (
    <section
      id="availability"
      aria-labelledby="availability-heading"
      className="border-t border-[#382A26]/10 bg-[#FAF6F0] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#382A26]/12 pb-10 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              {STUDIO_CONFIG.serviceAreas.eyebrow}
            </p>
            <h2
              id="availability-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] text-[#382A26] sm:text-5xl"
            >
              Serving Every District{' '}
              <span className="italic text-[#8A7062]">Across Kerala</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#382A26]/80">
              {STUDIO_CONFIG.serviceAreas.note}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="shrink-0">
            <motion.a
              href={availabilityWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-3 border border-[#382A26] bg-[#382A26] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062] hover:border-[#8A7062]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Check Area via WhatsApp</span>
            </motion.a>
          </EditorialReveal>
        </div>

        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_CONFIG.serviceAreas.areas.map((area, index) => (
            <StaggerItem key={area.id}>
              <article className="flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#E9DCCB]/25 p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between border-b border-[#382A26]/10 pb-3.5">
                    <span className="font-serif text-sm tracking-[0.2em] text-[#B99B88]">
                      0{index + 1}
                    </span>
                    <MapPin className="h-4 w-4 text-[#8A7062]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl leading-snug text-[#382A26]">
                    {area.name}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#8A7062]">
                    {area.detail}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
