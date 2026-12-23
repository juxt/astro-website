import ContactDemo from './ContactDemo.astro'
import MessageDemo from './MessageDemo.astro'
import NewsletterDemo from './NewsletterDemo.astro'
import { themedCanvas } from '../canvas'

// Layouts only: no <form>, so nothing here can send an enquiry.
export default {
  component: ContactDemo
}

export const Contact = {
  args: {},
  decorators: themedCanvas
}

export const Message = {
  component: MessageDemo,
  args: {},
  decorators: themedCanvas
}

export const Newsletter = {
  component: NewsletterDemo,
  args: {},
  decorators: themedCanvas
}
