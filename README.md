# Arthur Cavalcanti (Stuepp) — Portfolio

[![Deploy Portfolio to GitHub Pages](https://github.com/Stuepp/portfolio/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Stuepp/portfolio/actions/workflows/deploy-pages.yml)

**Live:** [stuepp.github.io/portfolio](https://stuepp.github.io/portfolio/)

Personal software engineering portfolio built with **Next.js 16 (App Router)**, **TypeScript (`strict`)**, and **Tailwind CSS v4**.

## Highlights
- **Bilingual (`EN` / `PT-BR`)**: English default with instant client-side toggle to Brazilian Portuguese and `html[lang]` synchronization.
- **Brasilidade + Color-Blind Safe Design**: Light and Dark modes driven by `<meta name="color-scheme">` and CSS `light-dark()` with high WCAG AA/AAA contrast, blue ↔ gold luminance separation, Windows High Contrast (`forced-colors`) support, and zero color-only indicators.
- **Privacy-First Identity**: Stylized 3D clay avatar (16 KB `.webp`) instead of personal photos, sanitized public CV PDF without personal phone number, and accessible copy-email button.
- **Performance & SEO**: Prerendered static routes, `next/image` with `priority` + `fetchPriority="high"`, `next/font/google`, OpenGraph/Twitter metadata, `robots.txt`, and `sitemap.xml`.

## Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```
