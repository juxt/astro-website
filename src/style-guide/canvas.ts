import Canvas from './Canvas.astro'
import ThemedCanvas from './ThemedCanvas.astro'

/** Decorators that put a story on the dark brand surface. */
export const canvas = [{ component: Canvas }]

/** For pieces also used on light: follows the style guide's theme switch. */
export const themedCanvas = [{ component: ThemedCanvas }]
