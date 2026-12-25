# SHUBH MEDIA — Official Agency Website

Official creative and digital marketing agency website for **SHUBH MEDIA** (*Content | Growth | Results*).

## Highlights
- **Monochrome Editorial Aesthetic** built with React 19, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.
- **Zero-Autoplay Portfolio Showcase** featuring 6 web-optimized H.264/AAC MP4 vertical films (fast-start streaming) and 4 high-resolution graphic design flyers across 6 working filter categories:
  - Real Estate
  - Motion Graphics
  - Advertising Campaigns
  - Promotional Videos
  - Social Media Content
  - Graphic Design
- **Custom Cinema Lightbox** with play/pause, seek scrub bar, volume/mute, fullscreen, keyboard shortcuts (`Esc`, `Space`, arrow keys), and automatic reset on close.
- **Verified Contact**: `+91 93352 44083` (Call & WhatsApp Brief Composer) and Instagram [@shubhmedia.official_](https://www.instagram.com/shubhmedia.official_/).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Deployment
- **GitHub Pages**: Automatically builds and deploys from `main` via `.github/workflows/deploy.yml`.
- **Netlify**: Pre-configured via `netlify.toml` (`npm run build`, publish `dist`, immutable caching + byte-range headers for MP4 streaming).
