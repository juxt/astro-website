import { useState } from 'preact/hooks'
import { useForm } from 'react-hook-form'
import { buttonClasses } from './brand/button-classes'
import { Field } from './brand/Field'
import { fieldStackClasses, formErrorClasses } from './brand/field-classes'

export default function ContactUsProfile({ subject }) {
  // TODO: Use type checking instead
  if (subject === undefined) {
    throw new Error('subject is undefined')
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm()

  const [isSubmitError, setIsSubmitError] = useState<boolean>(false)

  function submitContactForm(data) {
    setIsSubmitError(false)
    const json = JSON.stringify(data)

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

  const isSubmittingComponent = (
    <div className='md:px-8 text-white text-lead brand:text-lead-lg'>
      Sending...
    </div>
  )

  const isSubmitSuccessfulComponent = (
    <div className='md:px-8 text-center text-lead brand:text-lead-lg text-accent'>
      Thanks for leaving your details.
      <br />
      We'll be in touch very soon.
    </div>
  )

  const isSubmitErrorComponent = (
    <div className='md:px-8 text-lead brand:text-lead-lg text-red-600'>
      Hmm... It seems there was a problem.
      <br />
      Please reach out to us at <strong>info@juxt.pro</strong>
      or use another contact method.
    </div>
  )

  return (
    <>
      <form
        onSubmit={handleSubmit(submitContactForm)}
        id='form'
        className={
          isSubmitting || isSubmitSuccessful ? 'hidden' : 'flex flex-col gap-4'
        }
      >
        <input type='hidden' {...register('subject')} value={subject} />
        <input
          type='hidden'
          {...register('access_key')}
          value='c2bf653a-2baa-466d-bbcc-390272663918'
        />
        <div className={fieldStackClasses}>
          <Field
            label='Your name'
            {...register('name', { required: true })}
            invalid={!!errors.name}
            required
          />
          <Field
            label='Your email'
            {...register('email', { required: true })}
            invalid={!!errors.email}
            required
            type='email'
          />
          <Field
            label='How can I help?'
            {...register('description', { required: true })}
            invalid={!!errors.description}
            required
            multiline
            rows={4}
          />
        </div>
        <div className='text-xs'>
          By submitting your details you agree to JUXT’s{' '}
          <a href='/privacy-policy' target='_blank' className='underline'>
            Privacy Policy.
          </a>
        </div>

        {hasErrors && (
          <div className={formErrorClasses}>All fields are required</div>
        )}

        <button type='submit' className={`${buttonClasses()} self-end`}>
          Send &gt;&gt;
        </button>
      </form>
      {isSubmitting && isSubmittingComponent}
      {isSubmitSuccessful && !isSubmitError && isSubmitSuccessfulComponent}
      {isSubmitError && isSubmitErrorComponent}
    </>
  )
}
