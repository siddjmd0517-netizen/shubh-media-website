import { useCallback, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Packages } from "./components/Packages";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MediaLightbox } from "./components/MediaLightbox";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { PortfolioCategory, PortfolioItem } from "./data/portfolio";

export function App() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All Projects");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const handleExploreCategory = useCallback((category: string) => {
    setActiveCategory(category as PortfolioCategory);
    const el = document.getElementById("portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <Hero onSelectItem={setSelectedItem} />
        <About />
        <Services onExploreCategory={handleExploreCategory} />
        <Portfolio
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectItem={setSelectedItem}
        />
        <Packages />
        <Process />
        <Contact />
      </main>
      <Footer />
      <MobileBottomNav />

      <MediaLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSelect={setSelectedItem}
      />
    </div>
  );
}
