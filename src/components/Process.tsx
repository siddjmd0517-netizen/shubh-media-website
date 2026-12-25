import { motion } from "framer-motion";
import { BRAND } from "../data/brand";

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-cream py-14 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] md:px-8 lg:px-12">
        <div className="max-w-[640px] px-4 md:px-0">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
            Our Working Process
          </p>
          <h2 className="mt-2.5 font-display text-[1.95rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink md:mt-4 md:text-[clamp(2rem,4vw,3.3rem)]">
            A calm, structured path from{" "}
            <span className="font-serif-editorial font-normal italic">
              idea to impact.
            </span>
          </h2>
        </div>

        {/* Mobile: Horizontal Swipe Step Cards */}
        <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:hidden">
          {BRAND.process.map((item) => (
            <div
              key={item.step}
              className="w-[74vw] max-w-[280px] shrink-0 snap-start rounded-[22px] border border-ink/10 bg-white p-5 shadow-[0_12px_30px_-24px_rgba(17,17,16,0.22)]"
            >
              <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-muted">
                STEP {item.step}
              </span>
              <h3 className="mt-2.5 font-display text-[19px] font-semibold tracking-[-0.025em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] text-ink/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop: 3-Column Editorial Grid */}
        <div className="mt-14 hidden gap-x-8 gap-y-10 md:grid md:grid-cols-2 lg:grid-cols-3">
          {BRAND.process.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative border-t border-ink/18 pt-6"
            >
              <span className="font-display text-[12px] font-semibold tracking-[0.18em] text-muted">
                STEP {item.step}
              </span>
              <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.025em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.64] text-ink/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
