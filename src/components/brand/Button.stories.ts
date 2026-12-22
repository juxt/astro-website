import ButtonStory from './ButtonStory.astro'
import { canvas, lightCanvas } from '../../style-guide/canvas'

export default {
  component: ButtonStory
}

/** `primary` is the main action in a section, `outline` the secondary ones. */
export const OnDark = {
  decorators: canvas
}

export const OnLight = {
  decorators: lightCanvas
}
