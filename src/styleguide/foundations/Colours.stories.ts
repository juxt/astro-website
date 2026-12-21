import ColoursPage from './Colours.astro'
import { canvas } from '../canvas'

export default {
  component: ColoursPage
}

export const Colours = { decorators: canvas }
