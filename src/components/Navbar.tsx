import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND } from "../data/brand";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ink/10 bg-cream/90 py-3 backdrop-blur-xl"
            : "bg-cream/65 py-4 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Official Brand Lockup */}
          <a
            href="#home"
            className="group flex items-center gap-3 transition-opacity hover:opacity-80"
            aria-label="Shubh Media Home"
          >
            <img
              src={BRAND.markDark}
              alt="Shubh Media SM Logo"
              className="h-7 w-auto object-contain sm:h-8"
            />
            <span className="font-display text-[15px] tracking-[0.18em] text-ink sm:text-[16px]">
              <strong className="font-bold">SHUBH</strong>{" "}
              <span className="font-light">MEDIA</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary navigation"
          >
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] font-medium tracking-[0.02em] text-ink/75 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={BRAND.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink/80 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
              aria-label="Shubh Media on Instagram"
              title="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[17px] w-[17px]"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-cream transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink-soft"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-cream px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col divide-y divide-ink/10" aria-label="Mobile navigation">
              {BRAND.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  className="flex items-baseline justify-between py-5 font-display text-3xl font-medium tracking-[-0.03em] text-ink"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-[0.12em] text-muted">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: BRAND.navLinks.length * 0.04, duration: 0.25 }}
                className="flex items-baseline justify-between py-5 font-display text-3xl font-medium tracking-[-0.03em] text-ink"
              >
                <span>Contact</span>
                <span className="font-sans text-xs tracking-[0.12em] text-muted">
                  0{BRAND.navLinks.length + 1}
                </span>
              </motion.a>
            </nav>

            <div className="space-y-4">
              <a
                href={BRAND.phone.whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-cream"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center justify-between text-xs text-muted">
                <a href={BRAND.phone.telHref} className="hover:text-ink">
                  {BRAND.phone.display}
                </a>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  {BRAND.instagram.handle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
