import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { BRAND } from "../data/brand";
import { CustomPackageBuilder } from "./CustomPackageBuilder";

export function Packages() {
  return (
    <section
      id="packages"
      className="relative border-t border-ink/10 bg-stone/55 py-14 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 px-4 md:flex-row md:items-end md:px-0">
          <div className="max-w-[640px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Packages &amp; Pricing
            </p>
            <h2 className="mt-2.5 font-display text-[1.95rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink md:mt-4 md:text-[clamp(2rem,4vw,3.3rem)]">
              Transparent plans — or build{" "}
              <span className="font-serif-editorial font-normal italic">
                your own.
              </span>
            </h2>
          </div>
          <p className="max-w-[410px] text-[14px] leading-[1.6] text-ink/68 md:text-[15px]">
            Start with our ₹25K camera shoot &amp; reels tier, scale with ₹60K Meta
            Ads &amp; campaigns, dominate at ₹1L with SEO — or customize your own
            package below.
          </p>
        </div>

        {/* 3 Tiers: Horizontal swipe cards on mobile, 3-col grid on desktop */}
        <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {BRAND.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[26px] border p-6 transition-transform duration-300 sm:p-8 md:w-auto md:max-w-none md:rounded-[28px] md:hover:-translate-y-1 lg:p-9 ${
                pkg.featured
                  ? "border-ink bg-ink text-cream shadow-[0_28px_65px_-30px_rgba(17,17,16,0.45)]"
                  : "border-ink/12 bg-white text-ink shadow-[0_18px_45px_-34px_rgba(17,17,16,0.22)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase ${
                      pkg.featured
                        ? "bg-white/14 text-cream"
                        : "bg-stone text-ink/75"
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <span
                    className={`text-[11px] font-medium md:hidden ${
                      pkg.featured ? "text-cream/55" : "text-muted"
                    }`}
                  >
                    0{idx + 1} / 03
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[25px] font-semibold tracking-[-0.03em] md:mt-6 md:text-[28px]">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-[1.58] md:text-[14.5px] ${
                    pkg.featured ? "text-cream/74" : "text-ink/68"
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mt-6 border-y py-5 ${
                    pkg.featured ? "border-white/14" : "border-ink/10"
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-[34px] leading-none font-semibold tracking-[-0.035em] tabular-nums md:text-[38px]">
                      {pkg.priceAmount}
                    </span>
                    <span
                      className={`text-[13px] font-medium ${
                        pkg.featured ? "text-cream/65" : "text-muted"
                      }`}
                    >
                      {pkg.priceSuffix}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-[12px] ${
                      pkg.featured ? "text-cream/65" : "text-muted"
                    }`}
                  >
                    Ideal for: {pkg.idealFor}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {pkg.scopePoints.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-2.5 text-[13.5px] leading-[1.52] md:text-[14px] ${
                        pkg.featured ? "text-cream/86" : "text-ink/78"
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

              <div className="mt-8">
                <a
                  href={BRAND.phone.whatsappHref(
                    `Hello Shubh Media, I'm interested in the ${pkg.name} (${pkg.priceAmount} ${pkg.priceSuffix}). Please share the next steps.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold transition-all duration-200 md:py-4 md:text-[14px] ${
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

        {/* Interactive Custom Package Builder */}
        <div className="px-4 md:px-0">
          <CustomPackageBuilder />
        </div>

        <p className="mt-6 px-4 text-center text-[12.5px] text-muted md:mt-8 md:px-0 md:text-[13px]">
          Ad spend (Meta Ads budget) is billed separately directly to your ad account. Final custom quotes are confirmed after understanding your exact deliverables.
        </p>
      </div>
    </section>
  );
}
