/**
 * Central Brand & Service Configuration for ARTISAN GLAM.
 *
 * ARTISAN GLAM operates exclusively as a mobile, at-home henna and makeover
 * service — the artist travels directly to clients' homes and venues across
 * every district in Kerala, India. There is no physical salon location.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceAreaItem {
  id: string;
  name: string;
  detail: string;
}

export const STUDIO_CONFIG = {
  brand: {
    name: 'ARTISAN GLAM',
    tagline: 'At-Home Henna & Bridal Artistry · Kerala',
    headline: 'Luxury Beauty, Brought to Your Doorstep.',
    statement:
      "An exclusive mobile bridal beauty service travelling to clients' homes across every district in Kerala, India for bespoke henna artistry and occasion makeovers.",
    pricingNotice:
      'Every booking is customised to your requirements. Contact us on WhatsApp for a personalised quotation.',
    copyrightYear: new Date().getFullYear(),
  },

  /**
   * WhatsApp Booking Configuration
   * Enter the verified WhatsApp Business number in international format
   * (e.g. '+91 98XXXXXXXX' or '9198XXXXXXXX').
   * Leave as '' until you enter your business number; the booking flow
   * will still open WhatsApp with the full formatted enquiry message populated.
   */
  whatsapp: {
    phoneNumber: '+91 9895134737',
    displayLabel: 'WhatsApp Concierge (Number configurable in src/config/studio.ts)',
    defaultGreeting:
      'Hello ARTISAN GLAM, I would like to enquire about an at-home beauty appointment and personalised quotation.',
    quoteGreeting:
      'Hello ARTISAN GLAM, I would like to request a personalised quotation for an at-home henna or makeover booking.',
  },

  /**
   * Confirmed Service Coverage Across Kerala, India
   */
  serviceAreas: {
    eyebrow: 'Service Coverage · Kerala, India',
    heading: 'Serving Every District Across Kerala',
    note:
      "ARTISAN GLAM is a 100% mobile service. The artist travels directly to clients' homes, family residences, and bridal suites across every place and district in Kerala, India.",
    areas: [
      {
        id: 'kerala-all-districts',
        name: 'All 14 Districts of Kerala',
        detail:
          'At-home henna and makeover bookings available across every city, town, and locality throughout Kerala.',
      },
      {
        id: 'home-residences',
        name: 'Private Homes & Family Residences',
        detail:
          'Prepared calmly in your own living space or dressing room with zero salon travel required.',
      },
      {
        id: 'bridal-suites',
        name: 'Bridal Suites & Wedding Venues',
        detail:
          'On-location bridal and family preparations at hotels, resorts, auditoriums, and destination venues across Kerala.',
      },
      {
        id: 'advance-scheduling',
        name: 'Coordinated Travel Scheduling',
        detail:
          'Travel timings and availability are confirmed personally via WhatsApp based on your event date and location.',
      },
    ] satisfies ServiceAreaItem[],
  },

  /**
   * Confirmed Business Contact Details
   */
  contact: {
    email: 'artisanglamofmahadiya@gmail.com',
    instagramHandle: '@artisan._glam',
    instagramUrl: 'https://www.instagram.com/artisan._glam/',
    serviceModelTitle: 'All Across Kerala, At Home',
    serviceModelDescription:
      "Mobile henna artistry and makeover services brought directly to clients' homes throughout Kerala, India.",
    hoursPlaceholder: 'By Prior Appointment · Availability Confirmed via WhatsApp',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'At Home', href: '#at-home' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
} as const;

/**
 * Normalizes an international WhatsApp number for `wa.me/<digits>` links
 * by stripping spaces, '+', dashes, and any leading international '00' prefix.
 */
export function getConfiguredWhatsAppDigits(): string {
  return STUDIO_CONFIG.whatsapp.phoneNumber
    .replace(/\D/g, '')
    .replace(/^00+/, '');
}

/**
 * Formats the configured international WhatsApp number for display without duplicate '+'.
 */
export function formatConfiguredWhatsAppDisplay(): string {
  const raw = STUDIO_CONFIG.whatsapp.phoneNumber.trim();
  const digits = getConfiguredWhatsAppDigits();
  if (digits.length < 7) return '';
  return raw.startsWith('+') ? raw : `+${digits}`;
}

/**
 * Checks whether a real WhatsApp phone number has been configured.
 */
export function hasConfiguredWhatsAppNumber(): boolean {
  return getConfiguredWhatsAppDigits().length >= 7;
}

/**
 * Builds a WhatsApp deep link populated with the enquiry message.
 * Uses `https://wa.me/<digits>?text=...` when a business number is configured,
 * or `https://wa.me/?text=...` so users can choose the recipient directly
 * without inventing a phone number.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = getConfiguredWhatsAppDigits();
  const encoded = encodeURIComponent(message);
  return digits.length >= 7
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}
