import { useEffect, useRef, useState } from "react";
import { COUNTERS, IMAGES } from "../../lib/data";
import Reveal from "../Reveal";

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => raf && cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="counter-num text-5xl md:text-6xl lg:text-7xl text-maroon">
      {val.toLocaleString()}
      <span className="text-gold">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 lg:py-40"
    >
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="col-span-12 lg:col-span-5">
          <Reveal>
            <div className="relative">
              <img
                src={IMAGES.portrait}
                alt="Richa Pathak — Vastu and Wealth Astrology Specialist"
                data-testid="about-portrait"
                className="w-full h-[520px] md:h-[640px] object-cover"
                loading="lazy"
              />
              <span className="absolute -bottom-3 -right-3 w-full h-full border border-gold/50 pointer-events-none" />
              <div className="absolute -top-3 -left-3 bg-maroon text-cream px-5 py-3">
                <span className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  Featured In
                </span>
                <p className="font-serif italic text-base mt-0.5">
                  Zee News · ET · Republic World
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
            About Richa Pathak
          </span>
          <Reveal>
            <h2
              data-testid="about-headline"
              className="mt-6 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-ink"
            >
              Not just an astrologer.
              <br />
              <span className="italic text-maroon">
                A financial alignment specialist.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 text-base md:text-lg text-ink-soft font-light leading-relaxed max-w-xl">
              Richa Pathak holds an MBA in Finance and brings professional
              experience from ICICI Bank. Her transition into astrology and
              vastu was driven by one realization &mdash; financial problems
              are not always financial in nature.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 text-base md:text-lg text-ink-soft font-light leading-relaxed max-w-xl">
              With years of study, practice and real client transformations,
              she helps individuals and businesses remove hidden blockages,
              align environments, make better decisions and build stable,
              growing income patterns.
            </p>
          </Reveal>

          {/* Counters */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line">
            {COUNTERS.map((c, i) => (
              <Reveal key={i} delay={i * 100}>
                <div
                  data-testid={`counter-${i}`}
                  className="bg-cream p-6 md:p-7 h-full"
                >
                  <Counter to={c.value} suffix={c.suffix} />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                    {c.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
