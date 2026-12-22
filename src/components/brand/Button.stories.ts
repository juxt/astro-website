import ButtonStory from './ButtonStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: ButtonStory
}

/** The main action in a section. One per section. */
export const Primary = {
  args: { variant: 'primary', label: 'Get in touch' },
  decorators: canvas
}

export const PrimaryHovered = {
  args: { variant: 'primary', label: 'Get in touch', showHover: true },
  decorators: canvas
}

/** Secondary actions, and lists of links such as "Read more". */
export const Outline = {
  args: { variant: 'outline', label: 'Read more' },
  decorators: canvas
}

export const OutlineHovered = {
  args: { variant: 'outline', label: 'Read more', showHover: true },
  decorators: canvas
}
