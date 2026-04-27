import { INSTAGRAM_URL, NAV_LINKS, WHATSAPP_NUMBER } from "../../lib/data";

export default function Footer() {
  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-ink text-cream py-16 md:py-20"
    >
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="relative inline-flex items-center justify-center w-11 h-11 border border-gold/60 rotate-45">
              <span className="rotate-[-45deg] font-serif italic text-gold text-xl leading-none">
                R
              </span>
            </span>
            <div>
              <p className="font-serif text-2xl">Richa Pathak</p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                Vastu + Wealth Astrology
              </p>
            </div>
          </div>
          <p className="mt-8 font-serif italic text-2xl md:text-3xl text-cream/80 leading-snug max-w-md">
            When space, energy and decisions align &mdash;{" "}
            <span className="text-gold">growth becomes inevitable.</span>
          </p>
        </div>

        <div className="col-span-6 md:col-span-3 md:col-start-7">
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold mb-5">
            Quick Links
          </p>
          <ul className="space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <button
                  data-testid={`footer-link-${l.id}`}
                  onClick={() => handleClick(l.id)}
                  className="link-underline text-cream/85 hover:text-gold transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold mb-5">
            Connect
          </p>
          <ul className="space-y-3">
            <li>
              <a
                data-testid="footer-whatsapp"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-cream/85 hover:text-gold transition-colors"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                data-testid="footer-instagram"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-cream/85 hover:text-gold transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                data-testid="footer-jyotishdham"
                href="https://jyotishdham.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-cream/85 hover:text-gold transition-colors"
              >
                Jyotishdham
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-6 px-6 md:px-12 lg:px-24 border-t border-cream/15 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-cream/60">
        <p>&copy; 2026 Richa Pathak. All rights reserved.</p>
        <p className="font-serif italic text-cream/70">
          Pattern-based correction · Practical application.
        </p>
      </div>
    </footer>
  );
}
