import Canvas from './Canvas.astro'
import LightCanvas from './LightCanvas.astro'

/** Decorators that put a story on the dark brand surface. */
export const canvas = [{ component: Canvas }]

/** For pieces that also sit on light pages and sections. */
export const lightCanvas = [{ component: LightCanvas }]
