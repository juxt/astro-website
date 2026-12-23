import ButtonStory from './ButtonStory.astro'
import { themedCanvas } from '../../style-guide/canvas'

export default {
  component: ButtonStory
}

export const Primary = {
  args: { variant: 'primary', label: 'Get in touch' },
  decorators: themedCanvas
}

export const Outline = {
  args: { variant: 'outline', label: 'Read more' },
  decorators: themedCanvas
}

export const Sizes = {
  args: { sizes: true },
  decorators: themedCanvas
}
