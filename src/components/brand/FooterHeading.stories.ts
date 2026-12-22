import FooterHeadingStory from './FooterHeadingStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: FooterHeadingStory
}

export const FooterHeading = {
  args: { label: 'Company', links: ['About us', 'Careers', 'Contact'] },
  decorators: canvas
}
