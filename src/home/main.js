// The landing page and six feature pages (#questions, #scanning, ...). One bar serves all of them. It stays at the top of the screen and keeps still.
import { $, $$, leave, nav, footer, FEATURES } from './kit.js'
import { place, mount, jump, steer, lettering } from './frame.js'
import { wireAsk } from './ask.js'
import * as names from './m/h-names.js'
import * as answers from './m/s-answers.js'
import * as bottle from './m/s-bottle.js'
import * as scan from './m/s-scan.js'
import * as reasons from './m/s-reasons.js'
import * as desk from './m/s-window.js'
import * as tuesday from './m/s-tuesday.js'
import * as feature from './m/f-page.js'
const HOME = [
    ['h-names', names],
    ['s-answers', answers],
    ['s-bottle', bottle],
    ['s-scan', scan],
    ['s-reasons', reasons],
    ['s-window', desk],
    ['s-tuesday', tuesday],
  ],
  TITLE = document.title
const page = $('#page'),
  left = place.left
let turn = 0,
  clicked = false
// Each section brings its own styles. They go last in the head so they win over base.css and page.css.
const look = document.head.appendChild(document.createElement('style'))
look.id = 'look'
history.scrollRestoration = 'manual'
// Pictures further down hold back until the opening has its own. On a slow connection they'd all arrive last otherwise.
const later = (html) => html.replace(/<img (?![^>]*loading=)/g, '<img data-later loading="lazy" ')
const rest = () => $$('img[data-later]', page).forEach((m) => (m.loading = 'eager'))

async function show(back) {
  const h = location.hash.slice(1),
    f = FEATURES.some(([o]) => o === h),
    k = f ? h : 'names',
    mine = ++turn,
    parts = f ? [['f-page', feature.page(k)]] : HOME,
    ms = parts.map((x) => x[1])
  leave()
  place.now = ''
  delete document.body.dataset.ready
  document.body.dataset.page = f ? 'feature' : 'home'
  await lettering
  if (mine !== turn) return
  // From here until the first section has started is one go, so the first thing anyone sees already has its final size.
  document.title = f ? FEATURES.find(([o]) => o === k)[1] + ' | BottleBrain' : TITLE
  look.textContent = ms.map((m) => m.css).join('\n')
  mount(nav(f ? k : ''))
  page.innerHTML =
    ms
      .map((m, i) => '<div data-m="' + parts[i][0] + '">' + (i ? later(m.html) : m.html) + '</div>')
      .join('') +
    footer(
      'See it with your own shelf.',
      'Bring a few bottles and a question your customers always ask. We’ll go through them together on the demo.',
    )
  jump(0)
  // The top of the page goes first and gets on screen. The sections below it start one by one after that,
  // unless we're about to land further down, where they all have to be their real height already.
  if (!f)
    requestAnimationFrame(() =>
      Promise.race([names.arrived(), new Promise((r) => setTimeout(r, 8000))]).then(rest),
    )
  const lower = h === 'demo' || (back && left[k])
  for (let i = 0; i < ms.length; i++) {
    ms[i].start(page.children[i])
    if (lower || i === ms.length - 1) continue
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r)))
    if (mine !== turn) return
  }
  wireAsk(page)
  // The browser's Back button puts you where you were, not at the top of a very long page.
  if (back && left[k]) jump(left[k])
  place.now = k
  document.body.dataset.ready = k
  steer()
  // Other pages link straight to the demo form with /#demo.
  if (h === 'demo' && !back) jump($('#demo').getBoundingClientRect().top + scrollY)
}
// Following a link opens a page at its top. Back and Forward put you where you were.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (a) clicked = !a.dataset.to
})
addEventListener('hashchange', () => {
  const back = !clicked
  clicked = false
  show(back)
})
show()
