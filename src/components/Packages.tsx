import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { BRAND } from "../data/brand";

export function Packages() {
  return (
    <section
      id="packages"
      className="relative border-t border-ink/10 bg-stone/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[620px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Packages &amp; Pricing
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              Flexible scopes tailored to{" "}
              <span className="font-serif-editorial font-normal italic">
                your brand stage.
              </span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[15px] leading-[1.65] text-ink/68">
            Every business has a different volume of content, editing complexity,
            and campaign goal. Reach out for a transparent, custom quote built
            around your exact deliverables.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {BRAND.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-[28px] border p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-9 ${
                pkg.featured
                  ? "border-ink bg-ink text-cream shadow-[0_28px_65px_-30px_rgba(17,17,16,0.45)]"
                  : "border-ink/12 bg-white text-ink shadow-[0_18px_45px_-34px_rgba(17,17,16,0.22)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase ${
                      pkg.featured
                        ? "bg-white/14 text-cream"
                        : "bg-stone text-ink/75"
                    }`}
                  >
                    {pkg.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[28px] font-semibold tracking-[-0.03em]">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2.5 text-[14.5px] leading-[1.6] ${
                    pkg.featured ? "text-cream/72" : "text-ink/68"
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mt-7 border-y py-5 ${
                    pkg.featured ? "border-white/14" : "border-ink/10"
                  }`}
                >
                  <p className="font-display text-[24px] font-semibold tracking-[-0.025em]">
                    {pkg.priceLabel}
                  </p>
                  <p
                    className={`mt-1 text-[12.5px] ${
                      pkg.featured ? "text-cream/65" : "text-muted"
                    }`}
                  >
                    Ideal for: {pkg.idealFor}
                  </p>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {pkg.scopePoints.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-3 text-[14px] leading-[1.55] ${
                        pkg.featured ? "text-cream/85" : "text-ink/78"
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? "text-cream" : "text-ink"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <a
                  href={BRAND.phone.whatsappHref(
                    `Hello Shubh Media, I would like to get a custom quote for the ${pkg.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[14px] font-medium transition-all duration-200 ${
                    pkg.featured
                      ? "bg-cream text-ink hover:bg-white"
                      : "bg-ink text-cream hover:bg-ink-soft"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-[13px] text-muted">
          Pricing is finalized after understanding your deliverables, shoot requirements, and campaign objectives — no hidden fees or guesswork.
        </p>
      </div>
    </section>
  );
}
