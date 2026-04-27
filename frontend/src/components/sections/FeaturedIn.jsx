import { FEATURED_LOGOS } from "../../lib/data";

export default function FeaturedIn() {
  // Duplicate for marquee continuity
  const items = [...FEATURED_LOGOS, ...FEATURED_LOGOS];
  return (
    <section
      data-testid="featured-in"
      className="relative py-12 md:py-14 border-y border-line bg-cream-warm/40"
    >
      <div className="px-6 md:px-12 lg:px-24 mb-6 flex items-center gap-4">
        <span className="block w-8 h-px bg-gold" />
        <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
          Featured In
        </span>
      </div>

      <div className="overflow-hidden mask-fade">
        <div className="marquee-track items-center gap-16 md:gap-24 px-6">
          {items.map((logo, i) => (
            <div
              key={i}
              data-testid={`featured-logo-${logo.name.replace(/\s+/g, "-").toLowerCase()}`}
              className="flex items-center justify-center min-w-[160px] h-12"
            >
              <img
                src={logo.url}
                alt={logo.name}
                className="logo-strip-img max-h-10 max-w-[150px] object-contain"
                loading="lazy"
                onError={(e) => {
                  // Fallback to wordmark if logo fails
                  e.currentTarget.outerHTML = `<span class='font-serif italic text-maroon text-xl'>${logo.name}</span>`;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
