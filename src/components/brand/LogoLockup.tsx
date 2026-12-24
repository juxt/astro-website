import 'preact/jsx-runtime'

/** JUXT and Grid Dynamics in one image, linking home. See docs/brand.md. */
export default function LogoLockup() {
  return (
    <a
      href='/'
      // The negative margin keeps the 44px tap area out of the layout around it.
      className='flex w-fit max-w-full min-h-[44px] -my-[3px] items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
    >
      <img
        src='/images/juxt-grid-dynamics-lockup.svg'
        alt='JUXT, part of Grid Dynamics: home'
        width='262.65'
        height='38.06'
        className='h-auto max-w-full min-w-0'
      />
    </a>
  )
}
