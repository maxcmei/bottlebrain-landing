// About and Contact. Their words are in about.html and contact.html. This adds the bar, the footer and, on Contact, the demo form.
import { $, icon, nav, ending, foot } from './kit.js'
import { place, mount, jump, steer, lettering } from './frame.js'
import { wireAsk } from './ask.js'
const page = $('#page'),
  at = document.body.dataset.page,
  form = at === 'contact'
if (form) {
  page.insertAdjacentHTML(
    'beforeend',
    ending(
      'Meet your AI sommelier&nbsp;— on your own catalog.',
      'A fast, guided walkthrough tailored to your current wine inventory and sales flow. No slideware — your bottles, live.',
      `<ul class="pts">${[
        'Live demo using your actual wine catalog',
        'POS and inventory workflow compatibility review',
        'Walk away knowing exactly how to get started',
      ]
        .map((t) => `<li>${icon('check', 20)}${t}</li>`)
        .join('')}</ul>`,
      '<p class="fine">No commitment. We’ll never share your info.</p>',
    ),
  )
  wireAsk(page)
}
page.insertAdjacentHTML('beforeend', foot(at, '/'))
lettering.then(() => {
  mount(nav('', { base: '/', ask: form ? '#demo' : '/#demo' }))
  document.documentElement.classList.remove('wait')
  if (form && location.hash === '#demo') jump($('#demo').getBoundingClientRect().top + scrollY)
  place.now = at
  document.body.dataset.ready = at
  steer()
})
