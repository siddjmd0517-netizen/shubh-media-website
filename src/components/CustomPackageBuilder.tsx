import { useMemo, useState } from "react";
import { ArrowUpRight, Check, RotateCcw, SlidersHorizontal } from "lucide-react";
import { BRAND } from "../data/brand";

function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

export function CustomPackageBuilder() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "camera-shoot",
    "video-editing",
    "graphic-design",
  ]);
  const [brandName, setBrandName] = useState("");

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (tier: "basic" | "growth" | "premium") => {
    const ids = BRAND.builderServices
      .filter((s) => (s.defaultIncludedIn as readonly string[]).includes(tier))
      .map((s) => s.id);
    setSelectedIds(ids);
  };

  const selectedServices = useMemo(
    () => BRAND.builderServices.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const estimatedTotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.indicativePrice, 0),
    [selectedServices]
  );

  const groups: ("Production" | "Growth" | "Strategy")[] = [
    "Production",
    "Growth",
    "Strategy",
  ];

  const handleSendWhatsApp = () => {
    const listText =
      selectedServices.length > 0
        ? selectedServices
            .map((s) => `• ${s.label} (${formatINR(s.indicativePrice)})`)
            .join("\n")
        : "• (No services selected yet — please guide me)";
    const message = [
      "Hello Shubh Media! I built a custom package on your website:",
      brandName.trim() ? `Brand / Name: ${brandName.trim()}` : "",
      "",
      "Selected Services:",
      listText,
      "",
      selectedServices.length > 0
        ? `Estimated Monthly Cost: ${formatINR(estimatedTotal)}/month`
        : "",
      "Please share the exact final quote and timeline.",
    ]
      .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
      .join("\n");

    window.open(BRAND.phone.whatsappHref(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      id="custom-builder"
      className="mt-12 overflow-hidden rounded-[28px] border border-ink/12 bg-white shadow-[0_24px_60px_-34px_rgba(17,17,16,0.22)]"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left Interactive Selection */}
        <div className="p-6 sm:p-8 lg:col-span-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-stone px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink/80 uppercase">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Custom Package Builder</span>
              </span>
              <h3 className="mt-3 font-display text-[24px] font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                Build your own{" "}
                <span className="font-serif-editorial font-normal italic">
                  custom plan.
                </span>
              </h3>
              <p className="mt-1.5 text-[14px] text-ink/68">
                Select only the services your brand needs — your estimated monthly costing updates live.
              </p>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyPreset("basic")}
                className="rounded-full border border-ink/14 bg-cream px-3 py-1.5 text-[11.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer"
              >
                ₹25K Base
              </button>
              <button
                type="button"
                onClick={() => applyPreset("growth")}
                className="rounded-full border border-ink/14 bg-cream px-3 py-1.5 text-[11.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer"
              >
                ₹60K Base
              </button>
              <button
                type="button"
                onClick={() => applyPreset("premium")}
                className="rounded-full border border-ink/14 bg-cream px-3 py-1.5 text-[11.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer"
              >
                ₹1L Full
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1 rounded-full border border-ink/10 px-3 py-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-ink cursor-pointer"
                aria-label="Clear selection"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Service Groups */}
          <div className="mt-6 space-y-6">
            {groups.map((group) => {
              const items = BRAND.builderServices.filter((s) => s.group === group);
              return (
                <div key={group}>
                  <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                    {group} Services
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {items.map((service) => {
                      const active = selectedIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-pressed={active}
                          className={`flex items-start justify-between gap-3 rounded-[18px] border p-4 text-left transition-all duration-200 cursor-pointer ${
                            active
                              ? "border-ink bg-ink text-cream shadow-[0_12px_24px_-14px_rgba(17,17,16,0.5)]"
                              : "border-ink/10 bg-cream/65 text-ink hover:border-ink/28 hover:bg-cream"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  active
                                    ? "border-cream bg-cream text-ink"
                                    : "border-ink/25 bg-white"
                                }`}
                              >
                                {active && <Check className="h-3 w-3 stroke-[2.8]" />}
                              </span>
                              <span className="font-display text-[14.5px] leading-snug font-semibold">
                                {service.label}
                              </span>
                            </div>
                            <p
                              className={`mt-1.5 pl-7 text-[12px] leading-relaxed ${
                                active ? "text-cream/72" : "text-ink/62"
                              }`}
                            >
                              {service.shortDesc}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-[12px] font-semibold tabular-nums ${
                              active ? "text-cream/90" : "text-ink/80"
                            }`}
                          >
                            {formatINR(service.indicativePrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Live Estimate Summary */}
        <div className="flex flex-col justify-between bg-obsidian p-6 text-cream sm:p-8 lg:col-span-4 lg:p-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-cream/55 uppercase">
              Your Custom Summary
            </p>
            <div className="mt-4 border-b border-white/12 pb-6">
              <p className="font-display text-[40px] leading-none font-semibold tracking-[-0.04em] text-cream tabular-nums sm:text-[46px]">
                {formatINR(estimatedTotal)}
              </p>
              <p className="mt-2 text-[12.5px] text-cream/60">
                Estimated monthly costing · {selectedServices.length}{" "}
                {selectedServices.length === 1 ? "service" : "services"} selected
              </p>
            </div>

            {/* Selected list */}
            <div className="mt-5 max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
              {selectedServices.length === 0 ? (
                <p className="py-4 text-[13.5px] text-cream/50">
                  Tap any services on the left to build your tailored package.
                </p>
              ) : (
                selectedServices.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span className="text-cream/85">{s.label}</span>
                    <span className="shrink-0 tabular-nums text-cream/60">
                      {formatINR(s.indicativePrice)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6">
              <label
                htmlFor="builder-brand"
                className="mb-1.5 block text-[11.5px] font-medium text-cream/65"
              >
                Your Brand Name (optional)
              </label>
              <input
                id="builder-brand"
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Royal Jewellers"
                className="w-full rounded-[12px] border border-white/15 bg-black/35 px-3.5 py-2.5 text-[13.5px] text-cream placeholder:text-cream/35 focus:border-white/45 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 space-y-3">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              disabled={selectedServices.length === 0}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-4 text-[14px] font-semibold text-ink transition-all duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <span>Get This Custom Package</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="text-center text-[11.5px] leading-relaxed text-cream/48">
              Final pricing is confirmed on WhatsApp based on shoot days, reel volume, and ad budget.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
