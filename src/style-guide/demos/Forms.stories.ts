import FormDemo from './FormDemo.astro'
import { themedCanvas } from '../canvas'

// Layouts only: no <form>, so nothing here can send an enquiry.
// Astrobook ignores a story's own `component`, hence the `demo` arg.
export default {
  component: FormDemo
}

export const Contact = {
  args: { demo: 'contact' },
  decorators: themedCanvas
}

export const Message = {
  args: { demo: 'message' },
  decorators: themedCanvas
}

export const Newsletter = {
  args: { demo: 'newsletter' },
  decorators: themedCanvas
}
