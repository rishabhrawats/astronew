import { SYMPTOMS } from "../../lib/data";
import Reveal from "../Reveal";

export default function Problem() {
  return (
    <section
      id="problem"
      data-testid="problem-section"
      className="relative py-24 md:py-32 lg:py-40"
    >
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-8">
        {/* Left rail */}
        <div className="col-span-12 lg:col-span-4">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
              The Real Problem
            </span>
            <h2
              data-testid="problem-headline"
              className="mt-6 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-ink"
            >
              You&apos;re not struggling because you&apos;re not&nbsp;
              <span className="italic text-maroon">working hard enough.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 text-base md:text-lg text-ink-soft font-light leading-relaxed max-w-md">
              Most people facing financial stagnation are not lacking effort.
              They are operating in misaligned environments and ignored
              energetic patterns.
            </p>
          </Reveal>
        </div>

        {/* Right symptoms list */}
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 mt-8 lg:mt-2">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-ink-soft mb-8">
              If you are experiencing:
            </p>
          </Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {SYMPTOMS.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 80}>
                <div
                  data-testid={`symptom-${i}`}
                  className="group flex items-start gap-6 py-6 cursor-default"
                >
                  <span className="font-serif italic text-gold-deep text-xl w-12 shrink-0">
                    0{i + 1}
                  </span>
                  <p className="font-serif text-2xl md:text-3xl leading-snug text-ink transition-colors group-hover:text-maroon">
                    {s}
                  </p>
                  <span className="ml-auto self-center w-8 h-px bg-line transition-all duration-500 group-hover:w-16 group-hover:bg-maroon" />
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <p className="mt-10 font-serif italic text-2xl md:text-3xl text-ink leading-snug max-w-2xl">
              Then the issue is not just strategy.&nbsp;
              <span className="text-maroon">It is alignment.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
