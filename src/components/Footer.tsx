import { Instagram, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';

export function Footer() {
  const whatsAppUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);

  return (
    <footer className="border-t border-[#E9DCCB]/20 bg-[#382A26] py-12 text-[#FAF6F0] sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-12 border-b border-[#FAF6F0]/12 pb-14 lg:grid-cols-12">
          {/* Brand Wordmark & Statement */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.24em] text-[#FAF6F0]">
                {STUDIO_CONFIG.brand.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#E9DCCB]/80 sm:text-sm">
              {STUDIO_CONFIG.brand.statement}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99B88]">
              Quick Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid grid-cols-2 gap-y-3.5 text-xs uppercase tracking-[0.18em] sm:gap-y-3"
            >
              {STUDIO_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[#FAF6F0]/80 transition-colors hover:text-[#E9DCCB]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#booking"
                className="text-[#E9DCCB] transition-colors hover:text-[#FAF6F0]"
              >
                Book Appointment
              </a>
            </nav>
          </div>

          {/* Social & Direct Links */}
          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99B88]">
              Connect
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={STUDIO_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs tracking-[0.12em] text-[#FAF6F0]/85 transition-colors hover:text-[#E9DCCB]"
              >
                <Instagram className="h-4 w-4 text-[#B99B88]" aria-hidden="true" />
                <span>Instagram · {STUDIO_CONFIG.contact.instagramHandle}</span>
              </a>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs tracking-[0.12em] text-[#FAF6F0]/85 transition-colors hover:text-[#E9DCCB]"
              >
                <MessageCircle className="h-4 w-4 text-[#B99B88]" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-[11px] tracking-[0.14em] text-[#E9DCCB]/65 sm:flex-row sm:items-center sm:gap-4 sm:text-left">
          <p>
            &copy; {STUDIO_CONFIG.brand.copyrightYear} {STUDIO_CONFIG.brand.name}. All
            rights reserved.
          </p>
          <p>At-Home Henna &amp; Bridal Makeover Services · Kerala, India</p>
        </div>
      </div>
    </footer>
  );
}
