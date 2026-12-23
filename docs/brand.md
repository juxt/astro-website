# Brand

The rules for how the JUXT site looks. JUXT is part of Grid Dynamics: the site keeps JUXT's look and orange, and uses Grid Dynamics' font, casing and buttons. Words: [`CONTEXT.md`](../CONTEXT.md).

The style guide renders these rules from the real tokens and components, using [Astrobook](https://www.npmjs.com/package/astrobook). It is part of the site at `/style-guide`, both with `pnpm start` and in production. It is unlisted: anyone with the URL can open it, but no page links to it, and it is kept out of the sitemap and search engines.

Each brand component has its story next to it: `Button.astro` → `Button.stories.ts` in `src/components/brand/`. Astrobook passes story `args` as props and can't fill a `<slot>`, so a component that takes slot content also gets a small `…Story.astro` wrapper beside it (see `ButtonStory.astro`). Put each story on the dark surface with `decorators: canvas` from `src/style-guide/canvas.ts` (`themedCanvas` for pieces also used on light, so the style guide's theme switch shows both). The colour, type, casing and spacing pages live in `src/style-guide/foundations/`.

## Building a page

Build from the brand components and tokens, never from copies or raw values:

- Components: `src/components/brand/` — `Button`, `Field`, `SectionHeading`, `FooterHeading`, `LogoLockup`, `Pagination`, `TextLink`. Preact can't render the Astro ones, so it takes their classes from `buttonClasses()`, `linkClasses()` and `sectionHeadingClasses`.
- Tokens: `tailwind.config.cjs` holds the colour roles, `font-brand`, the type sizes and the `brand:` variant. Values live there; this file says when to use each.
- The site is mostly dark. On a new page, wrap content in `bg-surface-dark text-white font-brand`.
- Existing pages and sections keep the light or dark look they have. See [Light and dark](#light-and-dark).
- Layout: content width `mx-auto max-w-page px-6 brand:px-12`; each section `py-[88px] brand:py-[112px]`.
- `Section` and `Banner` take a `brand` prop for this width and the main headline size. Pass it on every page built or restyled this way, and put the padding on `Section` through `className`.

Legacy name still used by unmigrated pages: `Clickable` (replaced by `Button variant='outline'`). New code uses the brand names.

## Colour roles

| Token | Use for |
|---|---|
| `accent` | Buttons, highlights, the footer heading underline. The only highlight colour. |
| `accent-dark` | A darker `accent`, for button hover and keyboard focus. |
| `link` | Text links on light surfaces. |
| `link-on-dark` | Text links on dark surfaces. |
| `surface-dark` | Page background. |
| `surface-darker` | Alternate sections and panels on black. |
| `surface-mid` | Borders, dividers, secondary surfaces. |
| `ink` | Raised panels and cards on black. |
| `muted` | Secondary text: captions, labels. |

Body text on dark surfaces is `text-white`.

## Light and dark

Restyling a page or section doesn't change it from light to dark, or from dark to light.

The blog and the AI Radar pages have two themes, with a switch that remembers the reader's choice (without a saved choice, the system preference applies). Keep their `dark:` variants. Elsewhere, don't add them.

## Type

Font: Fira Sans, loaded on every page and the default; brand components name it with `font-brand`.

Sizes come in pairs: the small size by default, the large size above 1000px wide through the `brand:` variant. Always write both. The sizes and the single jump at 1000px are copied from Grid Dynamics' live site; if theirs change, follow them rather than tuning ours.

| Element | Classes |
|---|---|
| Main headline (one per page, `h1`) | `text-headline brand:text-headline-lg` |
| Section heading | `<SectionHeading>` |
| Sub-heading | `text-subheading brand:text-subheading-lg` |
| Lead paragraph under a headline | `text-lead brand:text-lead-lg` |
| Body | `text-body brand:text-body-lg` |
| Nav link | `text-nav` |

Each size sets its own weight. Inside rendered Markdown (`prose`), headings are laid out as a flex row for their anchor icon; see `public/styles/tailwind.css`.

## Casing

- Headings, sub-headings, nav links, blog titles: sentence case. ("Engineering for regulated industries", "Case studies".)
- Buttons and footer headings: UPPERCASE. The components apply it; write the label in sentence case in the source.
- Job titles: exactly as written ("Senior Kotlin Engineer").
- Blog categories: sentence case through `categoryLabel`, which holds the spellings for names such as AI and XTDB. Posts keep their own values.
- Bold key words appear only in landing-page section headings, marked with `<strong>` inside `<SectionHeading>`. Titles and other headings stay one weight.

## Buttons

`<Button>` renders a link when given `href`, otherwise a `<button>`. A link stays a link and a form control stays a button.

- `variant='primary'` (default): the main action in a section. One per section. `accent` fill, dark text.
- `variant='outline'`: secondary actions, and lists of links such as "Read more". `accent` border; the text takes the surrounding colour, so it reads on light and dark.

- `size='medium'` (default, about 41px high), `'small'` (38px, lighter text) or `'large'` (56px).
- Put an icon or `<Arrow />` inside the button; the spacing is built in. A long label wraps.

Button styling is defined once, in `buttonClasses(variant, { size })` (`src/components/brand/button-classes.ts`). `Button` uses it, and Preact components, which can't render an Astro component, call it for their own `<a>` or `<button>`. Don't copy or override the classes.

Hover fills either variant with `accent-dark` and turns the text white (about 4.6:1, passing WCAG AA). Keyboard focus adds an `accent-dark` outline, offset from the button, visible on black, white and light greys. It doesn't show on an orange panel.

`showHover`, `showFocus` and the `hover` and `focus` options exist only so the style guide can show those states; leave them off on real pages.

## Form fields

Forms follow the contact form in the Grid Dynamics UI Kit, in JUXT's colours. Use `<Field>` (`src/components/brand/Field.tsx`, for Astro and Preact) for every input and message area; `multiline` makes the message area.

- An underlined field with no box, and a small label above it that is always visible. The label is in sentence case; a placeholder never stands in for it.
- Required fields have `*` after the label. Pass `required` for this: it doesn't set the browser's `required` attribute, so each form keeps its own validation.
- The label, text and line take the surrounding text colour, so the same field works on light and dark.
- Focus thickens the line in `accent-dark`. `invalid` turns it red. The form also says what is wrong in words, in `formErrorClasses`.
- Pair short fields with `fieldRowClasses`: two columns that stack on a phone.
- The submit button is the primary `Button`, `size='large'` (`small` for the newsletter signup).
- The XT event pages keep their own forms.

The style guide's form demos are layouts only and send nothing.

## Pagination

`Pagination` (a Preact component) is for lists split into pages. It follows the navigation buttons in the Grid Dynamics UI Kit: square buttons for the arrows and page numbers, the current page filled in `accent`, and the usual focus outline. The kit's unnumbered page markers are for carousels, not lists of pages. It shows three page numbers at a time, and is for dark surfaces only: use it on `surface-darker`.

## Links

`<TextLink href>` is a blue, underlined link; on hover it takes the surrounding text colour. Use it on its own line, with `arrow` if it leads onwards, and with `inline` inside a sentence. Preact components call `linkClasses()` (`src/components/brand/link-classes.ts`). Tell it the background with `surface`: `dark` (default), `light`, or `themed` on the blog and AI Radar, where it follows the reader's theme.

A link goes somewhere; a button does something or is the main action of a section. Links inside blog posts are blue too (`blogProseClasses`). Other existing pages still use orange links.

## Logo lockup

"JUXT | [Grid Dynamics logo]", replacing the old logo with "A Grid Dynamics company" drawn in (`public/images/logo.svg`). Use `LogoLockup` (`src/components/brand/`), which holds its sizes and links. The navbar and footer use it.

- Full size: JUXT logo 16px high, a 1px divider as tall as it, Grid Dynamics logo 18px high; about 175px wide. In a narrower space everything shrinks in proportion.
- Two links: the JUXT logo goes to the home page, the Grid Dynamics logo to griddynamics.com in a new tab. The divider is decoration; screen readers hear "part of" in its place.
- On black or `surface-darker` only. The Grid Dynamics logo is a little taller so its lettering stays readable, and neither is recoloured.
- Keep its proportions; give it clear space of at least half the height of the JUXT logo.
- Google job listings keep the existing square logo with "A Grid Dynamics company" (`public/images/logo-square.svg`).
- The XT24 event pages keep the old logo in their own content, as a record of a past event; their shared footer shows the lockup. The consultation and technology roundtable pages also keep it for now.
- The Grid Dynamics artwork is its own file, `public/images/grid-dynamics/logo-on-dark.svg`. Crop any empty margin from a replacement, or it renders smaller.

## Footer headings

`<FooterHeading>` over each group of footer links.

## Changing the brand

Change the token or component, then check the style guide (`/style-guide`) and update this file if a rule changed.
