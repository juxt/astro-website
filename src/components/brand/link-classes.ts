/**
 * The only place brand link styling is defined. Used by TextLink.astro; Preact
 * components can call it too.
 * `hover` and `focus` render that state at rest, for /style-guide only.
 */
import { focusRing } from './button-classes'

export const linkColour = 'text-link dark:text-link-on-dark'

// Hover takes the surrounding text colour. The underline stays in every state,
// so a link never depends on colour alone.
const colours = {
  rest: `${linkColour} hover:text-inherit dark:hover:text-inherit`,
  hovered: 'text-inherit'
}

// `not-prose` keeps a page's prose link styles off brand links.
const base =
  'not-prose font-brand underline underline-offset-2 transition-colors'

export function linkClasses({
  inline = false,
  hover = false,
  focus = false
} = {}) {
  return [
    base,
    // A standalone link needs a 24px clickable height (WCAG 2.2).
    !inline &&
      'inline-flex items-center gap-1.5 w-fit min-h-[24px] text-body brand:text-body-lg font-medium',
    hover ? colours.hovered : colours.rest,
    focus ? focusRing.focused : focusRing.rest
  ]
    .filter(Boolean)
    .join(' ')
}
