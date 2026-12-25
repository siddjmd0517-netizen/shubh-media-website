import { motion } from "framer-motion";
import { BRAND } from "../data/brand";

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[640px]">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
            Our Working Process
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
            A calm, structured path from{" "}
            <span className="font-serif-editorial font-normal italic">
              idea to impact.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
