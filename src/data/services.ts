/**
 * Service offerings for ARTISAN GLAM.
 * All services are performed at clients' homes across Kerala, India.
 * Note: There are no fixed prices; clients receive personalised quotations via WhatsApp.
 */

export interface ServiceItem {
  id: string;
  name: string;
  category: 'henna' | 'makeover';
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface ServiceCategory {
  id: 'henna' | 'makeover';
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'henna',
    eyebrow: '01 · At-Home Botanical & Fine-Line Craft',
    title: 'Henna Artistry',
    description:
      'Hand-mixed organic henna brought directly to your home across Kerala—crafted for deep, rich mahogany stains and delicate line work tailored to your celebration.',
    image: '/images/service-henna.jpg',
    imageAlt: 'Intricate fine-art bridal henna adorning hands and wrists over champagne silk',
    items: [
      {
        id: 'bridal-henna',
        name: 'Bridal Henna',
        category: 'henna',
        subtitle: 'Full Editorial & Heirloom Composition',
        description:
          'Bespoke full-hand and forearm compositions woven in the comfort of your home with fine botanical filigree, symmetrical mandalas, and personal story motifs.',
        highlights: ['Home-visit comfort', 'Natural organic paste', 'Custom motif consultation'],
      },
      {
        id: 'arabic-henna',
        name: 'Arabic Henna',
        category: 'henna',
        subtitle: 'Graceful Negative-Space Florals',
        description:
          'Fluid diagonal floral trails and sculpted leaf work balanced with airy negative space for an effortless, refined silhouette.',
        highlights: ['Sweeping vine flow', 'Balanced negative space', 'Elegant wrist accents'],
      },
      {
        id: 'traditional-henna',
        name: 'Traditional Henna',
        category: 'henna',
        subtitle: 'Timeless Heritage Motifs',
        description:
          'Classic symmetrical patterns honoring cultural artistry with crisp latticework, paisley forms, and dense heirloom detailing.',
        highlights: ['Heritage geometry', 'Symmetrical placement', 'Rich classic finish'],
      },
      {
        id: 'engagement-henna',
        name: 'Engagement Henna',
        category: 'henna',
        subtitle: 'Refined Pre-Wedding Detailing',
        description:
          'Delicate, romantic henna designs tailored for engagement celebrations—balancing fine floral charm with graceful coverage.',
        highlights: ['Engagement-ready elegance', 'Custom coverage', 'Ring-accent detailing'],
      },
    ],
  },
  {
    id: 'makeover',
    eyebrow: '02 · At-Home Luminous Skin & Editorial Finish',
    title: 'Makeover Artistry',
    description:
      'Skin-first luxury beauty delivered right to your dressing room anywhere in Kerala—designed to photograph effortlessly, wear gracefully across hours, and celebrate your natural features.',
    image: '/images/service-makeover.jpg',
    imageAlt: 'Luxury bridal makeover inspiration featuring luminous skin and softly sculpted dusty-rose tones',
    items: [
      {
        id: 'bridal-makeup',
        name: 'Bridal Makeup',
        category: 'makeover',
        subtitle: 'Signature Couture Bridal Look',
        description:
          'A calm, bespoke bridal transformation at your home pairing weightless luminous complexion work with timeless eye artistry and veil-ready elegance.',
        highlights: ['Prepared in your space', 'Long-wear finish', 'Attire & veil harmony'],
      },
      {
        id: 'engagement-makeup',
        name: 'Engagement Makeup',
        category: 'makeover',
        subtitle: 'Soft Romantic Luminosity',
        description:
          'Fresh, romantic tonal harmony crafted for daytime radiance and close-up intimacy without heavy masking.',
        highlights: ['Soft-focus glow', 'Day-to-dusk balance', 'Tailored palette harmony'],
      },
      {
        id: 'reception-makeup',
        name: 'Reception Makeup',
        category: 'makeover',
        subtitle: 'Sculpted Evening Sophistication',
        description:
          'Dimensional evening elegance featuring softly smoked espresso definition, candlelit skin highlights, and poised satin lips.',
        highlights: ['Evening flash-tested', 'Sculpted soft glam', 'Elevated polish'],
      },
      {
        id: 'party-makeup',
        name: 'Party Makeup',
        category: 'makeover',
        subtitle: 'Refined Event & Occasion Styling',
        description:
          'Polished, modern beauty for family members, bridesmaids, and celebrations—comfortably arranged at your home prior to your event.',
        highlights: ['Customized intensity', 'Effortless wear', 'Cohesive event styling'],
      },
    ],
  },
];
