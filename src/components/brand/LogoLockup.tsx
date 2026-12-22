import 'preact/jsx-runtime'

/**
 * The Logo lockup: "JUXT | [Grid Dynamics logo]". See docs/brand.md.
 *
 * It takes its size from its own container, up to the full size, so put it
 * where it can have a definite width. Use it on black or `surface-darker` only.
 */

// Full size is the JUXT logo 16px high. The logos and gaps are in `em`, 10.83em
// in all, so they shrink together. The 1px is the divider.
const FONT_SIZE = 'min(16px, calc((100cqw - 1px) / 10.83))'

// A 44px tap area that takes no more room than the text around it.
const TAP_AREA = { height: '44px', marginBlock: 'calc((1em - 44px) / 2)' }

const link =
  'flex shrink-0 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export default function LogoLockup() {
  return (
    <div
      style={{ containerType: 'inline-size', width: '175px', maxWidth: '100%' }}
    >
      <div
        className='flex items-center'
        style={{ fontSize: FONT_SIZE, gap: '0.5em', lineHeight: 1 }}
      >
        <a href='/' className={link} style={TAP_AREA}>
          <img
            src='/images/logo-mark.svg'
            alt='JUXT home'
            style={{ height: '1em' }}
          />
        </a>
        {/* The divider is for the eye; screen readers hear "part of". */}
        <span
          aria-hidden='true'
          className='shrink-0'
          style={{ width: '1px', height: '1em', background: '#F2F2F2' }}
        />
        <span className='sr-only'>part of</span>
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
            style={{ height: '1.11em' }}
          />
        </a>
      </div>
    </div>
  )
}
