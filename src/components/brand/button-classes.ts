// Apart from Button.astro so Preact components can use it too.
// `hover` and `focus` are for /style-guide only.
export type ButtonVariant = 'primary' | 'outline'
export type ButtonSize = 'small' | 'medium' | 'large'

// `not-prose` keeps a page's prose link styles off link buttons.
const base =
  'not-prose border-[1.5px] inline-flex items-center justify-center gap-1.5 w-fit rounded-pill font-brand uppercase text-center no-underline transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none'

// Padding counts the 1.5px border. One-line heights: 38px, 41px, 56px.
const sizes: Record<ButtonSize, string> = {
  small: 'px-[18.5px] py-[9.1px] text-button font-medium',
  medium: 'px-[24.5px] py-[10.5px] text-button',
  large: 'min-w-[160px] px-[26.5px] py-[16.9px] text-button-lg'
}

const variants: Record<ButtonVariant, { rest: string; hovered: string }> = {
  primary: {
    rest: 'border-accent bg-accent text-black/90 hover:border-accent-dark hover:bg-accent-dark hover:text-white',
    hovered: 'border-accent-dark bg-accent-dark text-white'
  },
  outline: {
    rest: 'border-accent text-inherit hover:border-accent-dark hover:bg-accent-dark hover:text-white',
    hovered: 'border-accent-dark bg-accent-dark text-white'
  }
}

export const focusRing = {
  rest: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark',
  focused: 'outline outline-2 outline-offset-2 outline-accent-dark'
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  { size = 'medium' as ButtonSize, hover = false, focus = false } = {}
) {
  const { rest, hovered } = variants[variant]
  return [
    base,
    sizes[size],
    hover ? hovered : rest,
    focus ? focusRing.focused : focusRing.rest
  ].join(' ')
}
