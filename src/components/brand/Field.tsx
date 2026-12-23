import type { Ref } from 'preact'
import { forwardRef } from 'preact/compat'
import { fieldClasses, fieldLabelClasses } from './field-classes'

type FieldProps = {
  label: string
  multiline?: boolean
  // Marks the label only. The native `required` attribute would swap the forms'
  // own validation message for the browser's popup.
  required?: boolean
  invalid?: boolean
  className?: string
  showFocus?: boolean
  [attribute: string]: unknown
}

// forwardRef so react-hook-form's `register()` can be spread straight on.
export const Field = forwardRef(function Field(
  {
    label,
    multiline = false,
    required = false,
    invalid = false,
    className = '',
    showFocus = false,
    ...attributes
  }: FieldProps,
  ref
) {
  const Control = (multiline ? 'textarea' : 'input') as 'input'

  return (
    <label className={`${fieldLabelClasses} ${className}`}>
      <span>
        {label}
        {required && <span aria-hidden='true'>*</span>}
      </span>
      <Control
        {...attributes}
        ref={ref as Ref<HTMLInputElement>}
        className={fieldClasses({ multiline, focus: showFocus })}
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
      />
    </label>
  )
})
