import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "../data/brand";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-cream/92 py-3 backdrop-blur-xl"
          : "bg-cream/75 py-3.5 backdrop-blur-md md:bg-cream/65 md:py-4"
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Official Brand Lockup */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-80 sm:gap-3"
          aria-label="Shubh Media Home"
        >
          <img
            src={BRAND.markDark}
            alt="Shubh Media SM Logo"
            className="h-6 w-auto object-contain sm:h-8"
          />
          <span className="font-display text-[14px] tracking-[0.18em] text-ink sm:text-[16px]">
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

        {/* Desktop CTAs */}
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

        {/* Dedicated Mobile Compact Actions (navigation lives in sticky bottom dock!) */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 bg-white/75 text-ink"
            aria-label="Shubh Media on Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href={BRAND.phone.whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-2 text-[12px] font-semibold text-cream"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
