import { focusRing } from './brand/button-classes'

// A form field on a light fill. The placeholder is the field's only visible
// label, so it has to pass contrast.
export const fieldClasses = `w-full border bg-gray-50 text-gray-900 text-sm placeholder:text-gray-500 ${focusRing.rest}`

export const inputClasses = `${fieldClasses} flex-grow-1 border-accent rounded-sm block py-2.5 px-2.5`
