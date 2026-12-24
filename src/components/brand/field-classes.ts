// No `gap`: password managers insert elements beside an input, and each one
// would add a gap, so fields would move as the extension's icon does.
export const fieldLabelClasses = 'flex flex-col min-w-0 text-xs text-left'

export const fieldStackClasses = 'grid gap-y-8'

export const fieldRowClasses =
  'grid grid-cols-1 sm:grid-cols-2 gap-x-[18px] gap-y-8'

export const formErrorClasses = 'bg-red-50 text-red-700 text-sm px-3 py-2'

// The focus line thickens inwards, so its bottom edge stays put. The transparent
// outline shows up in forced-colours mode, where shadows don't.
const base =
  'w-full rounded-none border-0 border-b bg-transparent px-0.5 text-base text-inherit focus:outline-none aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:shadow-[inset_0_-2px_0_0_theme(colors.red.500)]'

const focused = {
  rest: 'border-current focus:border-accent-dark focus:shadow-[inset_0_-1px_0_0_theme(colors.accent-dark)]',
  shown:
    'border-accent-dark shadow-[inset_0_-1px_0_0_theme(colors.accent-dark)] aria-[invalid=true]:shadow-[inset_0_-2px_0_0_theme(colors.red.500)]'
}

export function fieldClasses({ multiline = false, focus = false } = {}) {
  return [
    base,
    multiline ? 'py-1 resize-y' : 'h-[38px]',
    focus ? focused.shown : focused.rest
  ].join(' ')
}
