# Portfolio Engineering & Design Rules (`Stuepp/portfolio`)

These guidelines apply to all code, assets, and content in this repository.

## 1. Language, Tone & i18n
- **UI Language**: **English (`en`)** is the primary/default language, with a full client-side toggle to **Brazilian Portuguese (`pt-BR`)**.
- **No Hardcoded UI Strings**: All visible text, `aria-label`s, and `alt` descriptions must live in `src/data/` (`i18n.ts`, `profile.ts`, `projects.ts`, `experience.ts`).
- **Tone**: Concise, natural, and direct with a subtle Brazilian identity (Florianópolis, chimarrão), without clichés or oversharing.
- **Code & Commits**: Code identifiers, types, comments, and commits in English using Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`).

## 2. Privacy (Low-Profile)
- **Zero Personal Photos**: Never add real personal photos to `public/` or anywhere in the repository. Only the stylized 3D clay avatar represents Arthur.
- **Zero Phone Number or Home Address**: Never include personal phone numbers or residential addresses in code, metadata, or the downloadable public CV (`/cv-arthur-cavalcanti.pdf`).
- **Public Contact**: Only expose `arthurh.c@hotmail.com` (via accessible copy-email button) and verified public profiles (GitHub, LinkedIn, Duolingo English Test, ORCID).

## 3. Design System, Brasilidade & Visual Accessibility
- **Mobile-First Responsive**: Test and verify at `375px`, `768px`, and `1440px+` with zero horizontal overflow.
- **Light & Dark Mode**: Respect `prefers-color-scheme` by default using `<meta name="color-scheme" content="light dark">` + CSS `color-scheme` and `light-dark()`, with an accessible manual toggle and FOUC-free persistence.
- **Color-Blind Safe Brazilian Palette**:
  - Inspired by deep cobalt blue, warm amber gold, and emerald green, calibrated for luminance contrast across Protanopia, Deuteranopia, Tritanopia, and Achromatopsia.
  - Minimum contrast **WCAG AA** (≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI components), aiming for **AAA (≥ 7:1)** on primary body text.
  - **Never rely on color alone** to convey links, active states, status, or focus — always combine color with underlines, icons, borders, or typography weight.
  - Support Windows High Contrast (`@media (forced-colors: active)`).
- **Motion**: Respect `@media (prefers-reduced-motion: reduce)` for all transitions and micro-interactions.

## 4. Code Quality & Semantics
- **TypeScript Strict**: `strict: true` — avoid `any`.
- **Data vs. Presentation**: Keep typed portfolio content strictly in `src/data/*.ts` and UI components in `src/components/*.tsx`.
- **Semantic HTML**: Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, a single `<h1>` per page, sequential heading levels, skip-to-content link, descriptive `alt` attributes, and high-contrast `:focus-visible` outlines.
- **Cleanliness**: Zero dead links (`href="#"`), zero commented-out dead code, zero raw `class=` in JSX.

## 5. Performance & SEO
- Use `next/image` with `priority` / `fetchPriority="high"` and explicit dimensions on the Hero 3D avatar (`.webp`, < 100 KB, CLS = 0).
- Maintain complete `metadata` (`title`, `description`, `openGraph`, `twitter`), `favicon`, `robots.ts`, and `sitemap.ts`.
- Every milestone must pass `npm run lint` and `npm run build` with zero errors.
