import { motion } from "framer-motion";
import { Expand, Play } from "lucide-react";
import {
  CATEGORY_DESCRIPTIONS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PORTFOLIO_SECTION_ORDER,
  PortfolioCategory,
  PortfolioItem,
} from "../data/portfolio";

interface PortfolioProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (cat: PortfolioCategory) => void;
  onSelectItem: (item: PortfolioItem) => void;
}

function PortfolioCard({
  item,
  onSelectItem,
  compact = false,
}: {
  item: PortfolioItem;
  onSelectItem: (item: PortfolioItem) => void;
  compact?: boolean;
}) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white transition-all duration-300 md:rounded-[26px] md:hover:-translate-y-1 md:hover:border-ink/22 md:hover:shadow-[0_26px_55px_-34px_rgba(17,17,16,0.32)] ${
        compact ? "w-[68vw] max-w-[265px] shrink-0 snap-start" : "w-full"
      }`}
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
              ? "object-contain bg-stone/80 p-2.5 md:p-3"
              : "object-cover object-top"
          }`}
        />

        {item.mediaType === "video" && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/5 to-black/12 transition-opacity duration-300 group-hover:from-black/68" />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2 md:top-4 md:right-4 md:left-4">
          <span className="rounded-full bg-black/65 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.1em] text-white uppercase backdrop-blur-md md:px-3 md:py-1.5 md:text-[10.5px]">
            {item.category}
          </span>
          {item.durationLabel ? (
            <span className="rounded-full bg-white/92 px-2 py-0.5 text-[10.5px] font-semibold text-ink tabular-nums backdrop-blur-md md:px-2.5 md:py-1 md:text-[11px]">
              {item.durationLabel}
            </span>
          ) : (
            <span className="rounded-full bg-white/92 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.06em] text-ink uppercase backdrop-blur-md md:px-2.5 md:py-1 md:text-[10.5px]">
              Design
            </span>
          )}
        </div>

        {/* Center Action Pill */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-all duration-300 group-hover:scale-110 md:h-14 md:w-14 ${
              item.mediaType === "video"
                ? "bg-white/95 text-ink"
                : "bg-ink/85 text-cream opacity-0 group-hover:opacity-100"
            }`}
          >
            {item.mediaType === "video" ? (
              <Play className="ml-0.5 h-4 w-4 fill-current md:h-5 md:w-5" />
            ) : (
              <Expand className="h-4 w-4 md:h-5 md:w-5" />
            )}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 md:bottom-3.5 md:left-4">
          <span
            className={`text-[10.5px] font-medium tracking-[0.06em] md:text-[11px] ${
              item.mediaType === "video"
                ? "text-white/88"
                : "rounded-full bg-black/65 px-2 py-0.5 text-white backdrop-blur-sm"
            }`}
          >
            {item.formatLabel}
          </span>
        </div>
      </button>

      {/* Card Copy */}
      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-4" : "p-5 md:p-6"}`}>
        <div>
          <div className="flex items-center justify-between text-[10.5px] font-medium tracking-[0.14em] text-muted uppercase md:text-[11px]">
            <span>Project {item.index}</span>
            <span>{item.mediaType === "video" ? "Video" : "Artwork"}</span>
          </div>
          <h3
            className={`mt-2 font-display leading-[1.24] font-semibold tracking-[-0.02em] text-ink ${
              compact ? "text-[15.5px] line-clamp-2" : "text-[18.5px] md:text-[19px]"
            }`}
          >
            {item.title}
          </h3>
          {!compact && (
            <p className="mt-2.5 text-[14px] leading-[1.6] text-ink/68">
              {item.description}
            </p>
          )}
        </div>

        <div
          className={`flex items-center justify-between border-t border-ink/8 ${
            compact ? "mt-3 pt-3" : "mt-5 pt-4"
          }`}
        >
          <div className="flex flex-wrap gap-1.5">
            {item.tags.slice(0, compact ? 1 : 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-stone/80 px-2.5 py-1 text-[10.5px] font-medium text-ink/70 md:text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onSelectItem(item)}
            className="shrink-0 text-[12px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink cursor-pointer md:text-[12.5px]"
          >
            {item.mediaType === "video" ? "Watch" : "View"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function Portfolio({
  activeCategory,
  onCategoryChange,
  onSelectItem,
}: PortfolioProps) {
  const countFor = (cat: PortfolioCategory) =>
    cat === "All Projects"
      ? PORTFOLIO_ITEMS.length
      : PORTFOLIO_ITEMS.filter((i) => i.category === cat).length;

  const filteredItems =
    activeCategory === "All Projects"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative bg-cream py-14 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] md:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 px-4 md:flex-row md:items-end md:px-0">
          <div className="max-w-[680px]">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              Our Work &amp; Portfolio
            </p>
            <h2 className="mt-2.5 font-display text-[1.95rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink md:mt-4 md:text-[clamp(2.1rem,4.2vw,3.6rem)]">
              Curated reels &amp; campaigns,{" "}
              <span className="font-serif-editorial font-normal italic">
                properly aligned.
              </span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[1.6] text-ink/68 md:text-[15px]">
            Organized from headline campaigns to motion graphics, reviews, model
            shoots, speaking videos, store tours, and graphic design. Zero
            autoplay.
          </p>
        </div>

        {/* Category Filter Bar (Horizontal swipe rail on mobile, wrap on desktop) */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto border-y border-ink/10 px-4 py-3.5 md:mt-10 md:flex-wrap md:gap-2.5 md:overflow-visible md:px-0 md:py-5"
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
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer md:gap-2 md:px-4 md:py-2.5 md:text-[13px] ${
                  isActive
                    ? "bg-ink text-cream shadow-[0_8px_20px_-10px_rgba(17,17,16,0.5)]"
                    : "border border-ink/12 bg-white/80 text-ink/75 hover:border-ink/30 hover:bg-white hover:text-ink"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10.5px] md:text-[11px] ${
                    isActive ? "text-cream/65" : "text-muted"
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* ALL PROJECTS: Grouped in Exact Requested Sequence! */}
        {activeCategory === "All Projects" ? (
          <div className="mt-10 space-y-12 md:mt-14 md:space-y-20">
            {PORTFOLIO_SECTION_ORDER.map((sectionCat, sectionIdx) => {
              const items = PORTFOLIO_ITEMS.filter(
                (i) => i.category === sectionCat
              );
              if (items.length === 0) return null;
              return (
                <motion.div
                  key={sectionCat}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45 }}
                >
                  {/* Category Header */}
                  <div className="mb-4 flex items-end justify-between gap-4 px-4 md:mb-7 md:border-b md:border-ink/10 md:px-0 md:pb-4">
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.2em] text-muted uppercase">
                        0{sectionIdx + 1} · {items.length}{" "}
                        {items.length === 1 ? "Project" : "Projects"}
                      </p>
                      <h3 className="mt-1 font-display text-[22px] font-semibold tracking-[-0.025em] text-ink md:text-[28px]">
                        {sectionCat}
                      </h3>
                      <p className="mt-1 hidden max-w-[540px] text-[14px] text-ink/65 md:block">
                        {CATEGORY_DESCRIPTIONS[sectionCat]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCategoryChange(sectionCat)}
                      className="shrink-0 text-[12px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 cursor-pointer md:text-[13px]"
                    >
                      Filter
                    </button>
                  </div>

                  {/* Mobile: App-like Horizontal Snap Shelf */}
                  <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:hidden">
                    {items.map((item) => (
                      <PortfolioCard
                        key={item.id}
                        item={item}
                        onSelectItem={onSelectItem}
                        compact
                      />
                    ))}
                  </div>

                  {/* Desktop: Balanced Editorial Grid */}
                  <div
                    className={`hidden gap-7 md:grid ${
                      items.length === 1
                        ? "md:grid-cols-2 lg:grid-cols-2 lg:max-w-[820px]"
                        : items.length === 2
                          ? "md:grid-cols-2 lg:grid-cols-2"
                          : items.length === 4
                            ? "md:grid-cols-2 lg:grid-cols-4"
                            : "md:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {items.map((item) => (
                      <PortfolioCard
                        key={item.id}
                        item={item}
                        onSelectItem={onSelectItem}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Filtered Single Category View */
          <div className="mt-8 px-4 md:mt-12 md:px-0">
            <div className="mb-6 flex items-baseline justify-between">
              <div>
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.025em] text-ink md:text-[28px]">
                  {activeCategory}
                </h3>
                <p className="mt-1 text-[13.5px] text-ink/65">
                  {CATEGORY_DESCRIPTIONS[activeCategory]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCategoryChange("All Projects")}
                className="shrink-0 text-[12.5px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 cursor-pointer"
              >
                Show all
              </button>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredItems.map((item) => (
                <PortfolioCard
                  key={item.id}
                  item={item}
                  onSelectItem={onSelectItem}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
