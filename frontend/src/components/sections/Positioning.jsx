import Reveal from "../Reveal";

export default function Positioning() {
  return (
    <section
      data-testid="positioning-section"
      className="relative py-24 md:py-32 bg-maroon text-cream overflow-hidden"
    >
      {/* Decorative gold sigil */}
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] border border-gold/30 rounded-full pointer-events-none" />
      <div className="absolute top-12 -right-12 w-[280px] h-[280px] border border-gold/20 rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] border border-gold/15 rounded-full pointer-events-none" />

      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-10 relative z-10">
        <div className="col-span-12 lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold-light">
            Core Positioning
          </span>
          <Reveal>
            <h2
              data-testid="positioning-headline"
              className="mt-6 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
            >
              Where <span className="italic text-gold">finance</span> meets{" "}
              <span className="italic text-gold">energy intelligence.</span>
            </h2>
          </Reveal>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 flex flex-col gap-6 justify-end">
          <Reveal delay={100}>
            <p className="text-lg md:text-xl leading-relaxed text-cream/85 font-light">
              Richa Pathak combines financial understanding with astrology and
              vastu sciences to identify root causes behind money blockages,
              business stagnation, decision fatigue and energy leaks in
              workspaces and homes.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="font-serif italic text-2xl md:text-3xl text-gold-light leading-snug">
              This is not belief-based consulting. This is{" "}
              <span className="text-cream">pattern-based correction</span> with
              practical application.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
