/**
 * The only place brand button styling is defined. Used by Button.astro; Preact
 * components, which can't render an Astro component, can call it too.
 * `hover` and `focus` render that state at rest, for /style-guide only.
 */
export type ButtonVariant = 'primary' | 'outline'

// `not-prose` keeps a page's prose link styles off link buttons.
const base =
  'not-prose inline-flex items-center justify-center w-fit rounded-pill font-brand text-button uppercase no-underline whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<
  ButtonVariant,
  { box: string; rest: string; hovered: string }
> = {
  // 12px x 26px padding, no border.
  primary: {
    box: 'px-[26px] py-3 text-black/90',
    rest: 'bg-accent hover:bg-accent-hover',
    hovered: 'bg-accent-hover'
  },
  // 1.5px border counted inside the same 12px x 26px box as primary, so both
  // variants are the same size. At rest the text takes the surrounding colour,
  // so it reads on light and dark surfaces.
  outline: {
    box: 'px-[24.5px] py-[10.5px] border-[1.5px]',
    rest: 'border-accent text-inherit hover:border-accent-hover hover:bg-accent-hover hover:text-black/90',
    hovered: 'border-accent-hover bg-accent-hover text-black/90'
  }
}

const focusRing = {
  rest: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-hover',
  focused: 'outline outline-2 outline-offset-2 outline-accent-hover'
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  { hover = false, focus = false } = {}
) {
  const { box, rest, hovered } = variants[variant]
  return [
    base,
    box,
    hover ? hovered : rest,
    focus ? focusRing.focused : focusRing.rest
  ].join(' ')
}
