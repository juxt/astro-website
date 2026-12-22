import 'preact/jsx-runtime'

/**
 * The Logo lockup: "JUXT · part of [Grid Dynamics logo]". See docs/brand.md.
 *
 * It takes its size from its own container, up to the full size, so put it
 * where it can have a definite width. Use it on black or `surface-darker` only.
 */

// Full size is the JUXT logo 28px high. Everything inside is in `em`, so it all
// shrinks together: 9.18cqw is 28px in the 305px full width. The second limit allows for "· part of" stopping at 11px:
// 43px is the text at that size, 9.12em the two logos and the gaps.
const FONT_SIZE = 'min(28px, 9.18cqw, calc((100cqw - 43px) / 9.12))'

// A 44px tap area that takes no more room than the text around it.
const TAP_AREA = { height: '44px', marginBlock: 'calc((1em - 44px) / 2)' }

const link =
  'flex shrink-0 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export default function LogoLockup() {
  return (
    <div
      style={{ containerType: 'inline-size', width: '305px', maxWidth: '100%' }}
    >
      <div
        className='flex items-center'
        style={{ fontSize: FONT_SIZE, gap: '0.357em', lineHeight: 1 }}
      >
        <a href='/' className={link} style={TAP_AREA}>
          <img
            src='/images/logo-mark.svg'
            alt='JUXT home'
            style={{ height: '1em' }}
          />
        </a>
        <span
          className='whitespace-nowrap text-muted'
          style={{ fontSize: 'max(11px, 0.464em)' }}
        >
          · part of
        </span>
        <a
          href='https://www.griddynamics.com/'
          target='_blank'
          rel='noopener noreferrer'
          className={link}
          style={TAP_AREA}
        >
          <img
            src='/images/grid-dynamics/logo-on-dark.svg'
            alt='Grid Dynamics'
            style={{ height: '0.857em' }}
          />
        </a>
      </div>
    </div>
  )
}
