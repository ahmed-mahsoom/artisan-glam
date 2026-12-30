import { TESTIMONIALS } from '../data/testimonials';
import { EditorialReveal, StaggerGroup, StaggerItem } from './motion/EditorialMotion';

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-[#382A26]/10 bg-[#E9DCCB]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#382A26]/12 pb-10 md:flex-row md:items-end">
          <EditorialReveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8A7062]">
              Client Reflections
            </p>
            <h2
              id="testimonials-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] text-[#382A26] sm:text-5xl"
            >
              Notes from <span className="italic text-[#8A7062]">Our Brides &amp; Clients</span>
            </h2>
          </EditorialReveal>
        </div>

        {TESTIMONIALS.length > 0 ? (
          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <StaggerItem key={item.id}>
                <article className="flex h-full flex-col justify-between border border-[#382A26]/12 bg-[#FAF6F0] p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#382A26]/10 pb-4">
                      <span className="font-serif text-sm tracking-[0.2em] text-[#B99B88]">
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#755E51]">
                        {item.clientLabel}
                      </span>
                    </div>

                    <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#382A26]/90 sm:text-[1.35rem]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#382A26]/10 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#755E51]">
                      {item.occasion}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <EditorialReveal delay={0.1}>
            <div className="mt-12 border border-[#382A26]/12 bg-[#FAF6F0] px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8A7062]">
                Verified Reviews Coming Soon
              </p>
              <p className="mx-auto mt-4 max-w-2xl font-serif text-2xl italic leading-relaxed text-[#382A26]/90 sm:text-3xl">
                “Genuine client reflections and words from our bridal celebrations across
                Kerala will be shared here in due course.”
              </p>
              <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-[#8A7062] sm:text-sm">
                We feature only authentic client feedback—reviews will appear in this
                space as upcoming home appointments are completed and shared.
              </p>
            </div>
          </EditorialReveal>
        )}
      </div>
    </section>
  );
}
