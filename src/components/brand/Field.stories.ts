import FieldStory from './FieldStory.astro'
import { themedCanvas } from '../../style-guide/canvas'

export default {
  component: FieldStory
}

export const Field = {
  args: {},
  decorators: themedCanvas
}
