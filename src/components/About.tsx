import { motion } from "framer-motion";
import { BRAND } from "../data/brand";

export function About() {
  return (
    <section
      id="about"
      className="relative bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header Split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              About Shubh Media
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink">
              A creative studio built for brands that want to be{" "}
              <span className="font-serif-editorial font-normal italic tracking-[-0.01em]">
                remembered.
              </span>
            </h2>

            {/* Official monochrome logo plate */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="mt-10 flex items-center justify-center rounded-[26px] border border-ink/10 bg-white px-10 py-12 shadow-[0_14px_40px_-28px_rgba(17,17,16,0.2)]"
            >
              <img
                src={BRAND.logoDark}
                alt="SHUBH MEDIA — Content, Growth, Results"
                className="h-32 w-auto object-contain sm:h-36"
              />
            </motion.div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-6 text-[17px] leading-[1.72] text-ink/75 sm:text-[18px]">
              <p>
                SHUBH MEDIA is a creative and digital marketing agency helping
                growing businesses build a sharper, more credible digital
                presence. We bring storytelling, visual craft, and performance
                thinking together under one roof.
              </p>
              <p>
                Whether it&apos;s an on-site real estate showcase, a 3D motion
                reel for a fashion label, a scroll-stopping Meta ad campaign, or
                a clean promotional flyer, we focus on work that looks refined
                and speaks directly to the people you want to reach.
              </p>
            </div>

            {/* 6 Pillars Grid */}
            <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-ink/12 pt-10 sm:grid-cols-2">
              {BRAND.aboutPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[12px] font-medium tracking-[0.14em] text-muted">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-7 text-[14.5px] leading-[1.62] text-ink/68">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
