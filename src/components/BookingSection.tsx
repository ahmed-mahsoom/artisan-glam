import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Check,
  Clock,
  Copy,
  Home,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  hasConfiguredWhatsAppNumber,
  STUDIO_CONFIG,
} from '../config/studio';
import { SERVICE_CATEGORIES } from '../data/services';
import { EditorialReveal, LUXURY_EASE } from './motion/EditorialMotion';

interface BookingSectionProps {
  preselectedService: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  homeAddress: string;
  areaOrCity: string;
  additionalRequirements: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

const TIME_SLOTS = [
  '08:00 AM — Early Morning Bridal Prep',
  '10:00 AM — Morning Home Session',
  '01:00 PM — Afternoon Home Session',
  '04:00 PM — Late Afternoon / Golden Hour',
  '06:30 PM — Evening Home Session',
  'Flexible / Discuss via WhatsApp',
];

function formatWhatsAppEnquiry(form: BookingFormState): string {
  const lines = [
    `Hello ${STUDIO_CONFIG.brand.name},`,
    '',
    'I would like to request an at-home appointment with the following details:',
    `• Full Name: ${form.fullName.trim()}`,
    `• Phone Number: ${form.phone.trim()}`,
    form.email.trim() ? `• Email: ${form.email.trim()}` : null,
    `• Service Required: ${form.service}`,
    `• Preferred Date: ${form.preferredDate}`,
    `• Preferred Time: ${form.preferredTime}`,
    `• Area / City: ${form.areaOrCity.trim()}`,
    `• Complete Service Address: ${form.homeAddress.trim()}`,
    form.additionalRequirements.trim()
      ? `• Additional Requirements: ${form.additionalRequirements.trim()}`
      : null,
    '',
    'Please let me know your travel and date availability. Thank you.',
  ].filter(Boolean);

  return lines.join('\n');
}

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const prefersReduced = useReducedMotion();
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || 'Bridal Henna',
    preferredDate: '',
    preferredTime: '',
    homeAddress: '',
    areaOrCity: '',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsAppUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (state: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.fullName.trim() || state.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneDigits = state.phone.replace(/\D/g, '');
    if (!state.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (state.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(state.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave blank.';
      }
    }

    if (!state.service) {
      nextErrors.service = 'Please select the service required.';
    }

    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (state.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please choose today or an upcoming date.';
    }

    if (!state.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time window.';
    }

    if (!state.areaOrCity.trim() || state.areaOrCity.trim().length < 2) {
      nextErrors.areaOrCity = 'Please enter your area or city.';
    }

    if (!state.homeAddress.trim() || state.homeAddress.trim().length < 6) {
      nextErrors.homeAddress =
        'Please provide the complete service location or home address.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    const formattedMessage = formatWhatsAppEnquiry(form);
    const whatsAppUrl = buildWhatsAppUrl(formattedMessage);

    setErrors({});
    setSubmittedPayload({
      message: formattedMessage,
      whatsAppUrl,
    });

    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);
  const numberConfigured = hasConfiguredWhatsAppNumber();

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-t border-[#382A26]/10 bg-[#FAF6F0] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column: Mobile Booking Guidance & Prominent WhatsApp Option */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
                At-Home Reservations
              </p>
              <h2
                id="booking-heading"
                className="mt-4 font-serif text-3xl leading-[1.14] text-[#382A26] sm:text-5xl"
              >
                Book Your <span className="italic text-[#8A7062]">Home Visit</span>
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#382A26]/80 sm:text-base">
                Our artist travels to clients&apos; homes across every district in Kerala,
                India. {STUDIO_CONFIG.brand.pricingNotice}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="mt-10 border border-[#382A26]/18 bg-[#382A26] p-6 text-[#FAF6F0] sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#E9DCCB]">
                  Fastest Response · Direct Concierge
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#FAF6F0]">
                  WhatsApp Enquiries &amp; Bookings
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#E9DCCB]/85 sm:text-[13px]">
                  Every booking is customised to your requirements. Message us directly on
                  WhatsApp to enquire about availability anywhere in Kerala and receive a
                  personalised quotation.
                </p>

                <motion.a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#FAF6F0] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#382A26] transition-colors hover:bg-[#E9DCCB]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat &amp; Book on WhatsApp</span>
                </motion.a>

                {!numberConfigured && (
                  <p className="mt-3 text-[11px] leading-relaxed text-[#E9DCCB]/90">
                    WhatsApp number configurable in{' '}
                    <code className="bg-[#FAF6F0]/15 px-1 py-0.5 text-[10px] text-[#FAF6F0]">
                      src/config/studio.ts
                    </code>
                    . Submitting still opens WhatsApp with your full enquiry populated.
                  </p>
                )}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <p className="mt-6 border-l border-[#B99B88] pl-4 text-xs leading-relaxed text-[#8A7062]">
                Please note: submitting an enquiry does not automatically confirm an
                appointment. Date availability, travel details, and your personalised
                quotation will be confirmed through WhatsApp.
              </p>
            </EditorialReveal>
          </div>

          {/* Right Column: Functional At-Home Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.08}>
              <form
                noValidate
                onSubmit={handleSubmit}
                aria-label="At-home appointment enquiry form"
                className="border border-[#382A26]/14 bg-[#FAF6F0] p-6 shadow-[0_20px_60px_rgba(56,42,38,0.04)] sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Full Name <span className="text-[#8A7062]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      className="mt-2.5 w-full border border-[#382A26]/20 bg-transparent px-4 py-3 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Phone Number <span className="text-[#8A7062]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="Your phone / WhatsApp number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className="mt-2.5 w-full border border-[#382A26]/20 bg-transparent px-4 py-3 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Service Required <span className="text-[#8A7062]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className="mt-2.5 w-full border border-[#382A26]/20 bg-[#FAF6F0] px-4 py-3 text-sm text-[#382A26] focus:border-[#382A26] focus:outline-none"
                    >
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={category.title}>
                          {category.items.map((item) => (
                            <option key={item.id} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <optgroup label="Bespoke Packages">
                        <option value="Bridal Henna & Makeover Package">
                          Bridal Henna &amp; Makeover Package
                        </option>
                        <option value="General Home-Service Consultation">
                          General Home-Service Consultation
                        </option>
                      </optgroup>
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address (Optional) */}
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Email Address{' '}
                      <span className="text-[10px] normal-case tracking-normal text-[#8A7062]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="mt-2.5 w-full border border-[#382A26]/20 bg-transparent px-4 py-3 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Preferred Date <span className="text-[#8A7062]">*</span>
                    </label>
                    <div className="relative mt-2.5">
                      <Calendar
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7062]"
                      />
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        required
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                        className="w-full border border-[#382A26]/20 bg-transparent py-3 pl-10 pr-4 text-sm text-[#382A26] focus:border-[#382A26] focus:outline-none"
                      />
                    </div>
                    {errors.preferredDate && (
                      <p
                        id="error-date"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Preferred Time <span className="text-[#8A7062]">*</span>
                    </label>
                    <div className="relative mt-2.5">
                      <Clock
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7062]"
                      />
                      <select
                        id="booking-time"
                        name="preferredTime"
                        required
                        value={form.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? 'error-time' : undefined}
                        className="w-full border border-[#382A26]/20 bg-[#FAF6F0] py-3 pl-10 pr-4 text-sm text-[#382A26] focus:border-[#382A26] focus:outline-none"
                      >
                        <option value="">Select preferred time</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.preferredTime && (
                      <p
                        id="error-time"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    )}
                  </div>

                  {/* Area or City */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-city-area"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Town, Locality, or District (Kerala){' '}
                      <span className="text-[#8A7062]">*</span>
                    </label>
                    <div className="relative mt-2.5">
                      <MapPin
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7062]"
                      />
                      <input
                        id="booking-city-area"
                        name="areaOrCity"
                        type="text"
                        required
                        value={form.areaOrCity}
                        onChange={(e) => handleChange('areaOrCity', e.target.value)}
                        placeholder="Town, locality, and district anywhere in Kerala"
                        aria-invalid={Boolean(errors.areaOrCity)}
                        aria-describedby={
                          errors.areaOrCity ? 'error-city-area' : undefined
                        }
                        className="w-full border border-[#382A26]/20 bg-transparent py-3 pl-10 pr-4 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                      />
                    </div>
                    {errors.areaOrCity && (
                      <p
                        id="error-city-area"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.areaOrCity}</span>
                      </p>
                    )}
                  </div>

                  {/* Complete Service Location / Home Address */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-home-address"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                    >
                      Complete Service Location / Home Address{' '}
                      <span className="text-[#8A7062]">*</span>
                    </label>
                    <div className="relative mt-2.5">
                      <Home
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#8A7062]"
                      />
                      <textarea
                        id="booking-home-address"
                        name="homeAddress"
                        rows={2}
                        required
                        value={form.homeAddress}
                        onChange={(e) => handleChange('homeAddress', e.target.value)}
                        placeholder="House or apartment number, building/residence name, street, and helpful landmark"
                        aria-invalid={Boolean(errors.homeAddress)}
                        aria-describedby={
                          errors.homeAddress ? 'error-home-address' : undefined
                        }
                        className="w-full resize-y border border-[#382A26]/20 bg-transparent py-3 pl-10 pr-4 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                      />
                    </div>
                    {errors.homeAddress && (
                      <p
                        id="error-home-address"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8A4A3D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.homeAddress}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Requirements */}
                <div className="mt-6">
                  <label
                    htmlFor="booking-requirements"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#382A26]"
                  >
                    Additional Requirements{' '}
                    <span className="text-[10px] normal-case tracking-normal text-[#8A7062]">
                      (Optional — number of guests, attire palette, henna coverage, or skin preferences)
                    </span>
                  </label>
                  <textarea
                    id="booking-requirements"
                    name="additionalRequirements"
                    rows={3}
                    value={form.additionalRequirements}
                    onChange={(e) =>
                      handleChange('additionalRequirements', e.target.value)
                    }
                    placeholder="Share ceremony details, family members joining, or specific preferences..."
                    className="mt-2.5 w-full resize-y border border-[#382A26]/20 bg-transparent px-4 py-3 text-sm text-[#382A26] placeholder:text-[#8A7062]/60 focus:border-[#382A26] focus:outline-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <motion.button
                    type="submit"
                    whileHover={prefersReduced ? undefined : { y: -2 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="inline-flex cursor-pointer items-center justify-center gap-3 bg-[#382A26] px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6F0] transition-colors duration-300 hover:bg-[#8A7062]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Request Home Visit via WhatsApp</span>
                  </motion.button>

                  <span className="text-[11px] text-[#8A7062]">
                    * Required enquiry fields
                  </span>
                </div>

                {/* Submission Feedback Banner */}
                {submittedPayload && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: LUXURY_EASE }}
                    className="mt-8 border border-[#8A7062]/40 bg-[#E9DCCB]/40 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#382A26]"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-serif text-xl text-[#382A26]">
                          Home Appointment Enquiry Prepared
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#382A26]/82">
                          Your address, service selection, and timing have been formatted
                          and opened in WhatsApp.{' '}
                          <strong>
                            Submitting this enquiry does not automatically confirm an
                            appointment
                          </strong>{' '}
                          — availability and your personalised quotation will be confirmed
                          through WhatsApp.
                        </p>

                        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-[#382A26]/10 bg-[#FAF6F0] p-4 font-sans text-xs leading-relaxed text-[#382A26]/85">
                          {submittedPayload.message}
                        </pre>

                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={submittedPayload.whatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#382A26] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex cursor-pointer items-center gap-2 border border-[#382A26]/25 bg-[#FAF6F0] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#382A26] transition-colors hover:border-[#382A26]"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copied ? 'Copied Details' : 'Copy Enquiry Text'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </form>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
