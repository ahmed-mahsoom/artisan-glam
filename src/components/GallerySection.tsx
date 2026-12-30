import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_FILTERS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { loadGalleryItems, subscribeGalleryUpdates } from '../data/galleryStore';
import { EditorialReveal, LUXURY_EASE } from './motion/EditorialMotion';

interface GallerySectionProps {
  onRequestLook: (serviceName: string) => void;
}

export function GallerySection({ onRequestLook }: GallerySectionProps) {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() =>
    loadGalleryItems()
  );
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    return subscribeGalleryUpdates(() => {
      setGalleryItems(loadGalleryItems());
    });
  }, []);

  const filteredItems =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const showPrevious = () => {
    if (selectedIndex < 0 || filteredItems.length === 0) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  };

  const showNext = () => {
    if (selectedIndex < 0 || filteredItems.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#382A26]/10 bg-[#FAF6F0] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <EditorialReveal className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              Style Lookbook · Visual Inspiration
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-3xl leading-[1.12] text-[#382A26] sm:text-5xl"
            >
              Inspiration in{' '}
              <span className="italic text-[#8A7062]">Line &amp; Luminance</span>
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#8A7062] sm:text-sm">
              Curated editorial references illustrating our henna and bridal beauty
              aesthetic—every look is customized individually for your occasion.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="inline-flex max-w-full overflow-x-auto border border-[#382A26]/15 bg-[#E9DCCB]/30 p-1"
            >
              {GALLERY_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative shrink-0 cursor-pointer px-3.5 py-2.5 text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-[0.2em] ${
                      isActive ? 'text-[#FAF6F0]' : 'text-[#382A26]/75 hover:text-[#382A26]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-active-filter"
                        transition={{
                          duration: prefersReduced ? 0 : 0.35,
                          ease: LUXURY_EASE,
                        }}
                        className="absolute inset-0 bg-[#382A26]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </EditorialReveal>
        </div>

        {/* Masonry Editorial Grid (preserving original image proportions) */}
        <motion.div
          layout={!prefersReduced}
          className="mt-10 columns-2 gap-3 space-y-3 sm:mt-14 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.figure
                key={item.id}
                layout={!prefersReduced}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: prefersReduced ? 0 : 0.5, ease: LUXURY_EASE }}
                className="group break-inside-avoid overflow-hidden border border-[#382A26]/10 bg-[#E9DCCB]/25"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View ${item.title} in lightbox`}
                  className="relative block w-full cursor-pointer overflow-hidden text-left"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle hover editorial overlay */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#382A26]/75 via-[#382A26]/15 to-transparent p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF6F0]/40 bg-[#382A26]/40 text-[#FAF6F0] backdrop-blur-sm">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#E9DCCB]">
                        {item.categoryLabel}
                      </span>
                      <p className="mt-1 font-serif text-xl text-[#FAF6F0]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </button>

                <figcaption className="flex items-baseline justify-between gap-2 border-t border-[#382A26]/10 bg-[#FAF6F0] px-3 py-3 sm:gap-4 sm:px-5 sm:py-4">
                  <div className="min-w-0">
                    <p className="truncate font-serif text-sm text-[#382A26] sm:text-lg">{item.title}</p>
                    <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.14em] text-[#8A7062] sm:text-[11px] sm:tracking-[0.18em]">
                      {item.categoryLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="hidden shrink-0 cursor-pointer text-[10px] uppercase tracking-[0.2em] text-[#8A7062] underline-offset-4 transition-colors hover:text-[#382A26] hover:underline sm:inline-block"
                  >
                    Inspect
                  </button>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.title} gallery lightbox`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.3 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#382A26]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: prefersReduced ? 0 : 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto border border-[#E9DCCB]/20 bg-[#FAF6F0] text-[#382A26] shadow-2xl lg:grid lg:grid-cols-12 lg:overflow-hidden"
            >
              {/* Lightbox Image Area — original proportions preserved */}
              <div className="relative flex items-center justify-center bg-[#382A26] p-4 sm:p-6 lg:col-span-8">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="max-h-[60vh] w-auto max-w-full object-contain lg:max-h-[78vh]"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#FAF6F0]/30 bg-[#382A26]/65 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0] hover:text-[#382A26]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#FAF6F0]/30 bg-[#382A26]/65 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0] hover:text-[#382A26]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Editorial Caption Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center justify-between border-b border-[#382A26]/12 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#8A7062]">
                      0{selectedIndex + 1} / 0{filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(null)}
                      aria-label="Close lightbox"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#382A26]/15 text-[#382A26] transition-colors hover:bg-[#E9DCCB]/50"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-6 text-[11px] uppercase tracking-[0.26em] text-[#8A7062]">
                    {selectedItem.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl leading-tight text-[#382A26]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#382A26]/80">
                    {selectedItem.caption}
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-[#382A26]/12 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const targetService =
                        selectedItem.category === 'henna'
                          ? 'Bridal Henna'
                          : 'Bridal Makeup';
                      setSelectedItem(null);
                      onRequestLook(targetService);
                    }}
                    className="w-full cursor-pointer bg-[#382A26] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:bg-[#8A7062]"
                  >
                    Enquire About Similar Look
                  </button>
                  <p className="text-center text-[11px] text-[#8A7062]">
                    Use arrow keys to browse · Esc to close
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
