# Agent notes

## Brand

Before any visual work on the site (a new page, a new section or component, a restyle), read `docs/brand.md` and build from it. Build with the brand components in `src/components/brand/`. Their rendered style guide is an Astrobook at `/style-guide` (unlisted, so don't link to it from the site); give every new brand component a `.stories.ts` file next to it, as `Button.stories.ts` does.

Words for brand and design work (Logo lockup, Accent, Section heading…) are defined in `CONTEXT.md`.

## Comments

Comment only what the code can't say: a reason, a constraint or a trap. Don't restate names, types, props or markup, and don't repeat rules that `docs/brand.md` already holds.
