import { INSIGHTS, INSTAGRAM_URL } from "../../lib/data";
import Reveal from "../Reveal";

export default function Insights() {
  return (
    <section
      data-testid="insights-section"
      className="relative py-24 md:py-32 bg-ink text-cream overflow-hidden"
    >
      {/* Subtle constellation grid */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#C6A87C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Content Authority
          </span>
          <Reveal>
            <h2
              data-testid="insights-headline"
              className="mt-6 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
            >
              Insights that solve{" "}
              <span className="italic text-gold">real problems.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-base md:text-lg text-cream/70 font-light max-w-md">
              Follow Richa Pathak for daily, practical insights into money,
              workspace direction and the patterns repeating quietly behind
              your finances.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <a
              data-testid="instagram-cta"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 group"
            >
              <span className="text-[12px] uppercase tracking-[0.22em] text-gold link-underline">
                Follow @richapathakastrology
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ul className="divide-y divide-cream/15 border-y border-cream/15">
            {INSIGHTS.map((line, i) => (
              <Reveal as="li" key={i} delay={i * 80}>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`insight-${i}`}
                  className="group flex items-start gap-6 py-6 cursor-pointer"
                >
                  <span className="font-serif italic text-gold/80 text-xl w-12 shrink-0">
                    /0{i + 1}
                  </span>
                  <p className="font-serif text-2xl md:text-3xl leading-snug text-cream transition-colors group-hover:text-gold">
                    {line}
                  </p>
                  <span className="ml-auto self-center w-6 h-px bg-cream/30 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
