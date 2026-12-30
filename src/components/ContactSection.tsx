import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Home, Instagram, Mail, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatConfiguredWhatsAppDisplay,
  hasConfiguredWhatsAppNumber,
  STUDIO_CONFIG,
} from '../config/studio';
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from './motion/EditorialMotion';

interface ContactSectionProps {
  onBookClick: () => void;
}

export function ContactSection({ onBookClick }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const whatsAppUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);
  const hasPhone = hasConfiguredWhatsAppNumber();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#382A26]/10 bg-[#FAF6F0] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#382A26]/12 pb-12 md:flex-row md:items-end">
          <EditorialReveal className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              Connect With Us
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] text-[#382A26] sm:text-5xl"
            >
              Inquire &amp; <span className="italic text-[#8A7062]">Reserve</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <motion.button
              type="button"
              onClick={onBookClick}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="inline-flex cursor-pointer items-center gap-3 border border-[#382A26] bg-[#382A26] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062] hover:border-[#8A7062]"
            >
              <span>Book Home Appointment</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </EditorialReveal>
        </div>

        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* WhatsApp (Prominent) */}
          <StaggerItem>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between border border-[#382A26]/20 bg-[#382A26] p-7 text-[#FAF6F0] transition-colors duration-300 hover:bg-[#8A7062] hover:border-[#8A7062]"
            >
              <div>
                <MessageCircle
                  className="h-5 w-5 text-[#E9DCCB]"
                  aria-hidden="true"
                />
                <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-[#E9DCCB]">
                  WhatsApp Concierge
                </p>
                <p className="mt-2 font-serif text-2xl text-[#FAF6F0]">
                  {hasPhone
                    ? formatConfiguredWhatsAppDisplay()
                    : 'WhatsApp Enquiry'}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#E9DCCB]/85">
                  {hasPhone
                    ? 'Direct messaging for home-visit dates, area checks, and consultations.'
                    : STUDIO_CONFIG.whatsapp.displayLabel}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF6F0]">
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </StaggerItem>

          {/* Instagram */}
          <StaggerItem>
            <a
              href={STUDIO_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#FAF6F0] p-7 transition-colors duration-300 hover:border-[#8A7062] hover:bg-[#E9DCCB]/25"
            >
              <div>
                <Instagram
                  className="h-5 w-5 text-[#8A7062] transition-colors group-hover:text-[#382A26]"
                  aria-hidden="true"
                />
                <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-[#8A7062]">
                  Instagram Journal
                </p>
                <p className="mt-2 font-serif text-2xl text-[#382A26]">
                  {STUDIO_CONFIG.contact.instagramHandle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#382A26]/75">
                  Follow @artisan._glam for updates, announcements, and bridal
                  inspiration.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#382A26]">
                <span>Open Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </StaggerItem>

          {/* Email */}
          <StaggerItem>
            <a
              href={`mailto:${STUDIO_CONFIG.contact.email}`}
              className="group flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#FAF6F0] p-7 transition-colors duration-300 hover:border-[#8A7062] hover:bg-[#E9DCCB]/25"
            >
              <div>
                <Mail
                  className="h-5 w-5 text-[#8A7062] transition-colors group-hover:text-[#382A26]"
                  aria-hidden="true"
                />
                <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-[#8A7062]">
                  Direct Email
                </p>
                <p className="mt-2 break-all font-serif text-xl text-[#382A26]">
                  {STUDIO_CONFIG.contact.email}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#382A26]/75">
                  For Kerala bridal enquiries, quotations, and event coordination.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#382A26]">
                <span>Send Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </StaggerItem>

          {/* Mobile Service Model (No physical salon address) */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#E9DCCB]/25 p-7">
              <div>
                <Home className="h-5 w-5 text-[#8A7062]" aria-hidden="true" />
                <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-[#8A7062]">
                  Service Format
                </p>
                <p className="mt-2 font-serif text-2xl text-[#382A26]">
                  {STUDIO_CONFIG.contact.serviceModelTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#382A26]/75">
                  {STUDIO_CONFIG.contact.serviceModelDescription}
                </p>
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#8A7062]">
                {STUDIO_CONFIG.contact.hoursPlaceholder}
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
