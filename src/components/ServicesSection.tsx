import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';
import { SERVICE_CATEGORIES } from '../data/services';
import {
  EditorialReveal,
  ImageMaskReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from './motion/EditorialMotion';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#382A26]/10 bg-[#FAF6F0] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#382A26]/12 pb-12 md:flex-row md:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              Bespoke Offerings
            </p>
            <h2
              id="services-heading"
              className="mt-4 font-serif text-3xl leading-[1.12] text-[#382A26] sm:text-5xl"
            >
              Curated Services in{' '}
              <span className="italic text-[#8A7062]">Henna &amp; Makeover</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.12} className="max-w-md">
            <p className="text-xs leading-relaxed text-[#8A7062] sm:text-sm">
              Every service is brought directly to your home anywhere in Kerala and
              customized around design density, skin tone harmony, and event timing.
            </p>
          </EditorialReveal>
        </div>

        {/* Custom Quotation Notice (No Fixed Pricing) */}
        <EditorialReveal delay={0.14}>
          <div className="mt-10 flex flex-col justify-between gap-5 border border-[#382A26]/12 bg-[#E9DCCB]/30 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <p className="text-xs leading-relaxed text-[#382A26]/88 sm:text-sm">
              {STUDIO_CONFIG.brand.pricingNotice}
            </p>
            <a
              href={buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.quoteGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 border border-[#382A26] bg-[#382A26] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062] hover:border-[#8A7062]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Request Quotation</span>
            </a>
          </div>
        </EditorialReveal>

        {/* Two Visually Distinct Categories */}
        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          {SERVICE_CATEGORIES.map((category, categoryIndex) => {
            const isMakeover = category.id === 'makeover';

            return (
              <div
                key={category.id}
                className={`grid items-start gap-12 lg:grid-cols-12 lg:gap-14 ${
                  isMakeover
                    ? 'bg-[#E9DCCB]/35 p-6 sm:p-10 lg:p-12 border border-[#382A26]/10'
                    : ''
                }`}
              >
                {/* Category Editorial Visual & Summary */}
                <div
                  className={`lg:col-span-5 ${
                    categoryIndex % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <EditorialReveal>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[#8A7062]">
                      {category.eyebrow}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-[#382A26] sm:text-4xl">
                      {category.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#382A26]/80">
                      {category.description}
                    </p>
                  </EditorialReveal>

                  <ImageMaskReveal delay={0.1} className="mt-8 bg-[#E9DCCB]/50">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </ImageMaskReveal>
                </div>

                {/* Category Service Cards */}
                <StaggerGroup
                  className={`grid gap-5 sm:grid-cols-2 lg:col-span-7 ${
                    categoryIndex % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  {category.items.map((service, itemIdx) => (
                    <StaggerItem key={service.id}>
                      <motion.article
                        whileHover={prefersReduced ? undefined : { y: -4 }}
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className={`group flex h-full flex-col justify-between border p-6 transition-colors duration-300 sm:p-7 ${
                          isMakeover
                            ? 'border-[#382A26]/12 bg-[#FAF6F0] hover:border-[#8A7062]'
                            : 'border-[#382A26]/12 bg-[#FAF6F0] hover:border-[#8A7062] hover:bg-[#E9DCCB]/25'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <span className="shrink-0 font-serif text-xs tracking-[0.22em] text-[#B99B88]">
                              0{itemIdx + 1}
                            </span>
                            <span className="text-right text-[10px] uppercase leading-snug tracking-[0.2em] text-[#755E51]">
                              {service.subtitle}
                            </span>
                          </div>

                          <h4 className="mt-4 font-serif text-2xl text-[#382A26] transition-colors group-hover:text-[#8A7062]">
                            {service.name}
                          </h4>

                          <p className="mt-3 text-xs leading-relaxed text-[#382A26]/78 sm:text-[13px]">
                            {service.description}
                          </p>

                          <ul className="mt-5 space-y-1.5 border-t border-[#382A26]/10 pt-4">
                            {service.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-center gap-2.5 text-[11px] text-[#8A7062]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-[#B99B88]"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-2">
                          <button
                            type="button"
                            onClick={() => onSelectService(service.name)}
                            className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#382A26] transition-colors group-hover:text-[#8A7062]"
                          >
                            <span>Enquire for Service</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </motion.article>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
