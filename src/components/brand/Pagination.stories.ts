import PaginationStory from './PaginationStory.astro'
import { canvas } from '../../style-guide/canvas'

export default {
  component: PaginationStory
}

export const FirstPage = {
  args: { page: 1 },
  decorators: canvas
}

export const MiddlePage = {
  args: { page: 12 },
  decorators: canvas
}

export const LastPage = {
  args: { page: 31 },
  decorators: canvas
}

export const Hover = {
  args: { page: 12, showHover: true },
  decorators: canvas
}

export const KeyboardFocus = {
  args: { page: 12, showFocus: true },
  decorators: canvas
}
