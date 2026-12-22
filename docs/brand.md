# Brand

The rules for how the JUXT site looks. JUXT is part of Grid Dynamics: the site keeps JUXT's dark look and orange, and uses Grid Dynamics' font, casing and buttons. Words: [`CONTEXT.md`](../CONTEXT.md).

The style guide renders these rules from the real tokens and components, using [Astrobook](https://www.npmjs.com/package/astrobook). It is part of the site at `/style-guide`, both with `pnpm start` and in production. It is unlisted: anyone with the URL can open it, but no page links to it, and it is kept out of the sitemap and search engines.

Each brand component has its story next to it: `Button.astro` → `Button.stories.ts` in `src/components/brand/`. Astrobook passes story `args` as props and can't fill a `<slot>`, so a component that takes slot content also gets a small `…Story.astro` wrapper beside it (see `ButtonStory.astro`). Put each story on the dark surface with `decorators: canvas` from `src/style-guide/canvas.ts`. The colour, type, casing and spacing pages live in `src/style-guide/foundations/`.

## Building a page

Build from the brand components and tokens, never from copies or raw values:

- Components: `src/components/brand/` — `Button`, `SectionHeading`, `FooterHeading`, `LogoLockup`.
- Tokens: `tailwind.config.cjs` holds the colour roles, `font-brand`, the type sizes and the `brand:` variant. Values live there; this file says when to use each.
- The page is dark. Wrap content in `bg-surface-dark text-white font-brand`. The brand has no light theme, so leave out `dark:` variants.
- Layout: content width `mx-auto max-w-page px-6 brand:px-12`; each section `py-[88px] brand:py-[112px]`.

Legacy names still used by unmigrated pages: `juxt` (same orange as `accent`), `Clickable` (replaced by `Button variant='outline'`), Inter (replaced by Fira Sans). New code uses the brand names.

## Colour roles

| Token | Use for |
|---|---|
| `accent` | Buttons, links, highlights, the footer heading underline. The only highlight colour. |
| `surface-dark` | Page background. |
| `surface-darker` | Alternate sections and panels on black. |
| `surface-mid` | Borders, dividers, secondary surfaces. |
| `ink` | Raised panels and cards on black. |
| `muted` | Secondary text: captions, labels, "part of" in the Logo lockup. |

Body text is `text-white`.

## Type

Font: Fira Sans via `font-brand`.

Sizes come in pairs: the small size by default, the large size above 1000px wide through the `brand:` variant. Always write both. The sizes and the single jump at 1000px are copied from Grid Dynamics' live site; if theirs change, follow them rather than tuning ours.

| Element | Classes |
|---|---|
| Main headline (one per page, `h1`) | `text-headline brand:text-headline-lg` |
| Section heading | `<SectionHeading>` |
| Sub-heading | `text-subheading brand:text-subheading-lg` |
| Lead paragraph under a headline | `text-lead brand:text-lead-lg` |
| Body | `text-body brand:text-body-lg` |
| Nav link | `text-nav` |

Each size sets its own weight. Add `block` to any `h1`–`h6` you style by hand: `public/styles/tailwind.css` makes every heading `display: flex`, which splits inline bold or links apart. The brand components already do this.

## Casing

- Headings, sub-headings, nav links, blog titles: sentence case. ("Engineering for regulated industries", "Case studies".)
- Buttons and footer headings: UPPERCASE. The components apply it; write the label in sentence case in the source.
- Job titles: exactly as written ("Senior Kotlin Engineer").
- Bold key words appear only in landing-page section headings, marked with `<strong>` inside `<SectionHeading>`. Titles and other headings stay one weight.

## Buttons

`<Button>` renders a link when given `href`, otherwise a `<button>`.

- `variant='primary'` (default): the main action in a section. One per section.
- `variant='outline'`: secondary actions, and lists of links such as "Read more".

`showHover` exists only so the style guide can show the hover state; leave it off on real pages. Known gap: white-on-orange hover text is about 2.3:1, below WCAG AA contrast. It's kept to match JUXT's existing hover; revisit if the brand changes further.

## Logo lockup

"JUXT part of [Grid Dynamics logo]", replacing the old logo with "A Grid Dynamics company" drawn in (`public/images/logo.svg`). Use `LogoLockup` (`src/components/brand/`), which holds its sizes and links. The footer uses it; the navbar still shows the old logo until it is changed.

- Full size: JUXT logo 28px high, "part of" 13px in `muted`, Grid Dynamics logo 24px high; about 300px wide. In a narrower space the whole lockup shrinks in proportion, but "part of" never goes below 11px.
- Two links: the JUXT logo goes to the home page, the Grid Dynamics logo to griddynamics.com in a new tab. "part of" is plain text, with no dot or other separator before it.
- On black or `surface-darker` only. The Grid Dynamics logo is never larger than the JUXT logo, and neither is recoloured.
- Keep its proportions; give it clear space of at least half the height of the JUXT logo.
- Google job listings keep the existing square logo with "A Grid Dynamics company" (`public/images/logo-square.svg`).
- The XT24 event pages keep the old logo, footer included, as a record of a past event: pass `oldLogo` to `Layout`. The consultation and technology roundtable pages also keep it for now.
- The Grid Dynamics artwork is its own file, `public/images/grid-dynamics/logo-on-dark.svg`. Crop any empty margin from a replacement, or it renders smaller.

## Footer headings

`<FooterHeading>` over each group of footer links.

## Changing the brand

Change the token or component, then check the style guide (`/style-guide`) and update this file if a rule changed.
