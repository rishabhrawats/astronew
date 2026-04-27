import { useEffect, useState } from "react";
import { IMAGES, PHONE_TEL } from "../../lib/data";

const HERO_WORDS = [
  "Your",
  "Space",
  "Is",
  "Not",
  "Neutral.",
];

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallax = Math.min(scrollY * 0.18, 120);

  return (
    <section
      data-testid="hero-section"
      id="hero"
      className="relative pt-36 md:pt-44 lg:pt-52 pb-20 md:pb-28 overflow-hidden"
    >
      {/* Eyebrow rule (top-left) */}
      <div className="px-6 md:px-12 lg:px-24 mb-10 md:mb-14 flex items-center gap-4">
        <span className="block w-10 h-px bg-gold" />
        <span className="text-[11px] uppercase tracking-[0.32em] text-gold-deep font-medium">
          Vastu + Wealth Astrology
        </span>
      </div>

      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-6 md:gap-10 items-end">
        {/* Headline */}
        <div className="col-span-12 lg:col-span-8 relative z-10">
          <h1
            data-testid="hero-headline"
            className="font-serif font-light text-[44px] sm:text-[64px] md:text-[88px] lg:text-[104px] xl:text-[124px] leading-[0.96] tracking-[-0.03em] text-ink"
          >
            {HERO_WORDS.map((w, i) => (
              <span
                key={i}
                className="word-reveal inline-block mr-[0.18em]"
                style={{ animationDelay: `${0.08 * i}s` }}
              >
                {w}
              </span>
            ))}
            <br />
            <span
              className="word-reveal inline-block italic font-serif text-maroon"
              style={{ animationDelay: "0.55s" }}
            >
              It&apos;s either&nbsp;
            </span>
            <span
              className="word-reveal inline-block italic"
              style={{ animationDelay: "0.7s" }}
            >
              <span className="gold-shimmer font-serif">blocking</span>
            </span>
            <br />
            <span
              className="word-reveal inline-block font-serif"
              style={{ animationDelay: "0.85s" }}
            >
              your money &mdash; or&nbsp;
            </span>
            <span
              className="word-reveal inline-block italic font-serif text-maroon"
              style={{ animationDelay: "1.0s" }}
            >
              multiplying
            </span>
            <span
              className="word-reveal inline-block font-serif"
              style={{ animationDelay: "1.05s" }}
            >
              &nbsp;it.
            </span>
          </h1>

          <p
            data-testid="hero-subhead"
            className="mt-10 max-w-2xl text-base md:text-lg text-ink-soft leading-relaxed font-light"
            style={{ animation: "fade-in-up 1s 1.1s both" }}
          >
            Corporate Vastu, home office alignment and wealth-focused astrology
            to eliminate financial blockages, improve decision clarity and unlock
            consistent income flow.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4"
            style={{ animation: "fade-in-up 1s 1.25s both" }}
          >
            <a
              data-testid="hero-cta-primary"
              href="#contact"
              className="btn-primary"
            >
              Book a Wealth Alignment
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a
              data-testid="hero-cta-secondary"
              href="#problem"
              className="btn-outline"
            >
              Check What&apos;s Blocking You
            </a>
          </div>

          {/* Credibility chips */}
          <div
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] uppercase tracking-[0.22em] text-ink-soft"
            style={{ animation: "fade-in-up 1s 1.4s both" }}
          >
            <span className="flex items-center gap-2">
              <span className="block w-1.5 h-1.5 bg-gold rotate-45" />
              MBA in Finance
            </span>
            <span className="flex items-center gap-2">
              <span className="block w-1.5 h-1.5 bg-gold rotate-45" />
              Ex-ICICI Bank
            </span>
            <span className="flex items-center gap-2">
              <span className="block w-1.5 h-1.5 bg-gold rotate-45" />
              48,000+ Community
            </span>
          </div>
        </div>

        {/* Floating editorial image */}
        <div className="col-span-12 lg:col-span-4 relative h-[420px] sm:h-[520px] lg:h-[640px]">
          <div
            className="absolute inset-0"
            style={{ transform: `translateY(${-parallax}px)` }}
          >
            <div className="floating relative w-full h-full">
              <img
                src={IMAGES.hero}
                alt="Vastu + Wealth visual"
                data-testid="hero-image"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
              {/* Overlay editorial frame */}
              <span className="absolute -top-3 -left-3 right-6 bottom-6 border border-gold/40 pointer-events-none" />
              <span className="absolute top-6 right-3 left-6 -bottom-3 border border-maroon/30 pointer-events-none" />
            </div>

            {/* Floating data card */}
            <div className="absolute -bottom-4 -left-4 sm:-left-8 bg-cream border border-line p-5 max-w-[230px] hidden sm:block">
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold-deep mb-2">
                Focus Area
              </div>
              <p className="font-serif text-lg leading-snug text-ink">
                Money blockages · Workspace flow · Decision clarity
              </p>
            </div>

            {/* Floating phone card */}
            <a
              href={`tel:${PHONE_TEL}`}
              data-testid="hero-phone-card"
              className="absolute -top-2 -right-2 sm:-right-4 bg-maroon text-cream p-4 group hover:bg-maroon-deep transition-colors hidden sm:block"
            >
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold-light mb-1">
                Direct Line
              </div>
              <div className="font-serif text-xl">+91 84529 20640</div>
            </a>
          </div>
        </div>
      </div>

      {/* Soft diagonal gold accents */}
      <span className="diagonal-rule top-32 bottom-10 left-[6%] hidden lg:block" aria-hidden="true" />
      <span className="diagonal-rule top-40 bottom-20 right-[44%] hidden lg:block opacity-50" aria-hidden="true" />
    </section>
  );
}
