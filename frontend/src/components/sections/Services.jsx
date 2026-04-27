import Reveal from "../Reveal";
import { SERVICES } from "../../lib/data";

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 md:py-32 lg:py-40"
    >
      <div className="px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
              High-Value Services
            </span>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2
                data-testid="services-headline"
                className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-ink"
              >
                Clear consulting for money, workspaces and{" "}
                <span className="italic text-maroon">financial patterns.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-base md:text-lg text-ink-soft font-light max-w-xl">
                Each consultation is designed to diagnose the blockage, correct
                the alignment, and activate practical changes.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Service cards */}
        <div className="space-y-20 md:space-y-32">
          {SERVICES.map((s, idx) => {
            const isReverse = idx % 2 === 1;
            return (
              <Reveal key={s.id} delay={50}>
                <article
                  data-testid={`service-card-${s.id}`}
                  className={`service-card grid grid-cols-12 gap-8 md:gap-12 items-center ${
                    isReverse ? "" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`col-span-12 md:col-span-6 ${
                      isReverse ? "md:order-2" : ""
                    }`}
                  >
                    <div className="img-wrap relative">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className="w-full h-[360px] md:h-[460px] object-cover"
                      />
                      <span className="absolute top-4 left-4 bg-cream/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-maroon font-medium">
                        {s.label}
                      </span>
                    </div>
                  </div>
                  {/* Content */}
                  <div
                    className={`col-span-12 md:col-span-6 ${
                      isReverse ? "md:order-1 md:pr-6" : "md:pl-6"
                    }`}
                  >
                    <h3
                      data-testid={`service-title-${s.id}`}
                      className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight text-ink leading-tight"
                    >
                      {s.title}
                    </h3>
                    <p className="mt-5 text-base md:text-lg text-ink-soft font-light leading-relaxed">
                      {s.description}
                    </p>
                    <ul className="mt-7 space-y-3">
                      {s.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-4 text-base md:text-[17px] text-ink"
                        >
                          <span className="mt-[10px] shrink-0 w-5 h-px bg-gold" />
                          <span className="font-light">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 border-l-2 border-gold pl-5 py-2">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep mb-1.5">
                        Outcome
                      </p>
                      <p className="font-serif italic text-xl md:text-2xl text-ink leading-snug">
                        {s.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
