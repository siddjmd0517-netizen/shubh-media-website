import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "../data/brand";

interface ServicesProps {
  onExploreCategory: (category: string) => void;
}

export function Services({ onExploreCategory }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = BRAND.services[activeIndex];

  return (
    <section
      id="services"
      className="relative border-y border-ink/10 bg-stone/55 py-14 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] md:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 px-4 pb-6 md:flex-row md:items-end md:border-b md:border-ink/12 md:px-0 md:pb-10">
          <div className="max-w-[640px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Our Services
            </p>
            <h2 className="mt-2.5 font-display text-[1.9rem] leading-[1.06] font-semibold tracking-[-0.035em] text-ink md:mt-4 md:text-[clamp(2rem,4vw,3.4rem)]">
              Capabilities built to elevate{" "}
              <span className="font-serif-editorial font-normal italic">
                every touchpoint.
              </span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[14px] leading-[1.6] text-ink/68 md:text-[15px]">
            Eight integrated creative and marketing services — swipe on mobile or
            explore each discipline on desktop.
          </p>
        </div>

        {/* ========== DEDICATED MOBILE SWIPE CARDS (< md) ========== */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 md:hidden">
          {BRAND.services.map((service) => (
            <article
              key={service.id}
              className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_14px_34px_-24px_rgba(17,17,16,0.28)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone">
                <img
                  src={service.visual}
                  alt={service.visualAlt}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white backdrop-blur-md">
                  {service.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-ink/70">
                    {service.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-ink/8 pt-3">
                  <button
                    type="button"
                    onClick={() => onExploreCategory(service.portfolioCategory)}
                    className="text-[12px] font-semibold text-ink/75 underline decoration-ink/25 underline-offset-4 cursor-pointer"
                  >
                    See work
                  </button>
                  <a
                    href={BRAND.phone.whatsappHref(
                      `Hello Shubh Media, I'm interested in your ${service.inquiryTopic} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-2 text-[11.5px] font-semibold text-cream"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ========== DESKTOP EDITORIAL LIST + STICKY VISUAL (md+) ========== */}
        <div className="mt-12 hidden gap-10 md:grid lg:grid-cols-12 lg:items-start">
          {/* Sticky Editorial Visual Frame */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            <div className="overflow-hidden rounded-[26px] border border-ink/10 bg-white p-3.5 shadow-[0_24px_60px_-34px_rgba(17,17,16,0.3)]">
              <div className="relative overflow-hidden rounded-[18px] bg-stone aspect-[4/5]">
                <motion.img
                  key={activeService.id}
                  src={activeService.visual}
                  alt={activeService.visualAlt}
                  initial={{ opacity: 0.35, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-white/75 uppercase">
                    Service {activeService.number}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold">
                    {activeService.title}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-1 pb-1">
                <button
                  type="button"
                  onClick={() => onExploreCategory(activeService.portfolioCategory)}
                  className="text-[13px] font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink cursor-pointer"
                >
                  View related work
                </button>
                <a
                  href={BRAND.phone.whatsappHref(
                    `Hello Shubh Media, I'm interested in your ${activeService.inquiryTopic} service.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-[12px] font-medium text-cream transition-colors hover:bg-ink-soft"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* All 8 Service Rows */}
          <div className="divide-y divide-ink/12 border-t border-b border-ink/12 lg:col-span-8">
            {BRAND.services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.04 }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group grid gap-6 py-7 transition-colors md:grid-cols-12 md:items-start lg:px-5 lg:py-8 ${
                    isActive ? "lg:bg-white/70" : "lg:hover:bg-white/45"
                  }`}
                >
                  <div className="md:col-span-1">
                    <span className="font-display text-[13px] font-medium tracking-[0.12em] text-muted">
                      {service.number}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="font-display text-[23px] font-semibold tracking-[-0.025em] text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.62] text-ink/70">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink/10 bg-cream/90 px-3 py-1 text-[11.5px] font-medium text-ink/72"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 md:col-span-4">
                    <a
                      href={BRAND.phone.whatsappHref(
                        `Hello Shubh Media, I would like to discuss ${service.inquiryTopic} for my brand.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/18 bg-white px-4 py-2.5 text-[12.5px] font-medium text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-cream"
                    >
                      <span>Discuss Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onExploreCategory(service.portfolioCategory)}
                      className="text-[12px] font-medium text-muted underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink cursor-pointer"
                    >
                      See {service.portfolioCategory}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
