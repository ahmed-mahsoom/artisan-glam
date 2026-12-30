export type GalleryCategory = 'all' | 'henna' | 'makeovers';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  src: string;
  alt: string;
  aspectClass: string;
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'henna', label: 'Henna' },
  { id: 'makeovers', label: 'Makeovers' },
];

/**
 * Curated Style Lookbook & Visual Inspiration.
 * Images represent editorial mood and style references rather than past client photography.
 * Original proportions are preserved via `w-full h-auto`.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bridal-heirloom-henna',
    title: 'Heirloom Bridal Filigree',
    category: 'henna',
    categoryLabel: 'Bridal Henna',
    caption:
      'Symmetrical lotus mandalas and whisper-thin latticework inspired by classic bridal henna aesthetics.',
    src: '/images/gallery-bridal-henna.jpg',
    alt: 'Editorial inspiration showing full-hand bridal henna mandala and delicate filigree pattern over warm ivory silk',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'signature-bridal-look',
    title: 'Ivory Veil Bridal Aesthetic',
    category: 'makeovers',
    categoryLabel: 'Bridal Makeup',
    caption:
      'Editorial style reference pairing luminous skin-first complexion work with champagne shimmer and soft dusty-rose tones.',
    src: '/images/gallery-bridal-look.jpg',
    alt: 'Editorial bridal beauty inspiration with luminous complexion, champagne shimmer, and ivory tulle veil',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'arabic-vine-study',
    title: 'Flowing Arabic Botanical Trail',
    category: 'henna',
    categoryLabel: 'Arabic Henna',
    caption:
      'Sculpted floral silhouettes swept diagonally across the hand with intentional negative space.',
    src: '/images/gallery-arabic-henna.jpg',
    alt: 'Editorial inspiration of Arabic floral vine henna trailing across the hand beside champagne linen',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'evening-reception-glam',
    title: 'Candlelit Reception Mood',
    category: 'makeovers',
    categoryLabel: 'Reception Makeup',
    caption:
      'Style inspiration featuring softly smoked espresso eyes and warm satin radiance tailored for evening celebrations.',
    src: '/images/gallery-reception-glam.jpg',
    alt: 'Editorial evening reception beauty inspiration with soft espresso smoky eyes and warm satin skin',
    aspectClass: 'aspect-square',
  },
  {
    id: 'engagement-botanical-study',
    title: 'Delicate Engagement Study',
    category: 'henna',
    categoryLabel: 'Engagement Henna',
    caption:
      'Refined finger adornments and fine botanical sprigs suited to intimate engagement celebrations.',
    src: '/images/gallery-custom-henna.jpg',
    alt: 'Editorial inspiration of delicate botanical henna on hand resting on travertine stone',
    aspectClass: 'aspect-square',
  },
  {
    id: 'engagement-daylight-look',
    title: 'Soft Daylight Engagement',
    category: 'makeovers',
    categoryLabel: 'Engagement Makeup',
    caption:
      'Editorial mood reference with airy mocha-rose tones and natural skin texture balanced for daytime portraits.',
    src: '/images/gallery-engagement-look.jpg',
    alt: 'Editorial daytime engagement beauty inspiration with dusty rose tones and soft waves',
    aspectClass: 'aspect-[4/3]',
  },
];
