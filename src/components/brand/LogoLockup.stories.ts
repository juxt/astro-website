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

/** The footer on a 320px phone. */
export const Narrow = {
  args: { width: 288 },
  decorators: canvas
}

/** Beside the menu button on a 320px phone. "· part of" is held at 11px. */
export const Narrowest = {
  args: { width: 236 },
  decorators: canvas
}
