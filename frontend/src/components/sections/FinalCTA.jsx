import { useState } from "react";
import { PHONE_NUMBER, PHONE_TEL, WHATSAPP_NUMBER } from "../../lib/data";
import Reveal from "../Reveal";

export default function FinalCTA() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    blocker: "",
  });
  const [error, setError] = useState("");

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please share your name and phone number to continue on WhatsApp.");
      return;
    }
    setError("");
    const message = `Hi Richa, I'd like to book a consultation.

Name: ${form.name}
Phone: ${form.phone}
What feels blocked: ${form.blocker || "—"}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      data-testid="final-cta-section"
      className="relative py-24 md:py-32 lg:py-40 bg-cream-warm/50 border-y border-line"
    >
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-12 gap-10">
        {/* Left */}
        <div className="col-span-12 lg:col-span-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">
            Final Step
          </span>
          <Reveal>
            <h2
              data-testid="final-cta-headline"
              className="mt-6 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-ink"
            >
              If your effort isn&apos;t matching your results &mdash; it&apos;s
              time to{" "}
              <span className="italic text-maroon">check alignment.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 font-serif italic text-2xl md:text-3xl text-ink-soft">
              Stop guessing. Start correcting.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-12 space-y-6">
              <a
                data-testid="phone-cta"
                href={`tel:${PHONE_TEL}`}
                className="group block border border-line bg-cream p-6 md:p-7 transition-colors hover:border-maroon"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-gold-deep">
                      Call for Consultation
                    </span>
                    <p className="mt-1 font-serif text-3xl md:text-4xl text-ink">
                      {PHONE_NUMBER}
                    </p>
                  </div>
                  <span className="w-12 h-12 flex items-center justify-center border border-line group-hover:bg-maroon group-hover:text-cream group-hover:border-maroon transition-all">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                data-testid="whatsapp-direct-cta"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi Richa, I'd like to book a Vastu + Wealth Astrology consultation."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-maroon text-cream p-6 md:p-7 transition-colors hover:bg-maroon-deep"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                      WhatsApp for Fast Response
                    </span>
                    <p className="mt-1 font-serif text-3xl md:text-4xl">
                      Start WhatsApp Chat
                    </p>
                  </div>
                  <span className="w-12 h-12 flex items-center justify-center border border-cream/30 group-hover:border-gold group-hover:bg-gold group-hover:text-maroon transition-all">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.37 0 0 5.37 0 12a11.94 11.94 0 0 0 1.71 6.16L0 24l5.99-1.57A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12a11.94 11.94 0 0 0-3.48-8.52ZM12 21.82a9.8 9.8 0 0 1-5.01-1.36l-.36-.21-3.55.93.95-3.46-.23-.36A9.83 9.83 0 1 1 21.82 12 9.84 9.84 0 0 1 12 21.82Zm5.4-7.36c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.64.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.58-.49-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.05 1.03-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.07 4.5.71.3 1.27.48 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>
                  </span>
                </div>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <Reveal>
            <form
              data-testid="consultation-form"
              onSubmit={handleSubmit}
              className="bg-cream border border-line p-8 md:p-10"
            >
              <div className="text-[11px] uppercase tracking-[0.28em] text-gold-deep mb-2">
                Quick Booking
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight">
                Share a few details &mdash; continue on WhatsApp.
              </h3>

              <div className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ink-soft mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="cf-name"
                    data-testid="form-input-name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Enter your full name"
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ink-soft mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="cf-phone"
                    data-testid="form-input-phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="Enter your phone number"
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-blocker"
                    className="block text-[11px] uppercase tracking-[0.2em] text-ink-soft mb-1"
                  >
                    What feels blocked?
                  </label>
                  <textarea
                    id="cf-blocker"
                    data-testid="form-input-blocker"
                    rows={3}
                    value={form.blocker}
                    onChange={update("blocker")}
                    placeholder="Cash flow, workspace vastu, debt cycles, decision confusion…"
                    className="input-editorial"
                  />
                </div>
              </div>

              {error && (
                <p
                  data-testid="form-error"
                  className="mt-4 text-sm text-maroon"
                >
                  {error}
                </p>
              )}

              <button
                data-testid="form-submit"
                type="submit"
                className="btn-primary mt-8 w-full justify-center"
              >
                Book Your Consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </button>
              <p className="mt-3 text-xs text-ink-soft text-center">
                You will be redirected to WhatsApp to confirm your details.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
