// Lines and text take the surrounding text colour, so one definition reads on
// light and dark. `focus` is for /style-guide only.
export const fieldLabelClasses =
  'flex flex-col gap-1 min-w-0 font-brand text-xs text-left'

/** Two columns that stack on a phone. */
export const fieldRowClasses =
  'grid grid-cols-1 sm:grid-cols-2 gap-x-[18px] gap-y-4'

/** The message under a form, on a fill of its own so it reads anywhere. */
export const formErrorClasses = 'bg-red-50 text-red-700 text-sm px-3 py-2'

// The focus line thickens with a shadow, so nothing moves. The transparent
// outline shows up in forced-colours mode, where shadows don't.
const base =
  'w-full rounded-none border-0 border-b bg-transparent px-0.5 text-base text-inherit focus:outline-none aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:shadow-[0_1px_0_0_theme(colors.red.500)]'

const focused = {
  rest: 'border-current focus:border-accent-dark focus:shadow-[0_1px_0_0_theme(colors.accent-dark)]',
  shown: 'border-accent-dark shadow-[0_1px_0_0_theme(colors.accent-dark)]'
}

export function fieldClasses({ multiline = false, focus = false } = {}) {
  return [
    base,
    multiline ? 'py-1 resize-y' : 'h-[38px]',
    focus ? focused.shown : focused.rest
  ].join(' ')
}
