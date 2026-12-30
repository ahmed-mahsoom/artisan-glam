import {
  EditorialReveal,
  ParallaxFrame,
} from './motion/EditorialMotion';

export function BrandStatementSection() {
  return (
    <section
      aria-label="Brand statement"
      className="relative flex min-h-[68vh] items-center justify-center overflow-hidden bg-[#382A26] py-28 text-[#FAF6F0] sm:min-h-[76vh] sm:py-36"
    >
      {/* Parallax Editorial Image */}
      <ParallaxFrame
        distance={42}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-12"
      >
        <img
          src="/images/statement-atelier.jpg"
          alt="Bride draped in translucent warm ivory silk veil in golden-hour studio light"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-55"
        />
      </ParallaxFrame>

      {/* Deep Espresso Editorial Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#382A26]/70 via-[#382A26]/55 to-[#382A26]/75"
      />

      {/* Centered Statement */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
        <EditorialReveal>
          <div className="mx-auto mb-8 h-px w-16 bg-[#E9DCCB]/60" aria-hidden="true" />
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#E9DCCB]">
            The Artisan Glam Ethos
          </p>
          <h2 className="mt-6 font-serif text-3xl leading-[1.2] tracking-[-0.01em] text-[#FAF6F0] sm:text-5xl lg:text-[3.5rem]">
            “Every detail tells a story.{' '}
            <span className="block italic text-[#E9DCCB]">
              Every look becomes a memory.”
            </span>
          </h2>
          <div className="mx-auto mt-10 h-px w-16 bg-[#E9DCCB]/60" aria-hidden="true" />
        </EditorialReveal>
      </div>
    </section>
  );
}
