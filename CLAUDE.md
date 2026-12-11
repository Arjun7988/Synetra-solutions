# CLAUDE.md

Guidance for Claude Code (and other contributors) working in this repository.
Current state, open issues and the change log live in [PROJECT_STATUS.md](PROJECT_STATUS.md). Update that file after any significant change.

## Project

Marketing website for **Synetra Solutions** (IT consulting, cloud, AI, data and technology staffing).
It is a fully static site: Next.js 14 App Router with `output: 'export'`, styled with Tailwind CSS, written in TypeScript. There is no backend, database, API route, CMS or environment variable.

- Repo: `https://github.com/Arjun7988/Synetra-solutions` (branch `main`)
- Hosting: Netlify, which builds from `netlify.toml`. The `out/` folder can also be uploaded to any static web host.

## Ground rules

1. **Preserve existing functionality and design.** Do not restyle, restructure or remove pages, sections or components unless asked. Keep the brand colours, fonts, layout and motion as they are.
2. **Never commit credentials or API keys.** The site needs none today. The contact form uses Netlify Forms, which needs no key. `.env*` is already gitignored.
3. **Never `git push` or deploy to Netlify without explicit approval from the owner.** Local commits are allowed only when asked. A push to `main` probably triggers a production deploy on Netlify, so treat every push as a deploy.
4. **Update `PROJECT_STATUS.md`** after significant changes (new pages, content overhauls, dependency upgrades, deploy or config changes).
5. Run `npm run build` before you call a change done. It type-checks and renders every page, so it catches most errors.

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install the exact dependency versions from `package-lock.json` (preferred over `npm install`) |
| `npm run dev` | Dev server at http://localhost:3000 with hot reload |
| `npm run build` | Type-check, then export the static site to `out/` |
| `npm start` | Serve `out/` locally with `npx serve` (run `build` first) |
| `npm run images` | Re-download the stock photos into `public/images/` (see `scripts/get-images.mjs`). This overwrites the existing files. |

There is no test suite and no lint configuration. `next build` runs the TypeScript check.

## Tech stack

| Package | Version | Notes |
|---|---|---|
| next | 14.2.15 (pinned) | App Router, static export. **Has a known security advisory, see PROJECT_STATUS.md** |
| react / react-dom | 18.3.1 | |
| typescript | 5.6.3 | `strict: true`, path alias `@/*` → `src/*` |
| tailwindcss | 3.4.14 | with postcss 8 and autoprefixer |
| lucide-react | 0.453.0 | all icons |
| @fontsource/inter, @fontsource/poppins | 5.x | self-hosted fonts, imported in `globals.css` |

Netlify builds with Node 20 (`netlify.toml`). The site was also verified to build locally on Node 22.

## Architecture

```
src/
  app/                       Routes (App Router). Pages are server components by default.
    layout.tsx               Root layout: Header, Footer, skip link, Organization JSON-LD, default metadata
    globals.css              Font imports, Tailwind layers, shared component classes, animations
    page.tsx                 Home
    about/  contact/         Static pages
    services/page.tsx        Services overview
    services/[slug]/page.tsx Service detail (generateStaticParams over services with `detail`)
    industries/page.tsx      Industries overview
    industries/[slug]/page.tsx Industry detail (generateStaticParams over industries with `detail`)
    privacy-policy/  terms-of-service/  Legal pages (client-supplied text: keep it word for word)
    not-found.tsx            404
  components/
    Header.tsx  (client)     Top info marquee, sticky header, desktop dropdowns, mobile drawer (menu links come as props from layout.tsx)
    Footer.tsx               4 equal columns (Services | Industries | Quick Links | Contact Us), then the bottom bar
    HeroSlider.tsx (client)  Home banner slider (slides prop from src/data/slides.ts, 6 s, pauses on hover)
    PageHero.tsx             Inner-page banner with breadcrumbs
    CTA.tsx                  Call-to-action band
    ContactForm.tsx (client) Netlify Forms contact form: field validation (blur, live after an error, on submit), honeypot, optional SMS consent checkbox (sms-consent: Yes/No),
                             success modal, POST to /__forms.html. Props: services (dropdown options), showConsentBox
    Counter.tsx (client)     Animated stat numbers
    Reveal.tsx (client)      Fade-in on scroll (IntersectionObserver)
    Brand.tsx                Logo, Icon map, PixelMarker, Eyebrow, Swoosh, PixelMosaic, CircuitLines,
                             linkedinLinkProps (spread onto every LinkedIn link: URL, new tab, rel, aria-label),
                             PhoneLink / phoneLinkProps (company phone: 775-SYNETRA + number, tel: link, aria-label),
                             AddressLink (the full US address as a Google Maps link, new tab; use it wherever the address appears)
    ServiceSections.tsx      Renderer for custom section layouts (shared by services and industries)
    ServiceHighlight.tsx     "Signature" section for standard service pages
    Legal.tsx                Layout pieces for the legal pages (body column, headings, lists, contact card)
  data/                      ALL site content lives here
    site.ts                  flags (10DLC show/hide switches), name, email, phone, address/addressText/indiaOffice, mapsUrl, LinkedIn, stats, capabilities, process steps
    services.ts              6 services (2 hidden) + types + visibleServices / findVisibleService / serviceHref / serviceImage helpers
    slides.ts                Home slider slides (allSlides, visibleSlides)
    industries.ts            5 industries + types + industryHref helper
public/
  brand/                     Logo PNGs (colour, white, on-white, icon)
  images/                    Stock photos (sources and licences in IMAGE-CREDITS.md)
  favicon.ico, apple-touch-icon.png, icon-512.png
scripts/get-images.mjs       Stock photo downloader
```

### Content model (data-driven pages)

- Pages read their content from `src/data/*.ts`. Change the text there, not in the JSX.
- A service or industry gets its own page only when it has a `detail` object. `generateStaticParams` filters on `detail`.
- Always link with `serviceHref(s)` or `industryHref(i)`. These return `/services/<slug>/` when `hasDetail` is true, or an anchor on the overview page (`/services/#<slug>`) when it isn't. Keep `hasDetail` and `detail` consistent: set both or neither.
- `detail` comes in two shapes:
  - **Standard**: fixed fields (`overview`, `offer`, `approach`, use cases, outcomes, optional `highlight`) rendered by the `[slug]` page plus `ServiceHighlight`.
  - **Custom**: `sections: ServiceSection[]` rendered by `ServiceSections`. Available layouts: `intro`, `cards`, `checklist`, `grid2`, `numbered`, `timeline`, `panelGrid`, `rows`, `statement`, `roadmap`, `featureCards`, `bigNumbers`, `flow`, `solutionBlocks`. Add a new layout to the `layout` union in `services.ts` and handle it in `ServiceSections.tsx`.
  - Optional `caseStudies`. `hideInNav` and `showIndustriesInNav` control the "On this page" sidebar.
- Icons are referenced by string keys (`'brain'`, `'shield'`, …) mapped in `Brand.tsx` → `ICONS`. Add new keys there. Unknown keys fall back to `Brain`.
- Service images default to `/images/service-<slug>.jpg` (`serviceImage`). Industries set `image`, plus optional `banner` and `detailImage`.

### Static export constraints

`next.config.js`: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`.

- No API routes, server actions, middleware, ISR, cookies or headers APIs, and no dynamic routes without `generateStaticParams`.
- Internal links end with a trailing slash (`/about/`, `/services/ai-solutions/`). Keep this convention.
- Images use plain `<img>` tags with files from `public/`. `next/image` optimisation is off.
- Anything that needs `window` or state must be a `'use client'` component. Keep pages as server components and push client logic into small components.

## Coding standards (as practised in the codebase)

- TypeScript strict mode. Types for content live next to the data (`Service`, `Industry`, `ServiceSection`, …).
- Import through the `@/` alias (`@/components/...`, `@/data/...`).
- Function components with a default export per component file (`Brand.tsx` and `ServiceSections.tsx` use named exports).
- Use Tailwind utility classes directly in the JSX, with dense one-line markup. Shared patterns are in `globals.css` `@layer components`: `container-site`, `eyebrow`, `btn`, `btn-primary`, `btn-outline`, `btn-white`, `btn-ghost-light`, `card`, `section-title`, `reveal`.
- Use the brand colour tokens (`synetra-navy`, `deep`, `blue`, `sky`, `mist`, `ink`, `slate`, `line`, `abyss`, `night`, `glow`, `paper`) and `bg-brand-gradient`. Avoid raw hex values in new code.
- Fonts: `font-display` (Poppins) for headings, `font-sans` (Inter) for body text.
- Accessibility: skip link, `aria-label`s on icon buttons, `aria-expanded` on toggles, `aria-hidden` on decorative SVGs and images, and `prefers-reduced-motion` handling for every animation. Keep these when editing.
- SEO: each page exports `metadata` (or `generateMetadata`). The root layout sets the title template `%s | Synetra Solutions`.
- Markers for content that still needs real client details: `// TODO: client`.
- Copy style: short, plain sentences.

## Deployment

`netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "out"
[build.environment]
  NODE_VERSION = "20"
[[headers]]  /images/*  →  Cache-Control: public, max-age=31536000, immutable
```

- Images are cached as immutable for a year. **When you replace a photo, give it a new file name** (and update the references), or returning visitors may keep seeing the old one.
- Everything under `public/` is published. Don't put private files there.
- Deploys happen only after the owner approves.

## Common tasks

- **Edit contact details**: `src/data/site.ts` only; never hard-code them in components. The phone is `phone` (775-796-3872), `phoneVanity` (775-SYNETRA), `phoneDisplay`, `phoneHref` (tel:) and `phoneSchema` (JSON-LD). Always render it with `PhoneLink` from `Brand.tsx` (variants `stack`, `inline`, `short`), or spread `phoneLinkProps` for custom links such as the CTA button. The US address is `site.address` (parts, used by JSON-LD and `mapsUrl`) plus `site.addressText` (the display line). Keep the two in sync. The India office is `site.indiaOffice`.
- **Add a service or industry page**: add the entry with `detail` and `hasDetail: true` in the data file, add its image(s) under `public/images/`, then run `npm run build`. Menus, footer and cards update automatically.
- **Change slider text**: `src/data/slides.ts`.
- **SMS compliance (A2P 10DLC)**: `flags` in `src/data/site.ts` hide Staffing Solutions, Executive Search, the staffing slide, the Skilled Talent card and the contact consent checkbox. Render services through `visibleServices` / `findVisibleService`, never the raw `services` list. Client components get only visible data as props, so hidden text stays out of the JS bundles. Don't reintroduce recruiting or staffing wording (staffing, recruit, hiring, talent, jobs, careers, candidates, placement, workforce, resume, leads) in visible content. Every change and its original text is logged in `CHANGES-10DLC.md`; originals are also in `10DLC-ORIGINAL` comments. Opening a hidden service URL under `npm run dev` gives a 500 (export mode); production simply has no page.
- **Contact form (Netlify Forms)**: `public/__forms.html` is the hidden copy Netlify detects at deploy time. Its field names must match `src/components/ContactForm.tsx` exactly, so add or rename a field in both. The form POSTs url-encoded data to `/__forms.html`. That only works on Netlify: under `npm run dev` it returns 405 and the form shows its error message. Form detection must be enabled in the Netlify UI. Submissions and notification emails are under Site → Forms.
