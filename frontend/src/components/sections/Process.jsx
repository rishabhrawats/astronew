import { PROCESS_STEPS } from "../../lib/data";
import Reveal from "../Reveal";

export default function Process() {
  return (
    <section
      id="process"
      data-testid="process-section"
      className="relative py-24 md:py-32 bg-cream-warm/50 border-y border-line"
    >
      <div className="px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
              How It Works
            </span>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2
                data-testid="process-headline"
                className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink"
              >
                Three steps from{" "}
                <span className="italic text-maroon">confusion</span> to{" "}
                <span className="italic text-maroon">correction.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-base md:text-lg text-ink-soft font-light max-w-xl">
                Diagnose the blockage, align the space and planetary pattern,
                then apply changes that support flow and stability.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* connecting line */}
          <span className="hidden md:block absolute top-[88px] left-[8%] right-[8%] h-px bg-gold/40" aria-hidden="true" />

          {PROCESS_STEPS.map((p, i) => (
            <Reveal key={p.n} delay={i * 140}>
              <div
                data-testid={`process-step-${p.n}`}
                className="relative bg-cream border border-line p-8 md:p-10 transition-all duration-500 hover:border-gold hover:bg-cream-warm group"
              >
                <div className="process-number group-hover:text-maroon transition-colors duration-500">
                  {p.n}
                </div>
                <h3 className="mt-2 font-serif font-medium text-2xl md:text-3xl text-ink">
                  {p.title}
                </h3>
                <p className="mt-4 text-base text-ink-soft font-light leading-relaxed">
                  {p.text}
                </p>
                <span className="mt-6 block w-10 h-px bg-gold transition-all duration-500 group-hover:w-20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
