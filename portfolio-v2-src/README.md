# portfolio-v2-src — «موقع الفنان» (Arabic RTL portfolio, v2)

Editable source for the preview served at
https://abdulrahman-pro.github.io/portfolio/portfolio-v2/

The built output of this project is committed separately under `/portfolio-v2/` at the
repository root. Nothing here is served as a page; this folder is the source only.

## Stack
Vite 5 + React 18 + TypeScript + Tailwind CSS 3 + framer-motion + lucide-react.
Fonts: Tajawal (300/500/700/800/900), self-hosted woff2 under `public/fonts/`.
No CDN, no external image hosts.

## Develop
    npm install
    npm run dev

## Build and deploy
    npm run build            # writes dist/
    rsync -a --delete dist/ ../portfolio-v2/   # then commit and push

`vite.config.ts` sets `base: '/portfolio/portfolio-v2/'` because the site is served from a
subfolder of the GitHub Pages repo. Change it if the preview ever moves.

## Layout
    index.html                  document shell, lang="ar" dir="rtl", title, favicon links
    src/main.tsx                React entry
    src/App.tsx                 section order: Hero, Marquee, About, Services, Projects, Contact
    src/index.css               @font-face for Tajawal, base styles, RTL helpers
    src/lib/data.ts             project data: titles, categories, durations, still/video paths
    src/components/Hero.tsx     nav + gradient name + tagline + contact pill + magnetic portrait
    src/components/Marquee.tsx  two scroll-driven rows of 420x270 stills
    src/components/About.tsx    corner stills, gradient heading, word-reveal paragraph
    src/components/Services.tsx white rounded sheet with the numbered service rows
    src/components/Projects.tsx dark sticky stacking cards + video player overlay
    src/components/Contact.tsx  phone, email, WhatsApp, CV links
    src/components/ui/          Magnet, FadeIn, AnimatedText, GradientPill, GhostButton

## Content and assets
- Project titles and metadata live in `src/lib/data.ts`; the hero, about, services and
  contact copy sits inline at the top of each component in `src/components/`.
- `public/portrait.png` is the cut-out of Abdulrahman on a transparent background
  (segmentation only, no retouching, edges de-fringed against the yellow backdrop).
- `public/logo.webp` is the «موقع الفنان» brand mark, unstretched and unaltered;
  `public/favicon.png` and `public/apple-touch-icon.png` are a square crop of its emblem.
- `public/marquee/m01..m21.webp` are 420x270 stills pulled from his four work videos.
- `public/work/w{1..4}-{a,b,tall}.webp` are the project card stills.
- `public/video/work-1..4.mp4` are the four work videos served on demand from the player.

## Arabic notes (do not regress these)
- Never split Arabic text per character for reveal animations: separated letters lose their
  joins and read as broken words. `AnimatedText` reveals word by word for that reason.
- Arabic display headings need a taller line-height (about 1.16) and a smaller viewport
  width than Latin to avoid clipping the descenders and the hamza marks.
- Keep `dir="rtl"` on the document; the layout uses logical properties and RTL-aware flex.
