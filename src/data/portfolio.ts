export type PortfolioCategory =
  | "All Projects"
  | "Real Estate"
  | "Motion Graphics"
  | "Advertising Campaigns"
  | "Promotional Videos"
  | "Social Media Content"
  | "Graphic Design";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All Projects",
  "Real Estate",
  "Motion Graphics",
  "Advertising Campaigns",
  "Promotional Videos",
  "Social Media Content",
  "Graphic Design",
];

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  mediaType: "video" | "graphic";
  description: string;
  thumbnailUrl: string;
  mediaUrl: string;
  aspectClass: string;
  durationLabel?: string;
  formatLabel: string;
  featuredInHero?: boolean;
  tags: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "rama-builds-showcase",
    index: "01",
    title: "Rama Builds & Infracon — Construction Showcase",
    category: "Real Estate",
    mediaType: "video",
    description:
      "An on-site real estate and construction film presenting project supervision and execution through presenter walkthroughs, aerial campus imagery, dynamic captions, and animated icon overlays.",
    thumbnailUrl: "./thumbnails/rama-builds-showcase.jpg",
    mediaUrl: "./videos/rama-builds-showcase.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:58",
    formatLabel: "9:16 Vertical Film",
    featuredInHero: true,
    tags: ["Site Walkthrough", "Aerial Cut", "Kinetic Captions"],
  },
  {
    id: "vasuraj-3d-motion-reel",
    index: "02",
    title: "Vasuraj Creations — 3D Tailoring Motion Reel",
    category: "Motion Graphics",
    mediaType: "video",
    description:
      "A luxury 60fps motion graphics reel over emerald velvet where a vintage sewing machine, thread spool, brass scissors, and measuring tape form typography before unveiling a golden monogram logo.",
    thumbnailUrl: "./thumbnails/vasuraj-3d-motion-reel.jpg",
    mediaUrl: "./videos/vasuraj-3d-motion-reel.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:14",
    formatLabel: "9:16 60fps Motion",
    featuredInHero: true,
    tags: ["3D Compositing", "Typography", "Logo Reveal"],
  },
  {
    id: "agariya-tours-char-dham",
    index: "03",
    title: "Agariya Tours — Char Dham Campaign",
    category: "Advertising Campaigns",
    mediaType: "video",
    description:
      "A presenter-led travel advertisement combining animated temple pop-ups, bold bilingual captions, custom hanging package cards for Standard and Deluxe plans, and an inquiry call-to-action.",
    thumbnailUrl: "./thumbnails/agariya-tours-char-dham.jpg",
    mediaUrl: "./videos/agariya-tours-char-dham.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:33",
    formatLabel: "9:16 Ad Creative",
    featuredInHero: true,
    tags: ["Lead-Gen Ad", "Pricing Cards", "Bilingual Subtitles"],
  },
  {
    id: "agariya-weddings-triyuginarayan",
    index: "04",
    title: "Agariya Weddings — Triyuginarayan Temple Promo",
    category: "Promotional Videos",
    mediaType: "video",
    description:
      "A destination wedding promotional reel blending outdoor presenter storytelling, temple visuals, refined typographic highlights, and a silk-textured golden logo reveal outro.",
    thumbnailUrl: "./thumbnails/agariya-weddings-triyuginarayan.jpg",
    mediaUrl: "./videos/agariya-weddings-triyuginarayan.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:40",
    formatLabel: "9:16 Promo Reel",
    featuredInHero: false,
    tags: ["Brand Promo", "Editorial Type", "Outro Reveal"],
  },
  {
    id: "himalaya-sarees-editorial",
    index: "05",
    title: "Himalaya Sarees Exclusive — Editorial Model Reel",
    category: "Social Media Content",
    mediaType: "video",
    description:
      "A styled fashion lookbook reel highlighting a purple mirror-work saree through hand-wipe transitions, close-up fabric detail shots, warm showroom lighting, and a sleek Instagram follow outro.",
    thumbnailUrl: "./thumbnails/himalaya-sarees-editorial.jpg",
    mediaUrl: "./videos/himalaya-sarees-editorial.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:32",
    formatLabel: "9:16 Social Reel",
    featuredInHero: true,
    tags: ["Model Shoot", "Transition Cuts", "Fashion Reel"],
  },
  {
    id: "vasuraj-boutique-story",
    index: "06",
    title: "Vasuraj Creations — Boutique Craft & Story",
    category: "Promotional Videos",
    mediaType: "video",
    description:
      "A warm boutique showcase intercutting an in-store saree walkthrough with close-up hand-embroidery needlework, showroom collection pans, and a gold-on-black monogram outro.",
    thumbnailUrl: "./thumbnails/vasuraj-boutique-story.jpg",
    mediaUrl: "./videos/vasuraj-boutique-story.mp4",
    aspectClass: "aspect-[9/16]",
    durationLabel: "0:43",
    formatLabel: "9:16 Brand Story",
    featuredInHero: false,
    tags: ["Craftsmanship", "In-Store Story", "Boutique Reel"],
  },
  {
    id: "iced-coffee-flyer",
    index: "07",
    title: "Retro Iced Coffee Promo Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A vintage-inspired café promotional flyer pairing forest green and warm beige tones with layered offset typography, product cutout composition, and clean callout badges.",
    thumbnailUrl: "./thumbnails/iced-coffee-flyer.jpg",
    mediaUrl: "./graphics/iced-coffee-flyer.jpg",
    aspectClass: "aspect-[4/5]",
    formatLabel: "Flyer Design",
    featuredInHero: true,
    tags: ["Café Promo", "Retro Layout", "Print & Social"],
  },
  {
    id: "restaurant-menu-flyer",
    index: "08",
    title: "Indian Restaurant Menu Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A high-contrast food menu poster concept structured around bold display headlines, clean dish cutouts, ornamental corner accents, and legible price badges.",
    thumbnailUrl: "./thumbnails/restaurant-menu-flyer.jpg",
    mediaUrl: "./graphics/restaurant-menu-flyer.jpg",
    aspectClass: "aspect-[4/5]",
    formatLabel: "Menu Poster",
    featuredInHero: false,
    tags: ["Hospitality", "Menu Layout", "Food Visuals"],
  },
  {
    id: "daily-outfit-flyer",
    index: "09",
    title: "Daily Outfit Fashion Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A flat-lay fashion promotion layout featuring clean apparel cutouts, vibrant price badges, and crisp editorial hierarchy set against a subtle lined backdrop.",
    thumbnailUrl: "./thumbnails/daily-outfit-flyer.jpg",
    mediaUrl: "./graphics/daily-outfit-flyer.jpg",
    aspectClass: "aspect-[4/5]",
    formatLabel: "Retail Flyer",
    featuredInHero: false,
    tags: ["Fashion Retail", "Flat-Lay", "Sale Creative"],
  },
  {
    id: "casting-call-flyer",
    index: "10",
    title: "Retro Model Casting Call Poster",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "An expressive event poster designed with warm yellow and terracotta color blocking, cutout portrait styling, bold retro display typography, and structured audition details.",
    thumbnailUrl: "./thumbnails/casting-call-flyer.jpg",
    mediaUrl: "./graphics/casting-call-flyer.jpg",
    aspectClass: "aspect-[4/5]",
    formatLabel: "Event Poster",
    featuredInHero: false,
    tags: ["Event Design", "Editorial Poster", "Color Blocking"],
  },
];
