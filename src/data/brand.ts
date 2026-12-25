export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  highlights: string[];
  visual: string;
  visualAlt: string;
  visualType: "video" | "graphic";
  portfolioCategory: string;
  inquiryTopic: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PackageTier {
  id: string;
  name: string;
  tag: string;
  subtitle: string;
  priceAmount: string;
  priceSuffix: string;
  featured?: boolean;
  idealFor: string;
  scopePoints: string[];
  ctaLabel: string;
}

export interface BuilderServiceOption {
  id: string;
  label: string;
  shortDesc: string;
  group: "Production" | "Growth" | "Strategy";
  indicativePrice: number;
  defaultIncludedIn: ("basic" | "growth" | "premium")[];
}

export const BRAND = {
  name: "SHUBH MEDIA",
  tagline: "CONTENT | GROWTH | RESULTS",
  headline: "Creative Ideas. Powerful Stories. Real Impact.",
  supporting:
    "We help brands stand out through creative visuals, strategic content and digital marketing solutions.",
  logoDark: "./brand/shubh-media-logo-dark.png",
  logoLight: "./brand/shubh-media-logo-light.png",
  markDark: "./brand/sm-mark-dark.png",
  markLight: "./brand/sm-mark-light.png",
  instagram: {
    handle: "@shubhmedia.official_",
    url: "https://www.instagram.com/shubhmedia.official_/",
  },
  phone: {
    display: "+91 93352 44083",
    telHref: "tel:+919335244083",
    whatsappBase: "https://wa.me/919335244083",
    whatsappHref: (message?: string) => {
      const text =
        message ||
        "Hello Shubh Media, I would like to discuss a creative project for my brand.";
      return `https://wa.me/919335244083?text=${encodeURIComponent(text)}`;
    },
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Packages", href: "#packages" },
    { label: "Process", href: "#process" },
  ],
  marqueeItems: [
    "Camera Shoot & Reels",
    "Video Editing",
    "Motion Graphics",
    "Graphic Designing",
    "Social Media Management",
    "Digital Marketing",
    "Meta Advertising",
    "Instagram Promotions",
    "Advertising Campaigns",
    "SEO & Growth",
  ],
  aboutPillars: [
    {
      number: "01",
      title: "Creative Approach",
      description:
        "Original visual concepts shaped around your brand voice, built to earn attention naturally instead of chasing short-lived gimmicks.",
    },
    {
      number: "02",
      title: "Brand Storytelling",
      description:
        "Every cut, caption, and frame follows a clear narrative that helps audiences understand who you are and why your offer matters.",
    },
    {
      number: "03",
      title: "Digital Presence",
      description:
        "Consistent visual standards across reels, feeds, and ad placements so your brand feels established wherever customers find you.",
    },
    {
      number: "04",
      title: "Content Strategy",
      description:
        "Structured content planning matched to how people watch, save, share, and inquire on modern social platforms.",
    },
    {
      number: "05",
      title: "Creative Production",
      description:
        "From camera shoots, showroom tours, and 3D motion sequences to promotional flyers, every asset is finished for impact.",
    },
    {
      number: "06",
      title: "Business Growth",
      description:
        "Creative direction aligned with lead generation, customer discovery, SEO, and measurable momentum across Meta and Instagram campaigns.",
    },
  ],
  services: [
    {
      number: "01",
      id: "video-editing",
      title: "Video Editing",
      description:
        "Crisp vertical reels, brand stories, and promotional edits built with tight pacing, dynamic captions, clean color balance, and audio rhythm.",
      highlights: ["Reels & Short-Form Edits", "Camera Shoot Finishing", "Kinetic Subtitles & Audio"],
      visual: "./thumbnails/vasuraj-boutique-story.jpg",
      visualAlt: "Editorial fashion storytelling video editing preview",
      visualType: "video",
      portfolioCategory: "Speaking Videos",
      inquiryTopic: "Video Editing",
    },
    {
      number: "02",
      id: "motion-graphics",
      title: "Motion Graphics",
      description:
        "Custom 2D and 3D motion sequences, animated typography, product visualizers, and signature logo reveals that elevate brand recall.",
      highlights: ["3D Brand Reels", "Typography Animation", "Logo Reveal Intros & Outros"],
      visual: "./thumbnails/vasuraj-3d-motion-reel.jpg",
      visualAlt: "Luxury 3D tailoring motion graphics preview",
      visualType: "video",
      portfolioCategory: "Motion Graphics",
      inquiryTopic: "Motion Graphics",
    },
    {
      number: "03",
      id: "graphic-designing",
      title: "Graphic Designing",
      description:
        "Editorial flyers, menu layouts, event posters, and social media creatives structured for clarity, balance, and instant visual stop.",
      highlights: ["Promotional Flyers & Menus", "Event & Casting Posters", "Social Media Key Visuals"],
      visual: "./thumbnails/iced-coffee-flyer.jpg",
      visualAlt: "Retro promotional iced coffee graphic design flyer",
      visualType: "graphic",
      portfolioCategory: "Graphic Design",
      inquiryTopic: "Graphic Designing",
    },
    {
      number: "04",
      id: "social-media-management",
      title: "Social Media Management",
      description:
        "End-to-end Instagram presence management covering content direction, visual grid cohesion, publishing cadence, and audience alignment.",
      highlights: ["Monthly Content Planning", "Visual Feed Consistency", "Reel & Post Publishing"],
      visual: "./thumbnails/himalaya-sarees-editorial.jpg",
      visualAlt: "Fashion social media content reel preview",
      visualType: "video",
      portfolioCategory: "Model Shoots",
      inquiryTopic: "Social Media Management",
    },
    {
      number: "05",
      id: "digital-marketing",
      title: "Digital Marketing",
      description:
        "Practical digital positioning including SEO, funnels, and campaign planning that connect creative assets with real buyer inquiries.",
      highlights: ["SEO & Visibility", "Brand Funnel Direction", "Creative Testing"],
      visual: "./thumbnails/rama-builds-showcase.jpg",
      visualAlt: "Real estate and construction digital marketing film preview",
      visualType: "video",
      portfolioCategory: "Speaking Videos",
      inquiryTopic: "Digital Marketing",
    },
    {
      number: "06",
      id: "meta-advertising",
      title: "Meta Advertising",
      description:
        "Targeted Meta ad campaigns pairing scroll-stopping video creatives with disciplined audience targeting and direct lead capture.",
      highlights: ["Lead Generation Ads", "Creative Hooks & Variations", "Campaign Optimization"],
      visual: "./thumbnails/trabilly-char-dham-yatra.jpg",
      visualAlt: "Trabilly Char Dham Yatra campaign preview",
      visualType: "video",
      portfolioCategory: "Featured Campaigns",
      inquiryTopic: "Meta Advertising",
    },
    {
      number: "07",
      id: "instagram-promotions",
      title: "Instagram Promotions",
      description:
        "Focused Instagram reel boosts and promotional creative suites designed to put local businesses, stores, and offers in front of buyers.",
      highlights: ["High-Retention Ad Reels", "Offer & Launch Creatives", "Local Reach Strategy"],
      visual: "./thumbnails/zs-designer-store-tour.jpg",
      visualAlt: "ZS Designer Studio showroom tour reel preview",
      visualType: "video",
      portfolioCategory: "Store Showcases",
      inquiryTopic: "Instagram Promotions",
    },
    {
      number: "08",
      id: "advertising-campaigns",
      title: "Advertising Campaigns",
      description:
        "Cohesive campaign packages combining concept, presenter scripts, multi-format video cuts, poster graphics, and paid rollout.",
      highlights: ["Concept & Script Direction", "Multi-Asset Campaign Suites", "Launch Execution"],
      visual: "./thumbnails/agariya-weddings-triyuginarayan.jpg",
      visualAlt: "Destination wedding advertising campaign video preview",
      visualType: "video",
      portfolioCategory: "Featured Campaigns",
      inquiryTopic: "Advertising Campaigns",
    },
  ] satisfies ServiceItem[],
  packages: [
    {
      id: "basic",
      name: "Basic Package",
      tag: "Starter Production",
      subtitle:
        "Professional camera shoot, crisp reels editing, and essential brand graphics to build a consistent presence.",
      priceAmount: "₹25,000",
      priceSuffix: "/ month",
      idealFor: "Local businesses, boutiques, creators & emerging brands",
      scopePoints: [
        "Professional camera shoot (reels & product/store footage)",
        "Video editing with smooth pacing, captions & color polish",
        "Essential graphic design creatives for posts & stories",
        "Brand-aligned visual consistency & social media basics",
        "Structured review round with crisp web-ready exports",
      ],
      ctaLabel: "Choose Basic — ₹25K",
    },
    {
      id: "growth",
      name: "Growth Package",
      tag: "Most Popular",
      subtitle:
        "Everything in Basic plus performance-driven Meta Ads, lead generation, and active campaign execution.",
      priceAmount: "₹60,000",
      priceSuffix: "/ month",
      featured: true,
      idealFor: "Growing retail stores, travel, real estate & service brands",
      scopePoints: [
        "Everything included in the ₹25,000 Basic Package",
        "Brand model included for on-camera reels & shoots",
        "Meta Ads & Instagram promotions setup and management",
        "Lead generation funnels & local/national audience targeting",
        "Dedicated advertising campaigns & creative hook testing",
      ],
      ctaLabel: "Choose Growth — ₹60K",
    },
    {
      id: "premium",
      name: "Premium Package",
      tag: "Full-Scale Growth",
      subtitle:
        "End-to-end digital domination combining flagship creative production, 3D motion, paid ads, and SEO.",
      priceAmount: "₹1,00,000",
      priceSuffix: "/ month",
      idealFor: "Established brands & ambitious launches scaling fast",
      scopePoints: [
        "Everything included in the ₹60,000 Growth Package",
        "Dedicated brand models for flagship shoots & campaigns",
        "SEO (Search Engine Optimization) & organic visibility strategy",
        "Complete digital marketing & 3D motion graphics reels",
        "Priority turnaround, full-funnel reporting & growth scaling",
      ],
      ctaLabel: "Choose Premium — ₹1L",
    },
  ] satisfies PackageTier[],
  builderServices: [
    {
      id: "camera-shoot",
      label: "Camera Shoot & Reels Production",
      shortDesc: "On-site camera shoot, lighting & raw reels capture",
      group: "Production",
      indicativePrice: 12000,
      defaultIncludedIn: ["basic", "growth", "premium"],
    },
    {
      id: "video-editing",
      label: "Video Editing",
      shortDesc: "Reels, talking-head edits, captions, sound & grading",
      group: "Production",
      indicativePrice: 8000,
      defaultIncludedIn: ["basic", "growth", "premium"],
    },
    {
      id: "graphic-design",
      label: "Graphic Designing",
      shortDesc: "Flyers, menus, event posters & social media creatives",
      group: "Production",
      indicativePrice: 5000,
      defaultIncludedIn: ["basic", "growth", "premium"],
    },
    {
      id: "brand-model",
      label: "Brand Model (On-Camera Shoot)",
      shortDesc: "Professional model for reels, outfits, product & brand shoots",
      group: "Production",
      indicativePrice: 8000,
      defaultIncludedIn: ["growth", "premium"],
    },
    {
      id: "motion-graphics",
      label: "Motion Graphics & 3D Reels",
      shortDesc: "Animated typography, 3D brand films & logo reveals",
      group: "Production",
      indicativePrice: 15000,
      defaultIncludedIn: ["premium"],
    },
    {
      id: "social-media",
      label: "Social Media Management",
      shortDesc: "Content calendar, grid styling & consistent publishing",
      group: "Growth",
      indicativePrice: 8000,
      defaultIncludedIn: ["growth", "premium"],
    },
    {
      id: "meta-ads",
      label: "Meta Advertising & Lead Gen",
      shortDesc: "Paid Meta Ads, audience targeting & lead funnels",
      group: "Growth",
      indicativePrice: 10000,
      defaultIncludedIn: ["growth", "premium"],
    },
    {
      id: "instagram-promo",
      label: "Instagram Promotions",
      shortDesc: "Focused reel boosts & local offer promotions",
      group: "Growth",
      indicativePrice: 5000,
      defaultIncludedIn: ["growth", "premium"],
    },
    {
      id: "ad-campaigns",
      label: "Advertising Campaigns",
      shortDesc: "Concept, scripting & multi-asset launch execution",
      group: "Strategy",
      indicativePrice: 4000,
      defaultIncludedIn: ["growth", "premium"],
    },
    {
      id: "digital-marketing",
      label: "Digital Marketing Strategy",
      shortDesc: "Full-funnel planning, positioning & creative testing",
      group: "Strategy",
      indicativePrice: 10000,
      defaultIncludedIn: ["premium"],
    },
    {
      id: "seo",
      label: "SEO & Organic Growth",
      shortDesc: "Search optimization, local SEO & visibility scaling",
      group: "Strategy",
      indicativePrice: 15000,
      defaultIncludedIn: ["premium"],
    },
  ] satisfies BuilderServiceOption[],
  process: [
    {
      step: "01",
      title: "Understanding Your Brand",
      description:
        "We learn your offer, target audience, visual tone, and goals so every decision starts from genuine business clarity.",
    },
    {
      step: "02",
      title: "Strategy & Planning",
      description:
        "We map out content angles, shoot plans, formats, and campaign structure before production begins.",
    },
    {
      step: "03",
      title: "Creative Production",
      description:
        "Our team shoots, edits, animates, and designs each asset with careful pacing, typography, sound balance, and brand polish.",
    },
    {
      step: "04",
      title: "Review & Refinements",
      description:
        "You review the drafts cleanly and we fine-tune timing, visuals, and copy until every detail hits the mark.",
    },
    {
      step: "05",
      title: "Final Delivery",
      description:
        "Approved videos and graphics are exported in crisp, platform-optimized formats ready for web, reels, and ads.",
    },
    {
      step: "06",
      title: "Growth & Optimization",
      description:
        "For active marketing campaigns, we refine creative angles, ads, and SEO to sustain reach and lead quality.",
    },
  ] satisfies ProcessStep[],
} as const;
