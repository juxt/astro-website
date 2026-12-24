# Agent notes

## Brand

Before any visual work on the site (a new page, a new section or component, a restyle), read `docs/brand.md` and build from it. Build with the brand components in `src/components/brand/`. Their rendered style guide is an Astrobook at `/style-guide` (unlisted, so don't link to it from the site); give every new brand component a `.stories.ts` file next to it, as `Button.stories.ts` does.

Words for brand and design work (Logo lockup, Accent, Section heading…) are defined in `CONTEXT.md`.

## Comments

Comment only what the code can't say: a reason, a constraint or a trap. Don't restate names, types, props or markup, and don't repeat rules that `docs/brand.md` already holds.

## Screenshots

Use `playwright-cli` against the dev server. Start it with `pnpm start`, which also builds the gitignored stylesheet, and use the URL it prints: another checkout's server may hold the default port.

```bash
playwright-cli open <url>
playwright-cli resize <width> <height>   # the viewport the change is about, e.g. desktop and mobile
playwright-cli screenshot --filename=.playwright-cli/<name>.png   # --full-page for the whole page
playwright-cli close
```

Keep the files in `.playwright-cli/`, which is gitignored, and look at each image before using it.

To put them on a PR, repeat `--attach` for each image, with alt text after `#`:

```bash
gh pr comment <pr> --body "<what changed>" --attach './.playwright-cli/<name>.png#<alt text>'
```

The repo is public, so show no private data in an image.
