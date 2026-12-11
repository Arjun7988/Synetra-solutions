# SMS compliance (A2P 10DLC) changes

This file logs every change made to the Synetra Solutions website for A2P 10DLC SMS registration.

Nothing was deleted. Content is hidden with flags, and every rewritten sentence keeps its original text in the code as a `// 10DLC-ORIGINAL:` comment (or `{/* 10DLC-ORIGINAL: ... */}` in JSX). Search the code for `10DLC` to find every change.

## How to restore

1. **Hidden content.** Set the flag in `src/data/site.ts` to `true` and run `npm run build`.
2. **Rewritten text.** Replace the new text with the text in the `10DLC-ORIGINAL` comment next to it. The originals are also listed below.

| Flag (`src/data/site.ts`) | Default | What it controls |
|---|---|---|
| `showStaffing` | `false` | Staffing Solutions service (page, menus, footer, Home, /services, contact dropdown, industry pages) and the "IT Staffing" home slide |
| `showExecutiveSearch` | `false` | Executive Search service (same places) |
| `showPrivacyConsentBox` | `false` | The old "I agree to the Privacy Policy" checkbox on the contact form |
| `showSkilledTalentCard` | `false` | The "Skilled Talent" card under the home banner |

## 1. Flags

| File | Change |
|---|---|
| `src/data/site.ts` | Added `export const flags = { showStaffing, showExecutiveSearch, showPrivacyConsentBox, showSkilledTalentCard }`, all `false` |

## 2. Contact form (`src/components/ContactForm.tsx`, `src/app/contact/page.tsx`)

**Consent checkbox: hidden, code kept.** When `showConsentBox` (`flags.showPrivacyConsentBox`) is false, the box is not rendered, not validated, and `privacy-consent` is not sent. The original label was:

> I agree to the Privacy Policy and consent to Synetra Solutions contacting me about my enquiry. *

**SMS disclosure: added** directly above the Send button (text-sm, slate, leading-relaxed, no checkbox):

> By providing your phone number, you agree to receive a text message from Synetra Solutions. Message and data rates may apply. Message frequency varies. To stop receiving messages, reply 'STOP' at any time. For more information, reply 'HELP'. Privacy Policy & Terms and Conditions.

The company name comes from `site.name`. "Privacy Policy" links to `/privacy-policy/` and "Terms and Conditions" to `/terms-of-service/`; both are underlined and open in a new tab (`rel="noopener noreferrer"`).

**Success message: replaced by a modal.**

| | Text |
|---|---|
| Original (inline panel replacing the form) | Title "Thank you!", text "Your enquiry has been received. Our team will get back to you as soon as possible.", button "Send another message" |
| New (centred modal) | Title "Thank you!", text "Thank you for contacting Synetra Solutions, our team will get in touch with you shortly.", button "Close" |

The modal has a dark overlay, a white card and a green check. It uses `role="dialog"` and `aria-modal="true"`, moves focus to Close, and locks page scroll. It closes on Close, ESC or an overlay click. Closing resets the form and returns focus to the Send button. The old panel is kept unused as `InlineSuccessPanel` in the same file.

**Dropdown.** The service list now comes from the contact page as a prop (visible services only), so Staffing Solutions and Executive Search no longer appear. `public/__forms.html` needed no change: its `service` select has only a placeholder, and the `privacy-consent` field stays declared, which is harmless.

**SMS disclosure becomes an optional checkbox (follow-up change).** The standalone disclosure paragraph above the Send button was removed, and the same text is now the label of a checkbox in the same place, so it is shown once.

| | Before | After |
|---|---|---|
| Markup | `<p className="mt-5 text-sm leading-relaxed text-synetra-slate">` holding the disclosure, no checkbox | `<input type="checkbox" id="cf-sms-consent" name="sms-consent" value="yes">` plus `<label htmlFor="cf-sms-consent">` holding the same disclosure text and links |
| Default | (no checkbox) | Unticked, never pre-ticked |
| Required | (no checkbox) | Optional: no validation, the form sends either way |
| Sent to Netlify | nothing | `sms-consent` = `Yes` if ticked, `No` if not, in every enquiry |

The label text is unchanged: "By providing your phone number, you agree to receive a text message from Synetra Solutions. Message and data rates may apply. Message frequency varies. To stop receiving messages, reply 'STOP' at any time. For more information, reply 'HELP'. Privacy Policy & Terms and Conditions." Clicking the text toggles the box; clicking either link opens it in a new tab without toggling. Style: 18px box aligned to the first line, synetra-blue when ticked, a visible keyboard focus ring. The box is unticked again when the success popup closes.

`public/__forms.html` gets `<input name="sms-consent">` so Netlify stores the field. The old privacy checkbox (`flags.showPrivacyConsentBox: false`) is unchanged.

## 3. Hidden services: Staffing Solutions and Executive Search

| File | Change |
|---|---|
| `src/data/services.ts` | Added `hidden?: boolean` to `Service`. `staffing-solutions` has `hidden: !flags.showStaffing`, `executive-search` has `hidden: !flags.showExecutiveSearch`. All their content is unchanged. Added `visibleServices` and `findVisibleService(slug)`. `serviceHref` returns `/services/` for a hidden service. |
| `src/app/services/[slug]/page.tsx` | `generateStaticParams`, metadata, the page and "Other services" use visible services only, so the two pages are not built |
| `src/app/services/page.tsx` | Lists visible services only |
| `src/app/page.tsx` | Home service cards use `visibleServices` |
| `src/app/layout.tsx` + `src/components/Header.tsx` | The header dropdown and mobile drawer get their links as props from the layout (visible services only) |
| `src/components/Footer.tsx` | Footer Services column uses `visibleServices` |
| `src/app/industries/[slug]/page.tsx` | "Related services" and "How we help" skip hidden services. The data in `industries.ts` still lists `staffing-solutions`. |
| `src/data/slides.ts` (new) | Home slides moved here from `HeroSlider.tsx` (text unchanged). The "IT Staffing" slide has `hidden: !flags.showStaffing`. `HeroSlider` now takes `slides` as a prop. |

The hidden slide's text (kept in `slides.ts`):

> IT Staffing: "The right IT people, when you need them". "Skilled professionals for contract and full-time roles." Button: "Staffing Solutions" → /services/staffing-solutions/

**Why the props.** Client components ship every module they import to the browser. Header, ContactForm and HeroSlider now get only visible data as props, so the hidden services' text is not in the published JavaScript either.

## 4. Privacy Policy (`src/app/privacy-policy/page.tsx`)

| | Text |
|---|---|
| Original "Important" | Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. |
| New "Important" | Mobile information will not be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. |
| Added: first bullet of "Your Choices and Opting Out" | If you wish to be removed from receiving future communications, you can opt out by texting STOP or QUIT. |

## 5. Terms of Service (`src/app/terms-of-service/page.tsx`)

Added as the first paragraph of section 4, before the existing paragraph and bullets (nothing removed):

> By providing your phone number, you agree to receive a text message from Synetra Solutions. Message and data rates may apply. Message frequency varies. To stop receiving messages, reply 'STOP' at any time. For more information, reply 'HELP'.

## 6. Prohibited words: text rewrites

| File | Original | New |
|---|---|---|
| `src/data/site.ts` (tagline) | IT consulting, cloud, AI and technology talent. | IT consulting, cloud, AI and data solutions. |
| `src/data/site.ts` (stats) | 250+ Technology professionals placed | 250+ Technology projects delivered |
| `src/data/site.ts` (capabilities, not rendered anywhere) | 'Executive Search', 'Contract Staffing' | 'IT Strategy', 'Dedicated Project Teams' |
| `src/app/layout.tsx` (default title) | Synetra Solutions \| IT Consulting, Cloud, AI & Talent | Synetra Solutions \| IT Consulting, Cloud, AI & Data |
| `src/app/layout.tsx` (default description) | Synetra Solutions is an IT consulting partner for AI, cloud, data, IT project delivery and technology talent. | Synetra Solutions is an IT consulting partner for AI, cloud, data and IT project delivery. |
| `src/app/page.tsx` (Why us, "One partner") | Technology and staffing from one team. | Technology and delivery from one team. |
| `src/app/page.tsx` (About paragraph) | Synetra Solutions is an IT consulting company. We help businesses with AI, cloud, data and IT staffing, so they can focus on what they do best. | Synetra Solutions is an IT consulting company. We help businesses with AI, cloud, data and IT projects, so they can focus on what they do best. |
| `src/app/page.tsx` (About list) | IT staffing | IT project delivery |
| `src/app/about/page.tsx` (meta description) | Synetra Solutions partners with clients and job seekers to recruit the leaders of the future, from offices in Tampa, FL and Hyderabad, India. | Synetra Solutions partners with businesses to deliver practical IT solutions, from offices in Tampa, FL and Hyderabad, India. |
| `src/app/about/page.tsx` (banner title and h2) | Redefining Workforce Solutions | Redefining IT Solutions |
| `src/app/about/page.tsx` (paragraph) | At Synetra Solutions, a successful search is a partnership between a motivated and involved client, and experienced recruitment executives. We begin by listening, apply the knowledge we've gained to begin the research process, extract potential candidates, guide the interview process and then make sure the final negotiations run as smoothly as possible. | At Synetra Solutions, a successful project is a partnership between a motivated and involved client and an experienced consulting team. We begin by listening, apply the knowledge we've gained to research the options, design the right solution, guide delivery and then make sure the handover runs as smoothly as possible. |
| `src/app/about/page.tsx` (paragraph) | By doing what we do best, Synetra Solutions lets you concentrate on your business, while we recruit your leaders for the future. | By doing what we do best, Synetra Solutions lets you concentrate on your business, while we deliver the technology that moves it forward. |
| `src/app/about/page.tsx` (h2) | Serving Businesses & Job Seekers | Serving Businesses Across Industries |
| `src/app/about/page.tsx` (paragraph) | ...one of the industry's fastest growing staffing agencies. ... | ...one of the industry's fastest growing IT consulting firms. ... (rest unchanged) |
| `src/app/services/page.tsx` (meta description) | AI, cloud and infrastructure projects, data management, IT staffing and executive search from Synetra Solutions. | AI, cloud and infrastructure projects, data management and environmental data science from Synetra Solutions. |
| `src/app/services/page.tsx` (banner title) | Everything you need to plan, build and staff technology. | Everything you need to plan, build and run technology. |
| `src/app/services/page.tsx` (banner text) | Six connected service lines, one accountable partner. ... | Four connected service lines, one accountable partner. ... (the number now follows the count of visible services) |
| `src/app/contact/page.tsx` (meta description) | Talk to a Synetra consultant about AI, cloud, data, IT projects or technology talent. | Talk to a Synetra consultant about AI, cloud, data or IT projects. |
| `src/app/industries/page.tsx` (meta description) | IT consulting, cloud, AI and talent for financial services, consumer and retail, health care and life sciences, insurance and telecommunications. | IT consulting, cloud, AI and data solutions for financial services, consumer and retail, health care and life sciences, insurance and telecommunications. |
| `src/components/CTA.tsx` (default text) | Talk to a Synetra consultant about your goals. We will recommend the right mix of technology and talent. | Talk to a Synetra consultant about your goals. We will recommend the right mix of technology and expertise. |
| `src/data/industries.ts` (Financial Services overview) | Secure, compliant IT for banks, lenders, insurers and fintechs: modern core systems, fraud detection and specialist talent. | Secure, compliant IT for banks, lenders, insurers and fintechs: modern core systems, fraud detection and specialist expertise. |
| `src/data/industries.ts` (Consumer & Retail summary) | Data, AI and talent that help brands know their customers and move with demand. | Data, AI and IT expertise that help brands know their customers and move with demand. |
| `src/components/ServiceHighlight.tsx` (code comments only) | Staffing: side-by-side engagement models, middle one featured / Executive search: vertical timeline with week markers | Engagement models: side by side, middle one featured / Roadmap: vertical timeline with week markers |

## 7. Home: "Skilled Talent" card hidden (`src/app/page.tsx`)

The card has `hidden: !flags.showSkilledTalentCard`; its text is kept: "Skilled Talent" / "Qualified IT professionals, ready to start." With two cards visible, the row is centred at `max-w-4xl` in two equal columns. With three, it goes back to the original three columns.

## 8. Checks run

- `npm run build`: no errors. `out/services/` contains only ai-solutions, data-intelligence, environmental-data-science and project-solutions; `staffing-solutions` and `executive-search` are not built.
- Prohibited-word sweep of every HTML, TXT and JS file in `out/`: no matches. Two binary files (a JPG and a font file) match by chance on raw bytes; they contain no text.
- Source sweep: matches remain only inside the hidden services' data, the hidden slide and card, the flag names, and `10DLC-ORIGINAL` comments, all by design.
- Browser QA at 1280px and 375px: contact disclosure (exact text and links), modal (focus, ESC, overlay, Close, reset), menus, footer, Home, /services, an industry page, About, and both legal pages.
- In `npm run dev`, opening a hidden service URL shows a Next.js error (500), because export mode rejects slugs left out of `generateStaticParams`. In production the page doesn't exist, so the host serves its 404.
