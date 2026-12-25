import { AnimatePresence, motion } from "framer-motion";
import { Expand, Play } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from "../data/portfolio";

interface PortfolioProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (cat: PortfolioCategory) => void;
  onSelectItem: (item: PortfolioItem) => void;
}

export function Portfolio({
  activeCategory,
  onCategoryChange,
  onSelectItem,
}: PortfolioProps) {
  const filteredItems =
    activeCategory === "All Projects"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const countFor = (cat: PortfolioCategory) =>
    cat === "All Projects"
      ? PORTFOLIO_ITEMS.length
      : PORTFOLIO_ITEMS.filter((i) => i.category === cat).length;

  return (
    <section
      id="portfolio"
      className="relative bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Selected Work &amp; Portfolio
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
              Stories we&apos;ve shaped for{" "}
              <span className="font-serif-editorial font-normal italic">
                real brands.
              </span>
            </h2>
          </div>
          <p className="max-w-[390px] text-[15px] leading-[1.65] text-ink/68">
            Click any project to play the full video or view the artwork in
            detail. No autoplay — you stay in control of every screen.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2.5 border-y border-ink/10 py-5"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-ink text-cream shadow-[0_8px_20px_-10px_rgba(17,17,16,0.5)]"
                    : "border border-ink/12 bg-white/70 text-ink/75 hover:border-ink/30 hover:bg-white hover:text-ink"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[11px] ${
                    isActive ? "text-cream/65" : "text-muted"
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/22 hover:shadow-[0_26px_55px_-34px_rgba(17,17,16,0.32)]"
              >
                {/* Media Preview Button (Strict zero autoplay!) */}
                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className="relative block w-full overflow-hidden bg-stone aspect-[4/5] text-left cursor-pointer"
                  aria-label={
                    item.mediaType === "video"
                      ? `Play video: ${item.title}`
                      : `View graphic design: ${item.title}`
                  }
                >
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      item.mediaType === "graphic"
                        ? "object-contain bg-stone/80 p-3"
                        : "object-cover object-top"
                    }`}
                  />

                  {/* Gradient overlay for videos */}
                  {item.mediaType === "video" && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/10 transition-opacity duration-300 group-hover:from-black/65" />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/65 px-3 py-1.5 text-[10.5px] font-medium tracking-[0.12em] text-white uppercase backdrop-blur-md">
                      {item.category}
                    </span>
                    {item.durationLabel ? (
                      <span className="rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-ink tabular-nums backdrop-blur-md">
                        {item.durationLabel}
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/92 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.06em] text-ink uppercase backdrop-blur-md">
                        Artwork
                      </span>
                    )}
                  </div>

                  {/* Center Action Pill */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-all duration-300 group-hover:scale-110 ${
                        item.mediaType === "video"
                          ? "bg-white/95 text-ink"
                          : "bg-ink/85 text-cream opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {item.mediaType === "video" ? (
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      ) : (
                        <Expand className="h-5 w-5" />
                      )}
                    </span>
                  </div>

                  {/* Format Micro Label */}
                  <div className="absolute bottom-3.5 left-4">
                    <span
                      className={`text-[11px] font-medium tracking-[0.08em] ${
                        item.mediaType === "video"
                          ? "text-white/85"
                          : "rounded-full bg-black/65 px-2.5 py-1 text-white backdrop-blur-sm"
                      }`}
                    >
                      {item.formatLabel}
                    </span>
                  </div>
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                      <span>Project {item.index}</span>
                      <span>{item.mediaType === "video" ? "Video" : "Design"}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-[19px] leading-[1.24] font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-ink/68">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-stone/80 px-2.5 py-1 text-[11px] font-medium text-ink/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="shrink-0 text-[12.5px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink cursor-pointer"
                    >
                      {item.mediaType === "video" ? "Watch" : "Inspect"}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
