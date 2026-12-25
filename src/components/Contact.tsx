import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "../data/brand";

export function Contact() {
  const [name, setName] = useState("");
  const [service, setService] = useState("Video Editing");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = [
      `Hello Shubh Media!`,
      name.trim() ? `My name is ${name.trim()}.` : "",
      `I'm interested in: ${service}.`,
      message.trim() ? `Project details: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" ");
    window.open(BRAND.phone.whatsappHref(composed), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-obsidian py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Brand Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <img
                src={BRAND.logoLight}
                alt="SHUBH MEDIA Official Logo"
                className="h-16 w-auto object-contain sm:h-20"
              />
              <h2 className="mt-8 font-display text-[clamp(2.1rem,4.5vw,3.9rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-cream">
                Have a Project in Mind?{" "}
                <span className="font-serif-editorial font-normal italic text-cream/90">
                  Let&apos;s Build Something Great Together.
                </span>
              </h2>
              <p className="mt-6 max-w-[540px] text-[16.5px] leading-[1.68] text-cream/68">
                Reach out directly on WhatsApp, give us a call, or connect on
                Instagram. We&apos;ll understand your brand and share a clear
                creative direction and custom quote.
              </p>
            </div>

            {/* Verified Contact Details Only */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <a
                href={BRAND.phone.telHref}
                className="group flex flex-col justify-between rounded-[22px] border border-white/12 bg-surface-dark p-6 transition-colors hover:border-white/30"
              >
                <div className="flex items-center justify-between text-cream/55">
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase">
                    Direct Call
                  </span>
                  <Phone className="h-4 w-4" />
                </div>
                <p className="mt-5 font-display text-[22px] font-semibold tracking-[-0.02em] text-cream tabular-nums">
                  {BRAND.phone.display}
                </p>
              </a>

              <a
                href={BRAND.phone.whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[22px] border border-white/12 bg-surface-dark p-6 transition-colors hover:border-white/30"
              >
                <div className="flex items-center justify-between text-cream/55">
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase">
                    WhatsApp
                  </span>
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-display text-[19px] font-semibold text-cream">
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-cream/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[22px] border border-white/12 bg-surface-dark p-6 transition-colors hover:border-white/30 sm:col-span-2"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/6 text-cream">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] text-cream/55 uppercase">
                      Official Instagram
                    </p>
                    <p className="mt-1 font-display text-[19px] font-semibold text-cream">
                      {BRAND.instagram.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-cream/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Functional WhatsApp Brief Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-white/12 bg-surface-dark p-7 sm:p-9"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-cream/55 uppercase">
                Start a Project
              </p>
              <h3 className="mt-2 font-display text-[24px] font-semibold tracking-[-0.025em] text-cream">
                Quick Project Brief
              </h3>
              <p className="mt-2 text-[14px] text-cream/60">
                Share a few details and continue instantly on WhatsApp.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-cream/75"
                  >
                    Your Name / Brand
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan — Urban Wear"
                    className="w-full rounded-[14px] border border-white/14 bg-black/35 px-4 py-3.5 text-[14.5px] text-cream placeholder:text-cream/35 focus:border-white/45 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-service"
                    className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-cream/75"
                  >
                    Service Needed
                  </label>
                  <select
                    id="brief-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-[14px] border border-white/14 bg-black/35 px-4 py-3.5 text-[14.5px] text-cream focus:border-white/45 focus:outline-none"
                  >
                    {BRAND.services.map((s) => (
                      <option
                        key={s.id}
                        value={s.title}
                        className="bg-obsidian text-cream"
                      >
                        {s.title}
                      </option>
                    ))}
                    <option
                      value="Custom Package / Full Retainer"
                      className="bg-obsidian text-cream"
                    >
                      Custom Package / Full Retainer
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-message"
                    className="mb-2 block text-[12px] font-medium tracking-[0.06em] text-cream/75"
                  >
                    Tell Us About Your Goal
                  </label>
                  <textarea
                    id="brief-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Timeline, number of reels/graphics, or campaign goal..."
                    className="w-full resize-none rounded-[14px] border border-white/14 bg-black/35 px-4 py-3.5 text-[14.5px] text-cream placeholder:text-cream/35 focus:border-white/45 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-4 text-[14px] font-semibold text-ink transition-all duration-200 hover:bg-white cursor-pointer"
                >
                  <span>Send via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
