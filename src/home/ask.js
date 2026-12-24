// The demo form on the homepage and on Contact. These EmailJS values are live: they decide which inbox requests land in.
// The sending code is imported up front on purpose. Fetched on submit, it was missing for any tab opened before a site update, and the request was lost.
import emailjs from '@emailjs/browser'
import { $, listen } from './kit.js'
const SERVICE_ID = 'service_mwfwa1j',
  TEMPLATE_ID = 'template_0i3svqi',
  PUBLIC_KEY = 'VHggPRybpobmYwyWZ'
const FIELDS = [
  ['ask-name', (v) => v.length >= 2, 'Please enter your full name (at least 2 characters).'],
  ['ask-shop', (v) => v.length >= 2, 'Please enter your shop name (at least 2 characters).'],
  ['ask-mail', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.'],
]
export function wireAsk(root) {
  const form = $('form.ask', root),
    said = $('.said', root),
    button = $('.go', form),
    value = (id) => $('#' + id, form).value.trim()
  const mark = (id, message) => {
    const input = $('#' + id, form),
      er = $('#' + id + '-er', form)
    er.hidden = !message
    er.textContent = message
    if (message) {
      input.setAttribute('aria-invalid', 'true')
      input.setAttribute('aria-describedby', er.id)
    } else {
      input.removeAttribute('aria-invalid')
      input.removeAttribute('aria-describedby')
    }
  }
  // The button fills with wine once everything looks right, so you can tell it's ready. That works on a phone too, where nothing hovers.
  listen(form, 'input', (e) => {
    button.classList.toggle(
      'full',
      FIELDS.every(([id, good]) => good(value(id))),
    )
    const f = FIELDS.find(([id]) => id === e.target.id)
    if (f && f[1](value(f[0]))) mark(f[0], '')
  })
  listen(form, 'submit', async (e) => {
    e.preventDefault()
    if (button.disabled) return
    const wrong = FIELDS.filter(([id, good]) => !good(value(id)))
    FIELDS.forEach((f) => mark(f[0], wrong.includes(f) ? f[2] : ''))
    if (wrong.length) return $('#' + wrong[0][0], form).focus()
    button.disabled = true
    said.textContent = 'Sending…'
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: value('ask-name'),
          shop_name: value('ask-shop'),
          from_email: value('ask-mail'),
          to_email: 'team@bottlebrain.io',
        },
        PUBLIC_KEY,
      )
      const section = form.closest('.end')
      section.style.minHeight = section.offsetHeight + 'px' // so the page doesn't shift under you
      form.hidden = true
      said.classList.add('done')
      said.innerHTML = '<b>You’re on the list.</b>We’ll be in touch within a day to set up your walkthrough.'
    } catch (err) {
      console.warn('Demo request not sent:', err?.status, err?.text || err?.message)
      button.disabled = false
      said.innerHTML =
        'Something went wrong. Please email us directly at <a href="mailto:team@bottlebrain.io">team@bottlebrain.io</a>.'
      // The link opens an email with what they typed, so nobody has to write it twice.
      const body = `Full name: ${value('ask-name')}\r\nShop name: ${value('ask-shop')}\r\nEmail: ${value('ask-mail')}`
      $('a', said).href =
        `mailto:team@bottlebrain.io?subject=${encodeURIComponent('Demo request')}&body=${encodeURIComponent(body)}`
    }
  })
}
