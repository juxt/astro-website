/**
 * The only place brand link styling is defined. Used by TextLink.astro; Preact
 * components can call it too.
 * `hover` and `focus` render that state at rest, for /style-guide only.
 */
import { focusRing } from './button-classes'

/**
 * The background the link sits on. `themed` is for the blog and AI Radar, whose
 * background follows the reader's theme. Elsewhere the theme says nothing about
 * the background, so name it.
 */
export type LinkSurface = 'dark' | 'light' | 'themed'

export const linkColours: Record<LinkSurface, string> = {
  dark: 'text-link-on-dark',
  light: 'text-link',
  themed: 'text-link dark:text-link-on-dark'
}

// Hover takes the surrounding text colour. The underline stays in every state,
// so a link never depends on colour alone.
const hoverColour = 'hover:text-inherit dark:hover:text-inherit'

// `not-prose` keeps a page's prose link styles off brand links.
const base =
  'not-prose font-brand underline underline-offset-2 transition-colors'

export function linkClasses({
  surface = 'dark' as LinkSurface,
  inline = false,
  hover = false,
  focus = false
} = {}) {
  return [
    base,
    // A standalone link needs a 24px clickable height (WCAG 2.2).
    !inline &&
      'inline-flex items-center gap-1.5 w-fit min-h-[24px] text-body brand:text-body-lg font-medium',
    hover ? 'text-inherit' : `${linkColours[surface]} ${hoverColour}`,
    focus ? focusRing.focused : focusRing.rest
  ]
    .filter(Boolean)
    .join(' ')
}
