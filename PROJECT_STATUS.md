# Project status: Synetra Solutions website

_Last updated: 2026-12-11, on `main`_

Update this file after significant changes (see [CLAUDE.md](CLAUDE.md)).

## Summary

The static Next.js 14 marketing site is complete for 7 core pages, with detail pages for 4 visible services (Staffing Solutions and Executive Search are hidden for SMS compliance, see [CHANGES-10DLC.md](CHANGES-10DLC.md)) and 3 of the 5 industries. On 2026-12-10 a clean `npm ci` and `npm run build` succeeded: 17 static pages, no type errors. A Netlify config is in place.

## Verified environment (2026-12-10)

| Check | Result |
|---|---|
| Git remote | `origin` → `https://github.com/Arjun7988/Synetra-solutions.git` |
| GitHub auth | `gh` logged in as `Arjun7988` (HTTPS, `repo` scope). `git ls-remote` works |
| Sync | Local `main` = `origin/main` = `5bee883`. Working tree clean |
| Local toolchain | Node 22.11.0, npm 10.9.0 (Netlify uses Node 20) |
| Build | `npm ci` + `npm run build` pass, output in `out/` |
| Secrets scan | No API keys, tokens or `process.env` usage in the repo |
| Netlify | `netlify.toml` present. Site linkage and deploy status are not visible from the repo |

## Pages and features

| Route | Status |
|---|---|
| `/` Home | Done: hero slider (3 slides), feature boxes, about, services, industries, stats counter, process steps, CTA |
| `/about/` | Done |
| `/contact/` | Done. Netlify Forms form (`contact`) with full field validation, honeypot, an optional SMS consent checkbox above the button (sent as `sms-consent` Yes/No) and a "Thank you!" modal on success (consent checkbox hidden by flag). **Real submissions can only be tested on the live site** |
| `/services/` | Done, overview of the 4 visible services |
| `/services/<slug>/` | 4 built: ai-solutions, project-solutions, data-intelligence, environmental-data-science. staffing-solutions and executive-search are hidden by `flags` in `site.ts` (content kept, pages not built) |
| `/industries/` | Done, overview of 5 industries |
| `/industries/<slug>/` | 3 built: financial-services, consumer-retail, healthcare-life-sciences. **Insurance and Telecommunications have no detail page** (they link to anchors on `/industries/`) |
| `/privacy-policy/` | Done. Client-supplied text, linked in the footer bottom bar (not in the navbar) |
| `/terms-of-service/` | Done. Client-supplied text (includes SMS terms), linked in the footer bottom bar |
| 404 | Done |

Site-wide features: sticky header with dropdowns, mobile drawer (with address, phone, email and LinkedIn), top info-bar marquee on all screen sizes (phone, email, full US address, Hyderabad, E-Verify badge) with a LinkedIn icon fixed at the right end, 4-column footer, Organization JSON-LD with PostalAddress, per-page metadata, reveal-on-scroll animations, reduced-motion support, skip link. The full US address appears everywhere as the same Google Maps link.

## Open items

### Needs client input
- [ ] SMS compliance (10DLC): confirm the new "250+ Technology projects delivered" stat (was "professionals placed") and the rewritten About text. Terms section 4 now opens with two similar SMS consent sentences (the new required one and the existing one); keep both or trim one.
- [ ] Home stats (`10+`, `250+`, `3`) are placeholders marked `TODO: client` (`src/data/site.ts`). Also, "3 core industries" no longer matches the 5 industries listed.
- [ ] E-Verify badge is a text and icon placeholder until there's an approved official logo (`src/components/Header.tsx`).
- [ ] Content for Insurance and Telecommunications detail pages.

### Technical, recommended (none done yet, all need approval)
- [ ] **Security:** `next@14.2.15` is flagged as deprecated with a security vulnerability (npm warning, see the Next.js security update of 2025-12-11). Upgrade to the latest patched 14.2.x release and re-test. The site is a static export, which limits exposure, but the upgrade is still advised.
- [ ] **Public zip:** `public/synetra-website-preview.zip` (~880 KB) is an old source-code snapshot from Nov 18. Nothing links to it, but everything in `public/` is deployed, so it is downloadable from the live site. Consider removing it.
- [ ] Netlify Forms: confirm form detection is enabled, check that the `contact` form appears after the first deploy, set up the notification email, and send one real test from the live site.
- [ ] Stale docs: `README.md` still describes the early preview (only `ai-solutions` and `financial-services` detail pages, "3 industries", placeholder images). `PREVIEW.md` mentions Sora headings and "no stock imagery", which no longer applies (the site uses Poppins and stock photos). Update or archive both.
- [ ] Netlify caches `/images/*` as immutable for 1 year. Rename images when you replace them.
- [ ] No ESLint config and no tests. Only the TypeScript check runs at build time.

## Change log

| Date | Commit | Change |
|---|---|---|
| 2026-12-11 | (uncommitted) | Contact form: the SMS disclosure is now the label of an optional, unticked checkbox (`sms-consent`, sent as Yes/No with every enquiry; links open without toggling it). Old standalone paragraph removed; `sms-consent` added to `public/__forms.html`. Logged in `CHANGES-10DLC.md`. Tested ticked and unticked at 1280 and 375px; build passes |
| 2026-12-11 | 369957e | SMS compliance (A2P 10DLC), full log in `CHANGES-10DLC.md`. New `flags` in `site.ts` (all false): Staffing Solutions and Executive Search hidden everywhere (menus, footer, Home, /services, contact dropdown, industry pages, pages not built), the staffing home slide (slides moved to `src/data/slides.ts`), the Skilled Talent card (2 cards centred) and the contact consent checkbox. Contact form: SMS disclosure with Privacy/Terms links above the button; success is now a centred modal (dialog, focus, ESC, overlay, resets the form). Privacy Policy "Important" text updated and an opt-out bullet added; Terms section 4 gets the SMS consent sentence. Recruiting/staffing wording rewritten site-wide (originals kept as `10DLC-ORIGINAL` comments). Header, ContactForm and HeroSlider now take data as props so hidden content stays out of the JS bundles. Tested at 1280 and 375px; build passes |
| 2026-12-10 | 86b06dd | Response-time wording is now "as soon as possible" everywhere: contact form success message, Contact page intro, Home CTA (all previously "within one business day"). Build passes |
| 2026-12-10 | f63a8b6 | Phone changed everywhere to 775-SYNETRA (775-796-3872), `tel:+17757963872`. New `PhoneLink` component and `phoneLinkProps` (`Brand.tsx`): vanity semibold navy, number slate (second line on mobile in cards), aria-label "Call Synetra Solutions at 775-796-3872". Top bar shows only 775-SYNETRA on mobile; CTA button reads "Call 775-SYNETRA"; JSON-LD telephone +1-775-796-3872. Contact form placeholder changed to (555) 123-4567. No trace of the old number left. Tested at 1280 and 375px; build passes |
| 2026-12-10 | 774281a | Address and email from `site.ts` everywhere (`addressText`, `indiaOffice`, `mapsUrl`; `locations`, `addressLine` and `legalUpdated` removed). The full address is a Google Maps link (new tab) in the top bar, drawer, footer, Contact, About and legal contact cards. JSON-LD gets a PostalAddress (`US`) and `sameAs` LinkedIn. Privacy Policy: Effective Date removed and the first "Changes" bullet replaced. Footer: logo and description removed; 4 equal columns (lg), 2×2 (sm), 1 column (mobile); Quick Links include the legal pages. Tested at 1280, 768 and 375px; build passes |
| 2026-12-10 | 84400c2 | Contact form rebuilt on Netlify Forms: `public/__forms.html` detection form; validation for name, email, phone (auto-formats 10 digits), company, service (+ Other), message (20–1000 chars, live counter) and privacy consent; on-blur and live re-validation, red/green borders, aria-invalid/aria-describedby, focus moves to the first invalid field; honeypot; sending spinner with double-submit guard; success and error states. `?service=` pre-select kept. Every rule tested in dev (submission mocked) at 1280 and 375px; build passes |
| 2026-12-10 | bfcc2d9 | Real LinkedIn URL in `site.linkedin`. All LinkedIn links use `linkedinLinkProps` (`Brand.tsx`): new tab, `noopener noreferrer`, aria-label "Synetra Solutions on LinkedIn". Top bar icon shows on mobile (26px circle, 14px glyph) fixed at the right, with the marquee fading out before it. Icon added to the mobile drawer (with phone and email). Footer icon moved under the contact details. Effective Date removed from Terms of Service (still on Privacy Policy). Tested at 375px; build passes |
| 2026-12-10 | a8001ba | Added Privacy Policy and Terms of Service pages (shared `components/Legal.tsx`). Added `site.address`, `site.legalUpdated` and `addressLine` to `site.ts`. Footer bottom bar now has the legal links (centred and stacked below `lg`). There is no sitemap in the project. Build passes (19 pages), tested at 1280 and 375px |
| 2026-12-10 | e8eee84 | Top info bar now shows on mobile. Under `md` it is 34px tall with `text-xs`, 14px icons, a 20s loop and `gap-10`, and the LinkedIn icon is hidden. Desktop is unchanged (40px, 38s, `gap-16`). With reduced motion it shows one static set that scrolls sideways (scrollbar hidden). Tested at 375, 414 and 768px plus reduced motion; build passes |
| 2026-12-10 | 5ecab28 | Added `CLAUDE.md` and `PROJECT_STATUS.md` after a full repo review. No application code changed |
| 2026-12-08 | 5bee883 | Phone number added site-wide (since replaced by 775-SYNETRA) |
| 2026-12-07 | 3151197 | Netlify config added |
| 2026-12-07 | c1996df | Industries: finance and retail banners and overview images, Insurance and Telecom added, shorter cards, top-bar marquee |
| 2026-12-04 | a450bfb | Client content, locations, logo update, fixes |
| 2026-12-02 | 00d0dc4 | Simpler Home and About content |
| 2026-11-30 | 2dcd60b | Full services and industries content, new logo, light theme, contact fix |
| 2026-11-21 | 708f912 | v3: corporate design, banner slider, stock photos |
| 2026-11-19 | a19cf59 | v2: motion-first redesign, nav order |
| 2026-11-17 | b4774cc / bbb9b5e | Initial commit |
