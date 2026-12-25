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
      className="relative border-y border-ink/10 bg-stone/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Our Services
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              Capabilities built to elevate{" "}
              <span className="font-serif-editorial font-normal italic">
                every touchpoint.
              </span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.65] text-ink/68">
            Eight integrated creative and marketing services designed to take a
            brand from raw concept to consistent digital visibility.
          </p>
        </div>

        {/* Desktop Interactive Visual Preview + Full Editorial List */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Editorial Visual Frame (Desktop) */}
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

          {/* All 8 Service Rows (with inline visual on mobile/tablet!) */}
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
                  className={`group grid gap-5 py-7 transition-colors sm:grid-cols-12 sm:items-start sm:gap-6 lg:px-5 lg:py-8 ${
                    isActive ? "lg:bg-white/70" : "lg:hover:bg-white/45"
                  }`}
                >
                  {/* Number + Mobile Thumbnail */}
                  <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-1">
                    <span className="font-display text-[13px] font-medium tracking-[0.12em] text-muted">
                      {service.number}
                    </span>
                  </div>

                  {/* Mobile/Tablet Visual */}
                  <div className="overflow-hidden rounded-[16px] bg-stone aspect-[4/3] sm:col-span-4 lg:hidden">
                    <img
                      src={service.visual}
                      alt={service.visualAlt}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  {/* Title & Details */}
                  <div className="sm:col-span-6 lg:col-span-7">
                    <h3 className="font-display text-[22px] font-semibold tracking-[-0.025em] text-ink sm:text-[24px]">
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

                  {/* CTA Column */}
                  <div className="flex items-center sm:col-span-12 sm:justify-end lg:col-span-4 lg:flex-col lg:items-end lg:gap-2.5">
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
                      className="ml-4 text-[12px] font-medium text-muted underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink lg:ml-0 cursor-pointer"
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
