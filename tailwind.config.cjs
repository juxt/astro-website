/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme')
const plugin = require('tailwindcss/plugin')

module.exports = {
  darkMode: 'class',
  mode: 'jit',
  content: ['./src/**/*.{astro,html,md,mdx,ts,tsx,json}'],
  theme: {
    extend: {
      fontSize: {
        xs: '0.8rem',
        // Brand type scale. Each size has a small (default) and a large
        // (`brand:`, above 1000px) step, e.g. `text-headline brand:text-headline-lg`.
        headline: ['32px', { lineHeight: '1.2', fontWeight: '800' }],
        'headline-lg': ['64px', { lineHeight: '1.2', fontWeight: '800' }],
        section: ['30px', { lineHeight: '1.2', fontWeight: '300' }],
        'section-lg': ['42px', { lineHeight: '1.2', fontWeight: '300' }],
        subheading: ['26px', { lineHeight: '1.2', fontWeight: '800' }],
        'subheading-lg': ['32px', { lineHeight: '1.2', fontWeight: '800' }],
        lead: ['17px', { lineHeight: '1.5', fontWeight: '400' }],
        'lead-lg': ['24px', { lineHeight: '1.5', fontWeight: '400' }],
        body: ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-lg': ['19px', { lineHeight: '1.6', fontWeight: '400' }],
        nav: ['15px', { lineHeight: '1.5', fontWeight: '400' }],
        button: ['14px', { lineHeight: '1.2', fontWeight: '800', letterSpacing: '0.8px' }],
        'button-lg': ['16px', { lineHeight: '1.2', fontWeight: '800', letterSpacing: '0.8px' }],
        'footer-heading': ['13px', { lineHeight: '1.4', fontWeight: '700' }]
      },
      fontFamily: {
        sans: ['"Fira Sans"', ...defaultTheme.fontFamily.sans],
        // Brand font. Same as `sans`; brand components name it explicitly.
        brand: ['"Fira Sans"', ...defaultTheme.fontFamily.sans]
      },
      colors: {
        juxt: '#f4901d',
        moonlight: '#0b0e14',
        // Brand colour roles. Named by use, not by value.
        accent: '#F4901D',
        'accent-dark': '#AD6310',
        link: '#0069B3',
        'link-on-dark': '#4DA3E8',
        ink: '#1A1A1A',
        'surface-dark': '#000000',
        'surface-darker': '#111827',
        'surface-mid': '#4B5563',
        muted: '#A1A1AA'
      },
      borderRadius: {
        pill: '30px'
      },
      maxWidth: {
        page: '1280px'
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '80ch'
          }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    // Brand breakpoint: Grid Dynamics switches its type scale above 1000px.
    // A variant, not a screen, so the existing `container` class is unaffected.
    // See docs/brand.md.
    plugin(({ addVariant }) => {
      addVariant('brand', '@media (min-width: 1001px)')
    })
  ]
}
