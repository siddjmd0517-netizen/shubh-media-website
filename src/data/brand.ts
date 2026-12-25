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
  priceLabel: string;
  featured?: boolean;
  idealFor: string;
  scopePoints: string[];
  ctaLabel: string;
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
    "Video Editing",
    "Motion Graphics",
    "Graphic Designing",
    "Social Media Management",
    "Digital Marketing",
    "Meta Advertising",
    "Instagram Promotions",
    "Advertising Campaigns",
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
        "From sharp vertical edits and 3D motion sequences to promotional flyers and showroom shoots, every asset is finished for impact.",
    },
    {
      number: "06",
      title: "Business Growth",
      description:
        "Creative direction aligned with lead generation, customer discovery, and measurable momentum across Meta and Instagram campaigns.",
    },
  ],
  services: [
    {
      number: "01",
      id: "video-editing",
      title: "Video Editing",
      description:
        "Crisp vertical reels, brand stories, and promotional edits built with tight pacing, dynamic captions, clean color balance, and audio rhythm.",
      highlights: ["Reels & Short-Form Edits", "Promotional Cuts", "Kinetic Subtitles & Audio"],
      visual: "./thumbnails/vasuraj-boutique-story.jpg",
      visualAlt: "Editorial fashion storytelling video editing preview",
      visualType: "video",
      portfolioCategory: "Promotional Videos",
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
      portfolioCategory: "Social Media Content",
      inquiryTopic: "Social Media Management",
    },
    {
      number: "05",
      id: "digital-marketing",
      title: "Digital Marketing",
      description:
        "Practical digital positioning that connects creative assets with the right audience segments to strengthen visibility and inquiries.",
      highlights: ["Brand Funnel Direction", "Audience Positioning", "Creative Testing"],
      visual: "./thumbnails/rama-builds-showcase.jpg",
      visualAlt: "Real estate and construction digital marketing film preview",
      visualType: "video",
      portfolioCategory: "Real Estate",
      inquiryTopic: "Digital Marketing",
    },
    {
      number: "06",
      id: "meta-advertising",
      title: "Meta Advertising",
      description:
        "Targeted Meta ad campaigns pairing scroll-stopping video creatives with disciplined audience targeting and direct lead capture.",
      highlights: ["Lead Generation Ads", "Creative Hooks & Variations", "Campaign Optimization"],
      visual: "./thumbnails/agariya-tours-char-dham.jpg",
      visualAlt: "Travel Meta advertising campaign video preview",
      visualType: "video",
      portfolioCategory: "Advertising Campaigns",
      inquiryTopic: "Meta Advertising",
    },
    {
      number: "07",
      id: "instagram-promotions",
      title: "Instagram Promotions",
      description:
        "Focused Instagram reel boosts and promotional creative suites designed to put local businesses, stores, and offers in front of buyers.",
      highlights: ["High-Retention Ad Reels", "Offer & Launch Creatives", "Local Reach Strategy"],
      visual: "./thumbnails/daily-outfit-flyer.jpg",
      visualAlt: "Daily outfit promotional flyer design for Instagram",
      visualType: "graphic",
      portfolioCategory: "Graphic Design",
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
      portfolioCategory: "Promotional Videos",
      inquiryTopic: "Advertising Campaigns",
    },
  ] satisfies ServiceItem[],
  packages: [
    {
      id: "basic",
      name: "Basic Package",
      tag: "Foundation",
      subtitle:
        "A focused starting tier for businesses building consistent, polished social media visuals.",
      priceLabel: "Custom Quote",
      idealFor: "Local businesses, creators, and emerging brands",
      scopePoints: [
        "Core short-form video editing & reel finishing",
        "Clean graphic design support for key posts & offers",
        "Consistent brand styling aligned to your identity",
        "Clear revision round before final web-ready delivery",
      ],
      ctaLabel: "Get a Custom Quote",
    },
    {
      id: "standard",
      name: "Standard Package",
      tag: "Most Requested",
      subtitle:
        "A balanced creative and marketing setup built for active brands ready to scale visibility and inquiries.",
      priceLabel: "Custom Quote",
      featured: true,
      idealFor: "Growing retail stores, travel, real estate & D2C brands",
      scopePoints: [
        "Structured reel editing & motion graphics integration",
        "Promotional graphic creatives & campaign posters",
        "Social media content planning & feed direction",
        "Meta Ads & Instagram promotion campaign setup",
        "Ongoing refinement based on audience engagement",
      ],
      ctaLabel: "Get a Custom Quote",
    },
    {
      id: "custom",
      name: "Custom Package",
      tag: "Tailored Scope",
      subtitle:
        "Built from the ground up for flagship launches, multi-property campaigns, and full creative retainers.",
      priceLabel: "Tailored Quote",
      idealFor: "Brands seeking dedicated production & full campaigns",
      scopePoints: [
        "Dedicated creative direction & script planning",
        "High-craft 3D motion reels & flagship brand films",
        "Multi-format advertising campaign deliverables",
        "Full-funnel Meta advertising & growth optimization",
        "Flexible monthly volume and priority turnaround",
      ],
      ctaLabel: "Get a Custom Quote",
    },
  ] satisfies PackageTier[],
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
        "We map out content angles, formats, visual references, and campaign structure before production begins.",
    },
    {
      step: "03",
      title: "Creative Production",
      description:
        "Our team edits, animates, and designs each asset with careful pacing, typography, sound balance, and brand polish.",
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
        "For active marketing campaigns, we refine creative angles and distribution to sustain reach and lead quality.",
    },
  ] satisfies ProcessStep[],
} as const;
