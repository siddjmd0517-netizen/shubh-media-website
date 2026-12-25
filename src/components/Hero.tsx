import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { BRAND } from "../data/brand";
import { PORTFOLIO_ITEMS, PortfolioItem } from "../data/portfolio";

interface HeroProps {
  onSelectItem: (item: PortfolioItem) => void;
}

export function Hero({ onSelectItem }: HeroProps) {
  const reelOne = PORTFOLIO_ITEMS.find((p) => p.id === "vasuraj-3d-motion-reel")!;
  const reelTwo = PORTFOLIO_ITEMS.find((p) => p.id === "rama-builds-showcase")!;
  const reelThree = PORTFOLIO_ITEMS.find((p) => p.id === "himalaya-sarees-editorial")!;
  const posterOne = PORTFOLIO_ITEMS.find((p) => p.id === "iced-coffee-flyer")!;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-24"
    >
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,16,0.045) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-ink/12 bg-white/75 px-4 py-2 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
              <span className="text-[9.5px] font-medium tracking-[0.12em] text-ink/80 uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
                {BRAND.name} &nbsp;·&nbsp; {BRAND.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.85rem,6vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink"
            >
              Creative Ideas.
              <br />
              <span className="font-serif-editorial font-normal italic tracking-[-0.015em] text-ink">
                Powerful Stories.
              </span>
              <br />
              Real Impact.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[540px] text-[17px] leading-[1.65] text-ink/70 sm:text-[18.5px]"
            >
              {BRAND.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[14px] font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/60 px-7 py-4 text-[14px] font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-white"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Quiet Agency Metadata Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-14 grid max-w-[560px] grid-cols-3 gap-6 border-t border-ink/12 pt-7"
            >
              <div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                  08
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  Creative &amp; marketing disciplines
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                  10
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  Curated videos &amp; design works
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                  06
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  Structured production stages
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Curated Showcase Collage (Real Portfolio Works, Zero Autoplay) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-3.5 sm:gap-4"
            >
              {/* Tall primary motion reel */}
              <button
                type="button"
                onClick={() => onSelectItem(reelOne)}
                className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.35)] aspect-[9/14] cursor-pointer"
                aria-label={`Play ${reelOne.title}`}
              >
                <img
                  src={reelOne.thumbnailUrl}
                  alt={reelOne.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-3.5 left-3.5 rounded-full bg-black/45 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md">
                  Motion
                </div>
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-white/75">
                      {reelOne.durationLabel} · Reel
                    </p>
                    <p className="mt-0.5 font-display text-[14px] leading-tight font-medium text-white">
                      3D Brand Film
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </button>

              {/* Stacked column */}
              <div className="flex flex-col gap-3.5 sm:gap-4 pt-6 sm:pt-8">
                <button
                  type="button"
                  onClick={() => onSelectItem(reelTwo)}
                  className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.35)] aspect-[4/5] cursor-pointer"
                  aria-label={`Play ${reelTwo.title}`}
                >
                  <img
                    src={reelTwo.thumbnailUrl}
                    alt={reelTwo.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md">
                    Real Estate
                  </div>
                  <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                    <p className="font-display text-[13px] leading-tight font-medium text-white">
                      Site Showcase
                    </p>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectItem(posterOne)}
                  className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.28)] aspect-[4/3.6] cursor-pointer"
                  aria-label={`View ${posterOne.title}`}
                >
                  <img
                    src={posterOne.thumbnailUrl}
                    alt={posterOne.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                    <p className="font-display text-[13px] font-medium text-white">
                      Graphic Design
                    </p>
                    <span className="text-[11px] font-medium text-white/80">View</span>
                  </div>
                </button>
              </div>

              {/* Subtle bottom horizontal preview link */}
              <button
                type="button"
                onClick={() => onSelectItem(reelThree)}
                className="col-span-2 group flex items-center justify-between rounded-[18px] border border-ink/10 bg-white/80 px-4 py-3 text-left backdrop-blur-sm transition-all duration-200 hover:border-ink/25 hover:bg-white cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-stone">
                    <img
                      src={reelThree.thumbnailUrl}
                      alt={reelThree.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Featured Reel · {reelThree.durationLabel}
                    </p>
                    <p className="mt-0.5 font-display text-[14px] font-medium text-ink">
                      {reelThree.title}
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Discipline Marquee Strip */}
      <div className="mt-16 border-y border-ink/10 bg-stone/60 py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...BRAND.marqueeItems, ...BRAND.marqueeItems, ...BRAND.marqueeItems].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-10"
              >
                <span className="font-display text-[13px] font-medium tracking-[0.16em] text-ink/75 uppercase">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-ink/30" aria-hidden="true" />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
