# Accessibility report: deploy preview 326

- **Site:** https://deploy-preview-326--juxt-website.netlify.app/
- **Date:** 24 December 2026
- **Source:** PR 326, branch `feat/plan-2` (branch head when checked: `13ca5e8b`)
- **Standard:** WCAG 2.2, levels A and AA
- **Per-page results:** `pages.csv`, next to this file

## Verdict

The site does not meet WCAG 2.2 AA. 267 of 321 sitemap pages fail at least one automated WCAG rule. The manual findings below (mobile menu, form autocomplete) affect shared components, so they apply more widely than that. Most failures come from a few templates and components, so a small number of fixes clears most of them.

## Coverage and limits

| Check | Scope |
|---|---|
| axe-core, WCAG A/AA and best practices, 1280px and 390px, light theme | All 321 sitemap pages, plus `/404` and `/style-guide/` (both unlisted) |
| Colour contrast, dark theme, 1280px | All 321 sitemap pages |
| Reflow at 320px | All 321 sitemap pages |
| Keyboard tabbing | `/`, `/blog/`, `/contact/`, `/blog/aero/` |
| Mobile menu, reduced motion, form attributes | Spot checks |

**Not tested:** screen readers (VoiceOver, NVDA), form submission and error messages (to avoid sending real enquiries), 200% text zoom, text spacing overrides, caption quality on videos, and whether alt text that looks reasonable is accurate. Text over images or gradients could not be measured automatically (flagged on 311 pages for manual review). Automated tools find only part of all WCAG problems.

## Fix first

### 1. Low contrast text (1.4.3, AA): 254 pages light theme, 59 pages dark theme

| Where | Colours | Ratio (needs 4.5) | Pages |
|---|---|---|---|
| Blog post date, `BlogPost.astro:221` | `#f4901d` on `#f9fafb` | 2.26 | 241 |
| Code block strings | `#f4901d` on white | 2.37 | 66 |
| Code block keywords and functions | `#d97706` on white | 3.18 | 64 |
| Code block comments | `#9ca3af` on white | 2.53 | 37 |
| Code block comments, dark theme | `#6b7280` on `#0b0e14` | 3.99 | 38 |
| Figure captions with `opacity:0.7` | grey on off-white / dark | 2.66 / 4.05 | 7 |
| AI Radar quadrant banners | white on orange, red, teal | 3.01 to 4.29 | 3 |
| Orange buttons and notices on XT pages | white and `#f4901d` | 2.37 | several |

**Fix:** `docs/brand.md` already says `accent` text is too faint on white. Do not use it for the date. `accent-dark` (`#AD6310`) passes on white (about 4.6) but not on `#f9fafb` (about 4.4), so use neutral text or a slightly darker shade there. Darken the light code theme tokens and lighten the dark comment token.

### 2. Mobile menu (2.4.3 and 2.4.7 A/AA, 4.1.2 A): every page using the main navbar

- With the menu closed, its links still take keyboard focus. They are clipped by `max-h-0`, so focus disappears for nine tab stops.
- `aria-expanded` is hard-coded to `false` (`Navbar.tsx:74`), so screen readers never hear that the menu opened.
- Escape does not close the menu (good practice, not a strict failure).

**Fix:** set `aria-expanded={isMenuOpen}`, and add `invisible` or `inert` to the panel when closed.

### 3. Empty heading-anchor links (2.4.4, 4.1.2 A): about 92 pages

The heading anchors are meant to be hidden, but `ariaHidden: true` (`astro.config.ts:151`) renders as `aria-hidden=""`, which does not hide them. Screen readers announce an unnamed link at headings.

**Fix:** `ariaHidden: 'true'`. This one-line change also clears the related invalid-ARIA warnings.

### 4. Alt text reading "image" (1.1.1, A): 281 pages

axe passes these because the attribute is not empty. They appear in `BlogPost.astro:287`, `BlogPostClojureIn.astro:244`, `CaseStudy.astro:55`, `TalkToUs.astro:17` and many `<Image alt='image'>` uses in blog MDX.

**Fix:** use `alt=''` for decorative images and describe the informative ones.

### 5. Sideways scrolling at 320px (1.4.10, AA): 279 pages

The blog card has a fixed `w-96` (384px), in `BlogCard.tsx:43`.

**Fix:** let the card and its wrapper shrink (`w-full max-w-96`). Simulating this in the browser cleared 251 of the 279 pages. The other 28 have their own causes: the `clojure-in-*` posts (24px), wide content in `atomic-architecture-webinar` (256px), `babashka` (163px), `mutable-deftypes` (127px), `http-and-lambda` (62px), and smaller overflows on `/meridian/` and `/radar/`.

### 6. Endless rotation (2.2.2, A): `/` and `/methodology/`

The `animate-[spin_100s_linear_infinite]` images never stop, have no pause control and ignore reduced-motion settings.

**Fix:** `motion-safe:animate-[...]` respects the system setting. To meet 2.2.2 fully, also add a pause control or stop the animation within 5 seconds.

### 7. No autocomplete on personal fields (1.3.5, AA)

The home enquiry form (name, email), the contact form (first name, last name, email, company, job title, country) and the newsletter email field have no `autocomplete` value.

**Fix:** add `name`, `given-name`, `family-name`, `email`, `organization`, `organization-title`, `country-name`.

## Single-page problems

| Page | Problem | WCAG |
|---|---|---|
| `/blog/clojurescript-form-library/` | Embedded demo inputs and selects have no labels; linked image has no alt | 1.1.1, 4.1.2 |
| `/xt24-guide/` | Exported Google Doc: no page title, no `lang`, no `h1`, empty headings, small link targets | 2.4.2, 3.1.1, 2.5.8 |
| `/ai-radar/` | A link in the radar graphic has no name | 2.4.4 |
| `/blog/clojure-in-treasury-prime/` | Empty `mailto:` link | 2.4.4 |
| `/blog/juxt-moves-to-new-office/` | Empty category link | 2.4.4 |
| `/blog/advanced-clerk-usage/` | Self-hosted video has no captions track (check whether it has speech) | 1.2.1 or 1.2.2 |
| `/blog/a-bug-on-the-dark-side-of-the-moon/`, `/blog/the-cost-of-being-helpful/` | Scrollable blocks cannot be reached by keyboard in every browser | 2.1.1 |
| `/`, `/methodology/` | Both titled just "JUXT"; `/methodology/` needs its own | 2.4.2 |
| `/style-guide/` (unlisted) | A control has no accessible name | 4.1.2 |

## Third party: YouTube embeds (about 90 pages)

axe reports unnamed buttons and invalid ARIA inside YouTube's player. These cannot be fixed here and are left out of the page counts above. A click-to-load facade would avoid them until the video is played. Give each embed a title naming its video; five pages repeat "YouTube video player".

## Best practice (not WCAG failures)

- The newsletter block and footer links sit outside any landmark (319 pages).
- There is no "skip to content" link.
- Nine pages lack a `main` landmark, including `/blog/`.
- The blog search box is labelled only by its placeholder.

## Found along the way (not accessibility)

`/clojure-in/` links to four pages that return 404, with a doubled path (`/blog//blog/...`): `ryan-robitaille-podcast`, `plain-clojure-lambda`, `uri-templates` and `common-lisp-in-modern-world`.

## Suggested order

1. Heading anchors, `aria-expanded` and closed-menu focus, blog card width, date colour. These are small changes with the widest effect.
2. Code theme colours, form autocomplete, motion.
3. Alt text, then the single-page problems.
