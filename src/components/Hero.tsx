import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";
import { BRAND } from "../data/brand";
import { PORTFOLIO_ITEMS, PortfolioItem } from "../data/portfolio";

interface HeroProps {
  onSelectItem: (item: PortfolioItem) => void;
}

export function Hero({ onSelectItem }: HeroProps) {
  const featuredTop = PORTFOLIO_ITEMS.find(
    (p) => p.id === "agariya-weddings-triyuginarayan"
  )!;
  const trabilly = PORTFOLIO_ITEMS.find(
    (p) => p.id === "trabilly-char-dham-yatra"
  )!;
  const motionReel = PORTFOLIO_ITEMS.find(
    (p) => p.id === "vasuraj-3d-motion-reel"
  )!;
  const modelReel = PORTFOLIO_ITEMS.find(
    (p) => p.id === "zs-designer-model-shoot"
  )!;

  const mobileStripItems = [featuredTop, trabilly, motionReel, modelReel];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-20 pb-8 md:pt-36 md:pb-24 lg:pt-40"
    >
      {/* Subtle architectural grid lines (desktop) */}
      <div
        className="pointer-events-none absolute inset-0 hidden opacity-[0.38] md:block"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,16,0.045) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      {/* ========== DEDICATED MOBILE APP-LIKE HERO (< md) ========== */}
      <div className="md:hidden">
        <div className="px-4 pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white/85 px-3 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
            <span className="text-[9.5px] font-semibold tracking-[0.14em] text-ink/80 uppercase whitespace-nowrap">
              {BRAND.tagline}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[2.4rem] leading-[1.01] font-semibold tracking-[-0.04em] text-ink">
            Creative Ideas.{" "}
            <span className="font-serif-editorial font-normal italic">
              Powerful Stories.
            </span>{" "}
            Real Impact.
          </h1>

          <p className="mt-3 text-[14.5px] leading-[1.58] text-ink/70">
            Reels, motion graphics, camera shoots, Meta Ads &amp; SEO — built for
            brands ready to grow.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3.5 text-[13px] font-semibold text-cream"
            >
              <span>See Plans</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/18 bg-white/85 px-4 py-3.5 text-[13px] font-semibold text-ink"
            >
              <span>Watch Work</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Quick Trust Stats Pill Strip */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-ink/10 rounded-[18px] border border-ink/10 bg-white/80 py-3 text-center">
            <div>
              <p className="font-display text-[17px] font-bold text-ink">50+</p>
              <p className="text-[10.5px] font-medium text-muted">Clients Served</p>
            </div>
            <div>
              <p className="font-display text-[17px] font-bold text-ink">100%</p>
              <p className="text-[10.5px] font-medium text-muted">In-House Team</p>
            </div>
            <div>
              <p className="font-display text-[17px] font-bold text-ink">₹25K+</p>
              <p className="text-[10.5px] font-medium text-muted">Monthly Plans</p>
            </div>
          </div>
        </div>

        {/* Immediate Swipeable Featured Reels Strip */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center justify-between px-4">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
              Featured Reels
            </span>
            <a
              href="#portfolio"
              className="text-[11.5px] font-semibold text-ink underline decoration-ink/30 underline-offset-4"
            >
              View all 20
            </a>
          </div>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
            {mobileStripItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group relative w-[64vw] max-w-[250px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-stone text-left aspect-[9/13] shadow-[0_14px_32px_-20px_rgba(17,17,16,0.45)] cursor-pointer"
                aria-label={`Play ${item.title}`}
              >
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent" />
                <div className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-md">
                  {item.category}
                </div>
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-medium text-white/75">
                      {item.durationLabel}
                    </p>
                    <p className="truncate font-display text-[13.5px] font-semibold text-white">
                      {item.title.split(" — ")[0]}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ========== DESKTOP EDITORIAL HERO (md+) ========== */}
      <div className="relative mx-auto hidden max-w-[1380px] px-8 md:block lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-ink/12 bg-white/75 px-4 py-2 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-ink/80 uppercase whitespace-nowrap">
                {BRAND.name} &nbsp;·&nbsp; {BRAND.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.85rem,5.8vw,5.3rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink"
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
              className="mt-7 max-w-[540px] text-[18px] leading-[1.65] text-ink/70"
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
              className="mt-14 grid max-w-[590px] grid-cols-3 gap-6 border-t border-ink/12 pt-7"
            >
              <div>
                <p className="font-display text-[28px] font-semibold tracking-[-0.03em] text-ink">
                  50+
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  Clients served across brands &amp; retail
                </p>
              </div>
              <div>
                <p className="font-display text-[28px] font-semibold tracking-[-0.03em] text-ink">
                  100%
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  In-house shoot, edit, ads &amp; SEO
                </p>
              </div>
              <div>
                <p className="font-display text-[28px] font-semibold tracking-[-0.03em] text-ink">
                  ₹25K+
                </p>
                <p className="mt-1 text-[12px] leading-snug text-muted">
                  Monthly plans &amp; custom packages
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Curated Showcase Collage (Triyuginarayan + Trabilly + Motion + Model) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-4"
            >
              {/* Triyuginarayan Top Featured */}
              <button
                type="button"
                onClick={() => onSelectItem(featuredTop)}
                className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.35)] aspect-[9/14] cursor-pointer"
                aria-label={`Play ${featuredTop.title}`}
              >
                <img
                  src={featuredTop.thumbnailUrl}
                  alt={featuredTop.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-3.5 left-3.5 rounded-full bg-black/50 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md">
                  Featured
                </div>
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-white/75">
                      {featuredTop.durationLabel} · Reel
                    </p>
                    <p className="mt-0.5 font-display text-[14px] leading-tight font-medium text-white">
                      Triyuginarayan
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </button>

              {/* Stacked column */}
              <div className="flex flex-col gap-4 pt-8">
                <button
                  type="button"
                  onClick={() => onSelectItem(trabilly)}
                  className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.35)] aspect-[4/5] cursor-pointer"
                  aria-label={`Play ${trabilly.title}`}
                >
                  <img
                    src={trabilly.thumbnailUrl}
                    alt={trabilly.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md">
                    Char Dham
                  </div>
                  <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                    <p className="font-display text-[13px] leading-tight font-medium text-white">
                      Trabilly Yatra
                    </p>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectItem(motionReel)}
                  className="group relative overflow-hidden rounded-[22px] bg-stone text-left shadow-[0_20px_50px_-28px_rgba(17,17,16,0.28)] aspect-[4/3.6] cursor-pointer"
                  aria-label={`Play ${motionReel.title}`}
                >
                  <img
                    src={motionReel.thumbnailUrl}
                    alt={motionReel.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                    <p className="font-display text-[13px] font-medium text-white">
                      3D Motion Reel
                    </p>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-ink">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </div>
                </button>
              </div>

              {/* Bottom horizontal preview link */}
              <button
                type="button"
                onClick={() => onSelectItem(modelReel)}
                className="col-span-2 group flex items-center justify-between rounded-[18px] border border-ink/10 bg-white/80 px-4 py-3 text-left backdrop-blur-sm transition-all duration-200 hover:border-ink/25 hover:bg-white cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-stone">
                    <img
                      src={modelReel.thumbnailUrl}
                      alt={modelReel.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Model Shoot · {modelReel.durationLabel}
                    </p>
                    <p className="mt-0.5 font-display text-[14px] font-medium text-ink">
                      {modelReel.title}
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
      <div className="mt-8 border-y border-ink/10 bg-stone/60 py-3.5 overflow-hidden md:mt-16 md:py-4">
        <div className="animate-marquee flex items-center gap-8 md:gap-10">
          {[...BRAND.marqueeItems, ...BRAND.marqueeItems, ...BRAND.marqueeItems].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-8 md:gap-10"
              >
                <span className="font-display text-[11.5px] font-medium tracking-[0.16em] text-ink/75 uppercase md:text-[13px]">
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
