import {
  EditorialReveal,
  ImageMaskReveal,
  ParallaxFrame,
  StaggerGroup,
  StaggerItem,
} from './motion/EditorialMotion';

const ARTISTRY_PILLARS = [
  {
    index: '01',
    title: 'Individuality First',
    detail: 'Every line and tone is tailored to your features, attire, and personal rhythm.',
  },
  {
    index: '02',
    title: 'Deliberate Precision',
    detail: 'Unhurried hand-mixed henna and luminous skin-first layering designed to last.',
  },
  {
    index: '03',
    title: 'Calm At Home',
    detail: 'One-on-one preparation in your own space, allowing you to celebrate at ease.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#FAF6F0] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Image Composition */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Subtle champagne editorial offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 top-5 left-5 hidden border border-[#B99B88]/45 sm:block"
              />
              <ImageMaskReveal className="relative bg-[#E9DCCB]/40">
                <ParallaxFrame distance={22}>
                  <img
                    src="/images/about-atelier.jpg"
                    alt="Intricate bridal henna motifs resting on draped warm ivory silk and champagne linen"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </ParallaxFrame>
              </ImageMaskReveal>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="relative lg:col-span-6 lg:pl-4">
            {/* Small Decorative Typography Element */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none font-serif text-[7rem] italic leading-none text-[#E9DCCB]/75 sm:text-[9rem]"
            >
              &amp;
            </div>

            <EditorialReveal className="-mt-12 sm:-mt-16">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
                Our Artistic Approach
              </p>
              <h2
                id="about-heading"
                className="mt-4 font-serif text-3xl leading-[1.15] text-[#382A26] sm:text-5xl"
              >
                Bespoke Craftsmanship,{' '}
                <span className="italic text-[#8A7062]">Delivered Personally</span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#382A26]/82 sm:text-base">
                <p>
                  ARTISAN GLAM was created to replace crowded, hurried salon visits with
                  deeply personal beauty artistry in the stillness of your own home. Our
                  artist travels to clients&apos; residences and bridal suites across every
                  district in Kerala—shaping every look with patience, proportion, and
                  meticulous attention to detail.
                </p>
                <p>
                  Whether drawing whisper-thin botanical filigree across a bride’s hands or
                  building a weightless, camera-ready complexion, the process begins by
                  listening. We honor your individuality, the palette of your attire, and
                  the pace of your celebration so the finished look feels effortlessly
                  memorable.
                </p>
              </div>
            </EditorialReveal>

            {/* Small Decorative Pull-Quote Typography */}
            <EditorialReveal delay={0.18}>
              <blockquote className="my-8 border-l border-[#B99B88] pl-5 font-serif text-xl italic leading-snug text-[#382A26]/90 sm:text-2xl">
                “True luxury lives in restraint—in the line placed with intention and the
                calm of preparing in a space that feels like home.”
              </blockquote>
            </EditorialReveal>

            <StaggerGroup className="mt-10 grid gap-6 border-t border-[#382A26]/12 pt-8 sm:grid-cols-3">
              {ARTISTRY_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.index}>
                  <span className="block font-serif text-sm tracking-[0.18em] text-[#B99B88]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg text-[#382A26]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8A7062]">
                    {pillar.detail}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
