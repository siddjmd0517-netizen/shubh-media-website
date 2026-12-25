import { BRAND } from "../data/brand";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pt-10 pb-28 text-cream md:py-10">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <a
          href="#home"
          className="flex items-center gap-3 opacity-90 transition-opacity hover:opacity-100"
          aria-label="Back to top"
        >
          <img
            src={BRAND.markLight}
            alt="SM Monogram"
            className="h-6 w-auto object-contain"
          />
          <span className="font-display text-[13px] tracking-[0.2em] text-cream">
            <strong className="font-bold">SHUBH</strong>{" "}
            <span className="font-light">MEDIA</span>
          </span>
        </a>

        <nav className="flex flex-wrap items-center gap-6 text-[13px] text-cream/65">
          {BRAND.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          <a
            href={BRAND.phone.telHref}
            className="tabular-nums transition-colors hover:text-cream"
          >
            {BRAND.phone.display}
          </a>
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cream"
          >
            Instagram
          </a>
        </nav>

        <p className="text-[12.5px] text-cream/45">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
