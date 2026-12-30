/**
 * Client Testimonials Configuration.
 *
 * Verified customer reviews will be added here as client bookings are completed.
 * Fictional or sample quotes have been intentionally removed.
 */

export interface TestimonialItem {
  id: string;
  occasion: string;
  quote: string;
  clientLabel: string;
}

export const TESTIMONIALS: TestimonialItem[] = [];
