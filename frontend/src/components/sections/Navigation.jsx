import { useEffect, useState } from "react";
import { NAV_LINKS } from "../../lib/data";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      data-testid="site-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-line py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="px-6 md:px-12 lg:px-24 flex items-center justify-between">
        {/* Logo / Wordmark */}
        <button
          data-testid="brand-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group"
        >
          <span className="relative inline-flex items-center justify-center w-10 h-10 border border-maroon/40 rotate-45 transition-transform duration-700 group-hover:rotate-[225deg]">
            <span className="rotate-[-45deg] font-serif italic text-maroon text-xl leading-none">
              R
            </span>
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-serif text-[19px] text-ink tracking-tight">
              Richa Pathak
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
              Vastu + Wealth Astrology
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => handleClick(l.id)}
              className="link-underline text-[13px] uppercase tracking-[0.18em] text-ink hover:text-maroon transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            data-testid="nav-book-cta"
            onClick={() => handleClick("contact")}
            className="btn-primary"
          >
            Book Consultation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 flex items-center justify-center border border-line"
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block w-5 h-px bg-ink transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`block w-5 h-px bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-px bg-ink transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          data-testid="nav-mobile-menu"
          className="lg:hidden glass border-t border-line mt-3"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-mobile-link-${l.id}`}
                onClick={() => handleClick(l.id)}
                className="text-left font-serif text-2xl text-ink hover:text-maroon transition-colors"
              >
                {l.label}
              </button>
            ))}
            <button
              data-testid="nav-mobile-book-cta"
              onClick={() => handleClick("contact")}
              className="btn-primary mt-2 w-fit"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
