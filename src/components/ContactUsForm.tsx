import { useState } from 'preact/hooks'
import { useForm } from 'react-hook-form'
import { buttonClasses } from './brand/button-classes'
import { Field } from './brand/Field'
import { fieldRowClasses, formErrorClasses } from './brand/field-classes'
import { linkClasses, type LinkSurface } from './brand/link-classes'

type ContactUsFormProps = {
  id?: string
  subject?: string
  eventName?: string
  // Orbit source attribution for the XT26 forward (see the xt26-register
  // Netlify function). Distinguishes form variants — e.g.
  // 'xt26_recording_request' for the on-demand recordings form, which
  // Orbit tags `video-signup` and drops into the follow-up queue. Omitted
  // → Orbit defaults to the generic 'xt26_website_form'.
  orbitSource?: string
  variant?: 'light' | 'dark'
  linkSurface?: LinkSurface
  transparentInputs?: boolean
  submitLabelColor?: string
  // Overrides the submit button text (default "Submit"). e.g.
  // "Join Waitlist" on the sold-out XT26 attend form.
  submitLabel?: string
  successTitle?: string
  successMessage?: string
}

export function ContactUsForm(props: ContactUsFormProps) {
  const {
    id = 'form',
    subject = 'New Contact Us Submission',
    eventName = 'XT26',
    orbitSource,
    variant = 'light',
    linkSurface = 'light',
    transparentInputs = false,
    submitLabelColor,
    submitLabel = 'Submit',
    successTitle = 'Thank you for getting in touch',
    successMessage = "We'll get back to you shortly."
  } = props

  // Only the XT26 page passes `dark`, and it keeps the look it had. `light` also
  // renders on the team page's dark background, so its text inherits its colour.
  const isDark = variant === 'dark'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm()

  const [isSubmitError, setIsSubmitError] = useState<boolean>(false)

  function submitContactForm(data: Record<string, unknown>) {
    const json = JSON.stringify(data)

    // Secondary path (XT26 only): forward into Orbit via Netlify function.
    // Fire-and-forget — never affects the user-visible submit result, which
    // is driven entirely by the primary web3forms response below.
    if (eventName === 'XT26') {
      // Carry the orbit source attribution alongside the form fields so
      // Orbit can tag / route the lead (web3forms above ignores the extra
      // key).
      fetch('/.netlify/functions/xt26-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: orbitSource ? JSON.stringify({ ...data, orbitSource }) : json
      }).catch((err) => {
        console.warn('orbit sync failed (non-fatal)', err)
      })
    }

    // Primary: web3forms (email notification + audit trail).
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: json
    }).catch((error) => {
      console.error(error)
      setIsSubmitError(true)
    })
  }

  const hasErrors = Object.keys(errors).length > 0

  const baseInputClasses =
    'w-full px-4 py-3 text-sm border border-accent/40 focus:outline-none focus:border-accent transition-colors'

  const inputClasses = transparentInputs
    ? `${baseInputClasses} bg-transparent text-white placeholder:text-gray-400`
    : `${baseInputClasses} bg-white text-gray-900 placeholder:text-gray-400`

  function field(
    name: string,
    label: string,
    placeholder: string,
    type?: string
  ) {
    const registration = register(name, { required: true })
    return isDark ? (
      <input
        {...registration}
        type={type}
        placeholder={placeholder}
        className={inputClasses}
      />
    ) : (
      <Field
        label={label}
        {...registration}
        type={type}
        invalid={!!errors[name]}
        required
      />
    )
  }

  const rowClasses = isDark
    ? 'grid grid-cols-1 sm:grid-cols-2 gap-8'
    : fieldRowClasses

  const statusTitleClasses = isDark
    ? 'text-2xl font-light mb-3'
    : 'text-subheading brand:text-subheading-lg mb-3'

  const statusTextClasses = isDark
    ? 'font-light'
    : 'text-body brand:text-body-lg'

  if (isSubmitSuccessful && !isSubmitError) {
    return (
      <div className='py-12 text-center'>
        <div
          className={`w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full ${isDark ? 'bg-white/10' : 'bg-green-50'}`}
        >
          <svg
            className={`w-8 h-8 ${isDark ? 'text-accent' : 'text-green-500'}`}
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M5 13l4 4L19 7'
            />
          </svg>
        </div>
        <h3
          className={`${statusTitleClasses} ${isDark ? 'justify-center text-white' : ''}`}
        >
          {successTitle}
        </h3>
        <p
          className={`${statusTextClasses} mb-6 ${isDark ? 'text-gray-400' : ''}`}
        >
          {successMessage}
        </p>
      </div>
    )
  }

  if (isSubmitError) {
    return (
      <div className='py-12 text-center'>
        <div
          className={`w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full ${isDark ? 'bg-white/10' : 'bg-red-50'}`}
        >
          <svg
            className='w-8 h-8 text-red-500'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </div>
        <h3 className={`${statusTitleClasses} ${isDark ? 'text-white' : ''}`}>
          Something went wrong
        </h3>
        <p className={`${statusTextClasses} ${isDark ? 'text-gray-400' : ''}`}>
          Please reach us directly at{' '}
          <a
            href='mailto:info@juxt.pro'
            className={
              isDark
                ? 'text-accent hover:underline'
                : linkClasses({ surface: linkSurface, inline: true })
            }
          >
            info@juxt.pro
          </a>
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(submitContactForm)}
      id={id}
      className='space-y-8'
    >
      <input type='hidden' {...register('subject')} value={subject} />
      <input
        type='hidden'
        {...register('access_key')}
        value='c2bf653a-2baa-466d-bbcc-390272663918'
      />

      <div className={rowClasses}>
        {field('firstName', 'First name', 'First Name')}
        {field('lastName', 'Last name', 'Last Name')}
      </div>

      <div className={rowClasses}>
        {field('email', 'Email address', 'Email Address', 'email')}
        {field('company', 'Company', 'Company')}
      </div>

      <div className={rowClasses}>
        {field('jobTitle', 'Job title', 'Job Title')}
        {field('country', 'Country', 'Country')}
      </div>

      {hasErrors && (
        <div
          className={isDark ? 'text-red-400 text-sm pt-1' : formErrorClasses}
        >
          All fields are required
        </div>
      )}

      {/* Footer: Submit + Privacy */}
      <div className='flex flex-col items-center gap-6 pt-4'>
        <button
          type='submit'
          disabled={isSubmitting}
          className={
            isDark
              ? 'w-full bg-accent px-10 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
              : `${buttonClasses()} self-end`
          }
          style={submitLabelColor ? { color: submitLabelColor } : undefined}
        >
          {isSubmitting ? 'Submitting...' : submitLabel}
        </button>
        <p
          className={
            isDark
              ? 'text-xs font-light text-center text-gray-500'
              : 'text-xs self-end text-right'
          }
        >
          By submitting you agree to our{' '}
          <a
            href='/privacy-policy'
            target='_blank'
            className={`underline ${isDark ? 'transition-colors hover:text-gray-300' : ''}`}
          >
            Privacy Policy
          </a>
        </p>
      </div>
    </form>
  )
}
