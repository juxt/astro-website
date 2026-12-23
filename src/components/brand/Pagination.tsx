import classNames from 'classnames'
import type { JSX } from 'preact'
import 'preact/jsx-runtime'
import { focusRing } from './button-classes'

// The dark variant of the GDCS UI Kit's navigation buttons, in our accent.
// `showHover` and `showFocus` are for /style-guide only.
const squareClasses = `inline-flex items-center justify-center size-10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${focusRing.rest}`
const restClasses = 'bg-black/30 text-white enabled:hover:bg-black/50'
const hoveredClasses = 'bg-black/50 text-white'
const currentClasses = 'bg-accent text-black/90'

function paginationNumbers(pageNumber: number, totalPages: number) {
  const maxShown = 3
  return Array.from(
    { length: Math.min(totalPages, maxShown) },
    (_, i) => i + Math.max(0, Math.min(pageNumber - 1, totalPages - maxShown))
  )
}

function Chevrons({ path, back }: { path: string; back?: boolean }) {
  return (
    <svg
      class={classNames('size-6', back && 'rotate-180')}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      stroke-width='1.5'
      aria-hidden='true'
    >
      <path d={path} />
    </svg>
  )
}

const ONE = 'M9 5l7 7-7 7'
const TWO = 'M5.5 5l7 7-7 7M11.5 5l7 7-7 7'

type Props = {
  /** The current page, counting from 0. */
  pageNumber: number
  totalPages: number
  setPageNumber: (pageNumber: number) => void
  showHover?: boolean
  showFocus?: boolean
}

export default function Pagination({
  pageNumber,
  setPageNumber,
  totalPages,
  showHover = false,
  showFocus = false
}: Props) {
  const lastPage = totalPages - 1
  const resting = showHover ? hoveredClasses : restClasses
  const arrow = (
    name: string,
    target: number,
    disabled: boolean,
    icon: JSX.Element
  ) => (
    <button
      type='button'
      aria-label={name}
      class={classNames(squareClasses, disabled ? restClasses : resting)}
      disabled={disabled}
      onClick={() => setPageNumber(target)}
    >
      {icon}
    </button>
  )

  return (
    <div class='flex flex-row items-center justify-center gap-1 select-none'>
      {arrow('First page', 0, pageNumber <= 0, <Chevrons path={TWO} back />)}
      {arrow(
        'Previous page',
        pageNumber - 1,
        pageNumber <= 0,
        <Chevrons path={ONE} back />
      )}
      {paginationNumbers(pageNumber, totalPages).map((num) => {
        const selected = num == pageNumber
        return (
          <button
            key={num}
            type='button'
            aria-current={selected ? 'page' : undefined}
            class={classNames(
              squareClasses,
              'text-nav font-medium',
              selected ? currentClasses : resting,
              selected && showFocus && focusRing.focused
            )}
            onClick={() => setPageNumber(num)}
          >
            {num + 1}
          </button>
        )
      })}
      {arrow(
        'Next page',
        pageNumber + 1,
        pageNumber >= lastPage,
        <Chevrons path={ONE} />
      )}
      {arrow(
        'Last page',
        lastPage,
        pageNumber >= lastPage,
        <Chevrons path={TWO} />
      )}
    </div>
  )
}
