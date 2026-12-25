import { useEffect, useState } from "react";
import { Briefcase, Grid2X2, Home, Layers, MessageCircle } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "portfolio", label: "Work", href: "#portfolio", icon: Grid2X2 },
  { id: "services", label: "Services", href: "#services", icon: Layers },
  { id: "packages", label: "Plans", href: "#packages", icon: Briefcase },
  { id: "contact", label: "Chat", href: "#contact", icon: MessageCircle },
];

export function MobileBottomNav() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="mx-auto flex max-w-[440px] items-center justify-between rounded-[22px] border border-white/14 bg-obsidian/92 px-2 py-2 text-cream shadow-[0_18px_42px_-12px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 rounded-[16px] py-2 transition-all duration-200 ${
                isActive
                  ? "bg-cream text-ink"
                  : "text-cream/65 active:bg-white/10"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
              <span className="text-[10px] font-semibold tracking-[0.04em]">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
