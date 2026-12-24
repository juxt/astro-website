import LogoLockupStory from './LogoLockupStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: LogoLockupStory
}

/** Full size, about 262px wide. */
export const FullSize = {
  args: { width: 400 },
  decorators: canvas
}

/** As on a 320px phone: the image shrinks in proportion. */
export const Narrow = {
  args: { width: 236 },
  decorators: canvas
}

export const Narrowest = {
  args: { width: 150 },
  decorators: canvas
}
