import { TESTIMONIALS } from "../../lib/data";
import Reveal from "../Reveal";

export default function Testimonials() {
  return (
    <section
      id="proof"
      data-testid="testimonials-section"
      className="relative py-24 md:py-32 lg:py-40"
    >
      <div className="px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-20">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
              Social Proof
            </span>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2
                data-testid="testimonials-headline"
                className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink"
              >
                Real changes.{" "}
                <span className="italic text-maroon">Not just advice.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure
                data-testid={`testimonial-${i}`}
                className="bg-cream p-8 md:p-10 h-full flex flex-col justify-between min-h-[320px] transition-colors duration-500 hover:bg-cream-warm"
              >
                <div>
                  <span className="font-serif italic text-6xl text-gold leading-none block">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 font-serif text-2xl md:text-[26px] leading-snug text-ink">
                    {t.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="block w-8 h-px bg-maroon" />
                  <span className="text-[11px] uppercase tracking-[0.24em] text-maroon">
                    {t.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
