/**
 * The only place brand button styling is defined. Used by Button.astro; Preact
 * components, which can't render an Astro component, can call it too.
 * `hover` and `focus` render that state at rest, for /style-guide only.
 */
export type ButtonVariant = 'primary' | 'outline'

// `not-prose` keeps a page's prose link styles off link buttons.
// 12px x 26px padding, counting the 1.5px border, so both variants are the
// same size.
const base =
  'not-prose px-[24.5px] py-[10.5px] border-[1.5px] inline-flex items-center justify-center w-fit rounded-pill font-brand text-button uppercase no-underline whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<ButtonVariant, { rest: string; hovered: string }> = {
  primary: {
    rest: 'border-accent-light bg-accent-light text-black/90 hover:border-accent-dark hover:bg-accent-dark hover:text-white',
    hovered: 'border-accent-dark bg-accent-dark text-white'
  },
  // At rest the text takes the surrounding colour, so it reads on light and
  // dark surfaces.
  outline: {
    rest: 'border-accent-light text-inherit hover:border-accent-dark hover:bg-accent-dark hover:text-white',
    hovered: 'border-accent-dark bg-accent-dark text-white'
  }
}

const focusRing = {
  rest: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark',
  focused: 'outline outline-2 outline-offset-2 outline-accent-dark'
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  { hover = false, focus = false } = {}
) {
  const { rest, hovered } = variants[variant]
  return [
    base,
    hover ? hovered : rest,
    focus ? focusRing.focused : focusRing.rest
  ].join(' ')
}
