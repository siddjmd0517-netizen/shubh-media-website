export type PortfolioCategory =
  | "All Projects"
  | "Featured Campaigns"
  | "Motion Graphics"
  | "Reviews"
  | "Model Shoots"
  | "Speaking Videos"
  | "Store Showcases"
  | "Graphic Design";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All Projects",
  "Featured Campaigns",
  "Motion Graphics",
  "Reviews",
  "Model Shoots",
  "Speaking Videos",
  "Store Showcases",
  "Graphic Design",
];

/** Exact display order when viewing "All Projects" */
export const PORTFOLIO_SECTION_ORDER: Exclude<PortfolioCategory, "All Projects">[] = [
  "Featured Campaigns",
  "Motion Graphics",
  "Reviews",
  "Model Shoots",
  "Speaking Videos",
  "Store Showcases",
  "Graphic Design",
];

export const CATEGORY_DESCRIPTIONS: Record<
  Exclude<PortfolioCategory, "All Projects">,
  string
> = {
  "Featured Campaigns":
    "Headline destination and travel campaigns leading our creative reel showcase.",
  "Motion Graphics":
    "3D visual storytelling, animated typography, and signature logo reveals.",
  Reviews:
    "Authentic presenter features and lively reaction reels built for trust.",
  "Model Shoots":
    "High-fashion ethnic and bridal lookbooks styled with editorial precision.",
  "Speaking Videos":
    "Talking-head explainers, site walkthroughs, and founder-led storytelling.",
  "Store Showcases":
    "Showroom tours, interior reveals, and retail films crafted for local growth.",
  "Graphic Design":
    "Promotional flyers, menus, and event posters structured for instant clarity.",
};

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  mediaType: "video" | "graphic";
  description: string;
  thumbnailUrl: string;
  mediaUrl: string;
  durationLabel?: string;
  formatLabel: string;
  featuredInHero?: boolean;
  tags: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // 1. FEATURED CAMPAIGNS (TOP)
  {
    id: "agariya-weddings-triyuginarayan",
    index: "01",
    title: "Agariya Weddings — Triyuginarayan Temple",
    category: "Featured Campaigns",
    mediaType: "video",
    description:
      "A destination wedding promotional reel blending outdoor presenter storytelling, temple visuals, refined typographic highlights, and a silk-textured golden logo reveal outro.",
    thumbnailUrl: "./thumbnails/agariya-weddings-triyuginarayan.jpg",
    mediaUrl: "./videos/agariya-weddings-triyuginarayan.mp4",
    durationLabel: "0:40",
    formatLabel: "9:16 Promo Reel",
    featuredInHero: true,
    tags: ["Triyuginarayan", "Wedding Promo", "Outro Reveal"],
  },
  {
    id: "trabilly-char-dham-yatra",
    index: "02",
    title: "Trabilly — Char Dham Yatra Campaign",
    category: "Featured Campaigns",
    mediaType: "video",
    description:
      "A high-retention travel reel featuring a four-temple split-screen intro covering Yamunotri, Gangotri, Badrinath, and Kedarnath with animated route lines, temple cutouts, and bold kinetic subtitles.",
    thumbnailUrl: "./thumbnails/trabilly-char-dham-yatra.jpg",
    mediaUrl: "./videos/trabilly-char-dham-yatra.mp4",
    durationLabel: "0:37",
    formatLabel: "9:16 Travel Campaign",
    featuredInHero: true,
    tags: ["Char Dham Yatra", "Animated Map", "Kinetic Type"],
  },

  // 2. MOTION GRAPHICS
  {
    id: "vasuraj-3d-motion-reel",
    index: "03",
    title: "Vasuraj Creations — 3D Tailoring Motion Reel",
    category: "Motion Graphics",
    mediaType: "video",
    description:
      "A luxury 60fps motion graphics film over emerald velvet where a vintage sewing machine, thread spool, brass scissors, and measuring tape form typography before unveiling a golden monogram logo.",
    thumbnailUrl: "./thumbnails/vasuraj-3d-motion-reel.jpg",
    mediaUrl: "./videos/vasuraj-3d-motion-reel.mp4",
    durationLabel: "0:14",
    formatLabel: "9:16 60fps Motion",
    featuredInHero: true,
    tags: ["3D Compositing", "Typography", "Logo Reveal"],
  },

  // 3. REVIEWS
  {
    id: "dual-outfit-review-reel",
    index: "04",
    title: "Dual Outfit Review — Festive Co-Ord Reel",
    category: "Reviews",
    mediaType: "video",
    description:
      "An upbeat outdoor two-presenter outfit review and reaction reel showcasing purple embroidered and mint-yellow festive sets with playful pop-in typography and sunlit fabric close-ups.",
    thumbnailUrl: "./thumbnails/dual-outfit-review-reel.jpg",
    mediaUrl: "./videos/dual-outfit-review-reel.mp4",
    durationLabel: "0:13",
    formatLabel: "9:16 Review Reel",
    tags: ["Outfit Review", "Reaction Format", "Fashion Reel"],
  },
  {
    id: "fg-jewellers-feature",
    index: "05",
    title: "FG Jewellers — Jewellery Feature & Review",
    category: "Reviews",
    mediaType: "video",
    description:
      "A crisp showroom presenter feature spotlighting a statement pearl and gold necklace set, closing on a polished dark-navy and gold FG Jewellers lotus logo animation.",
    thumbnailUrl: "./thumbnails/fg-jewellers-feature.jpg",
    mediaUrl: "./videos/fg-jewellers-feature.mp4",
    durationLabel: "0:11",
    formatLabel: "9:16 Showroom Feature",
    tags: ["Jewellery", "Presenter Review", "Logo Reveal"],
  },

  // 4. MODEL SHOOTS
  {
    id: "zs-designer-model-shoot",
    index: "06",
    title: "ZS Designer Studio — Lehenga Model Shoot",
    category: "Model Shoots",
    mediaType: "video",
    description:
      "A high-fashion studio model shoot showcasing a lime-green embroidered lehenga and magenta dupatta through macro beadwork cuts, smooth slow-motion framing, and a golden studio backdrop.",
    thumbnailUrl: "./thumbnails/zs-designer-model-shoot.jpg",
    mediaUrl: "./videos/zs-designer-model-shoot.mp4",
    durationLabel: "0:34",
    formatLabel: "9:16 Model Shoot",
    featuredInHero: true,
    tags: ["Bridal Shoot", "Detail Cuts", "Studio Reel"],
  },
  {
    id: "himalaya-sarees-editorial",
    index: "07",
    title: "Himalaya Sarees Exclusive — Editorial Model Reel",
    category: "Model Shoots",
    mediaType: "video",
    description:
      "A styled fashion lookbook reel highlighting a purple mirror-work saree through hand-wipe transitions, close-up fabric detail shots, warm showroom lighting, and a sleek Instagram follow outro.",
    thumbnailUrl: "./thumbnails/himalaya-sarees-editorial.jpg",
    mediaUrl: "./videos/himalaya-sarees-editorial.mp4",
    durationLabel: "0:32",
    formatLabel: "9:16 Lookbook Reel",
    tags: ["Model Shoot", "Transition Cuts", "Fashion Reel"],
  },

  // 5. SPEAKING VIDEOS
  {
    id: "orena-spine-dr-anand",
    index: "08",
    title: "Orena Spine Physiotherapy — Dr. Anand Explainer",
    category: "Speaking Videos",
    mediaType: "video",
    description:
      "A structured medical explainer reel featuring Dr. Anand discussing rotator cuff care for diabetic patients, supported by anatomical diagrams, exercise visuals, clean subtitles, and a clinic logo outro.",
    thumbnailUrl: "./thumbnails/orena-spine-dr-anand.jpg",
    mediaUrl: "./videos/orena-spine-dr-anand.mp4",
    durationLabel: "1:01",
    formatLabel: "9:16 Explainer Reel",
    tags: ["Healthcare", "Speaking Video", "Medical Visuals"],
  },
  {
    id: "fitness-rehab-presenter",
    index: "09",
    title: "Fitness & Rehabilitation — Guided Presenter Reel",
    category: "Speaking Videos",
    mediaType: "video",
    description:
      "An energetic speaking reel filmed across gym and physiotherapy clinic spaces covering posture correction, trainer-led rehabilitation, and clinic support with bold kinetic callouts.",
    thumbnailUrl: "./thumbnails/fitness-rehab-presenter.jpg",
    mediaUrl: "./videos/fitness-rehab-presenter.mp4",
    durationLabel: "0:28",
    formatLabel: "9:16 Presenter Reel",
    tags: ["Fitness & Rehab", "Walkthrough", "Kinetic Text"],
  },
  {
    id: "rama-builds-showcase",
    index: "10",
    title: "Rama Builds & Infracon — Construction Showcase",
    category: "Speaking Videos",
    mediaType: "video",
    description:
      "An on-site real estate and construction film presenting project supervision and execution through presenter walkthroughs, aerial campus imagery, dynamic captions, and animated icon overlays.",
    thumbnailUrl: "./thumbnails/rama-builds-showcase.jpg",
    mediaUrl: "./videos/rama-builds-showcase.mp4",
    durationLabel: "0:58",
    formatLabel: "9:16 Site Film",
    tags: ["Real Estate", "Site Walkthrough", "Aerial Cut"],
  },
  {
    id: "vasuraj-boutique-story",
    index: "11",
    title: "Vasuraj Creations — Boutique Craft & Story",
    category: "Speaking Videos",
    mediaType: "video",
    description:
      "A warm boutique storytelling reel intercutting an in-store saree presenter walkthrough with close-up hand-embroidery needlework, showroom collection pans, and a gold-on-black monogram outro.",
    thumbnailUrl: "./thumbnails/vasuraj-boutique-story.jpg",
    mediaUrl: "./videos/vasuraj-boutique-story.mp4",
    durationLabel: "0:43",
    formatLabel: "9:16 Brand Story",
    tags: ["Craftsmanship", "Presenter Story", "Boutique Reel"],
  },
  {
    id: "himalaya-sarees-walkthrough",
    index: "12",
    title: "Himalaya Sarees Exclusive — Collection Walkthrough",
    category: "Speaking Videos",
    mediaType: "video",
    description:
      "A store-owner speaking reel introducing floral, geometric, and purple silk saree drapes on display inside the boutique with clean gold typography and a direct contact closing frame.",
    thumbnailUrl: "./thumbnails/himalaya-sarees-walkthrough.jpg",
    mediaUrl: "./videos/himalaya-sarees-walkthrough.mp4",
    durationLabel: "0:35",
    formatLabel: "9:16 Collection Reel",
    tags: ["Owner Walkthrough", "Saree Display", "Store Promo"],
  },

  // 6. STORE SHOWCASES
  {
    id: "zs-designer-store-tour",
    index: "13",
    title: "ZS Designer Studio — Boutique Store Tour",
    category: "Store Showcases",
    mediaType: "video",
    description:
      "A crisp store showcase moving from exterior signage through designer suit racks, a sculptural red gown centerpiece, menswear wall displays, and the black-and-gold ZS emblem.",
    thumbnailUrl: "./thumbnails/zs-designer-store-tour.jpg",
    mediaUrl: "./videos/zs-designer-store-tour.mp4",
    durationLabel: "0:15",
    formatLabel: "9:16 Store Tour",
    tags: ["Boutique Tour", "Interior Pan", "Retail Reel"],
  },
  {
    id: "ethnic-boutique-showroom",
    index: "14",
    title: "Ethnic Boutique — Showroom & Sale Showcase",
    category: "Store Showcases",
    mediaType: "video",
    description:
      "A smooth gimbal showroom film highlighting bridal mannequins, draped sarees, in-house tailoring work, embroidered rack pans, and clean seasonal sale signage.",
    thumbnailUrl: "./thumbnails/ethnic-boutique-showroom.jpg",
    mediaUrl: "./videos/ethnic-boutique-showroom.mp4",
    durationLabel: "0:18",
    formatLabel: "9:16 Showroom Reel",
    tags: ["Showroom Tour", "Sale Promo", "Tailoring"],
  },
  {
    id: "ai-interiors-jhansi",
    index: "15",
    title: "AI Interiors Jhansi — Interior Showroom Reel",
    category: "Store Showcases",
    mediaType: "video",
    description:
      "A stylized monochrome-to-color showroom edit revealing wallpapers, illuminated ceiling panels, PVC louvers, material swatches, and a luxury AI Interiors Jhansi closing card.",
    thumbnailUrl: "./thumbnails/ai-interiors-jhansi.jpg",
    mediaUrl: "./videos/ai-interiors-jhansi.mp4",
    durationLabel: "0:33",
    formatLabel: "9:16 Showroom Film",
    tags: ["Interior Decor", "Color Reveal", "Showroom"],
  },
  {
    id: "i-dzines-interior-showroom",
    index: "16",
    title: "I-D'zines — Interior Decoration Showroom",
    category: "Store Showcases",
    mediaType: "video",
    description:
      "A dynamic store showcase shifting from monochrome exterior shots to vibrant wallpaper collections, peacock wall art, window blinds, PVC panels, and the bold I-D'zines brand card.",
    thumbnailUrl: "./thumbnails/i-dzines-interior-showroom.jpg",
    mediaUrl: "./videos/i-dzines-interior-showroom.mp4",
    durationLabel: "0:33",
    formatLabel: "9:16 Showroom Film",
    tags: ["Interior Store", "PVC & Wallpaper", "Brand Card"],
  },

  // 7. GRAPHIC DESIGN
  {
    id: "iced-coffee-flyer",
    index: "17",
    title: "Retro Iced Coffee Promo Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A vintage-inspired café promotional flyer pairing forest green and warm beige tones with layered offset typography, product cutout composition, and clean callout badges.",
    thumbnailUrl: "./thumbnails/iced-coffee-flyer.jpg",
    mediaUrl: "./graphics/iced-coffee-flyer.jpg",
    formatLabel: "Flyer Design",
    tags: ["Café Promo", "Retro Layout", "Print & Social"],
  },
  {
    id: "restaurant-menu-flyer",
    index: "18",
    title: "Indian Restaurant Menu Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A high-contrast food menu poster concept structured around bold display headlines, clean dish cutouts, ornamental corner accents, and legible price badges.",
    thumbnailUrl: "./thumbnails/restaurant-menu-flyer.jpg",
    mediaUrl: "./graphics/restaurant-menu-flyer.jpg",
    formatLabel: "Menu Poster",
    tags: ["Hospitality", "Menu Layout", "Food Visuals"],
  },
  {
    id: "daily-outfit-flyer",
    index: "19",
    title: "Daily Outfit Fashion Flyer",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "A flat-lay fashion promotion layout featuring clean apparel cutouts, vibrant price badges, and crisp editorial hierarchy set against a subtle lined backdrop.",
    thumbnailUrl: "./thumbnails/daily-outfit-flyer.jpg",
    mediaUrl: "./graphics/daily-outfit-flyer.jpg",
    formatLabel: "Retail Flyer",
    tags: ["Fashion Retail", "Flat-Lay", "Sale Creative"],
  },
  {
    id: "casting-call-flyer",
    index: "20",
    title: "Retro Model Casting Call Poster",
    category: "Graphic Design",
    mediaType: "graphic",
    description:
      "An expressive event poster designed with warm yellow and terracotta color blocking, cutout portrait styling, bold retro display typography, and structured audition details.",
    thumbnailUrl: "./thumbnails/casting-call-flyer.jpg",
    mediaUrl: "./graphics/casting-call-flyer.jpg",
    formatLabel: "Event Poster",
    tags: ["Event Design", "Editorial Poster", "Color Blocking"],
  },
];
