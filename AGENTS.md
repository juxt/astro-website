# Agent notes

## Brand

Before any visual work on the site (a new page, a new section or component, a restyle), read `docs/brand.md` and build from it. Build with the brand components in `src/components/brand/`. Their rendered style guide is an Astrobook at `/style-guide` (unlisted, so don't link to it from the site); give every new brand component a `.stories.ts` file next to it, as `Button.stories.ts` does.

Words for brand and design work (Logo lockup, Accent, Section heading…) are defined in `CONTEXT.md`.

## Comments

Comment only what the code can't say: a reason, a constraint or a trap. Don't restate names, types, props or markup, and don't repeat rules that `docs/brand.md` already holds.

## Screenshots

A visual change gets before and after screenshots, side by side in a table in the PR description, not in a comment.

Use `playwright-cli` against the dev server. Start it with `pnpm start`, which also builds the gitignored stylesheet, and use the URL it prints: another checkout's server may hold the default port.

Take the "before" shots first, ahead of any edit. Take the "after" shots at the same viewport and scroll position, naming them `-after`.

```bash
playwright-cli open <url>
playwright-cli resize <width> <height>   # the viewport the change is about, e.g. desktop and mobile
playwright-cli screenshot --filename=.playwright-cli/<page>-<viewport>-before.png   # --full-page for the whole page
playwright-cli close
```

Keep the files in `.playwright-cli/`, which is gitignored, and look at each image before using it.

Write the PR description to `.playwright-cli/pr-body.md`, with one row per page and viewport:

```markdown
| | Before | After |
|---|---|---|
| Careers, desktop | ![Careers before, desktop](./careers-desktop-before.png) | ![Careers after, desktop](./careers-desktop-after.png) |
```

For something new, with no "before", leave that column out.

Pass the file with `--body-file` to `gh pr create` or `gh pr edit`, with one `--attach ./.playwright-cli/<name>.png` per image. `gh` swaps each local path in the table for the uploaded URL. `gh pr edit` replaces the whole description, so start from the current one.

The repo is public, so show no private data in an image.
