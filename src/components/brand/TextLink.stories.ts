import TextLinkStory from './TextLinkStory.astro'
import { themedCanvas } from '../../style-guide/canvas'

export default {
  component: TextLinkStory
}

export const Standalone = {
  args: {},
  decorators: themedCanvas
}

export const WithArrow = {
  args: { arrow: true },
  decorators: themedCanvas
}

export const Inline = {
  args: { inline: true },
  decorators: themedCanvas
}

export const InlineOnColour = {
  args: { inline: true, surface: 'inherit' },
  decorators: themedCanvas
}
