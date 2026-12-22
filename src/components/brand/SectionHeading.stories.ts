import SectionHeadingStory from './SectionHeadingStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: SectionHeadingStory
}

export const SectionHeading = {
  args: { html: 'Accelerate <strong>revenue growth</strong> with platforms that last' },
  decorators: canvas
}
