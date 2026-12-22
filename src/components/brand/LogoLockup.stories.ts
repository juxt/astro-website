import LogoLockupStory from './LogoLockupStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: LogoLockupStory
}

/** Full size, as wide as it gets. */
export const FullSize = {
  args: { width: 400 },
  decorators: canvas
}

/** Narrower than full size: the logos shrink, "part of" stays 11px. */
export const Narrow = {
  args: { width: 190 },
  decorators: canvas
}

export const Narrowest = {
  args: { width: 160 },
  decorators: canvas
}
