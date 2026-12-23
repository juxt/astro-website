import ButtonStory from './ButtonStory.astro'
import { themedCanvas } from '../../style-guide/canvas'

export default {
  component: ButtonStory
}

/** The main action in a section. One per section. */
export const Primary = {
  args: { variant: 'primary', label: 'Get in touch' },
  decorators: themedCanvas
}

/** Secondary actions, and lists of links such as "Read more". */
export const Outline = {
  args: { variant: 'outline', label: 'Read more' },
  decorators: themedCanvas
}

export const Sizes = {
  args: { sizes: true },
  decorators: themedCanvas
}
