// The landing page and six feature pages (#questions, #scanning, ...). One bar serves all of them. It stays at the top of the screen and keeps still.
import Lenis from 'lenis'
import { $, $$, leave, calm, nav, footer, clamp, FEATURES } from './kit.js'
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
  dock = $('#dock'),
  veil = $('#veil'),
  root = document.documentElement
let lenis,
  turn = 0,
  bar,
  here = '',
  clicked = false
const left = {}
// Each section brings its own styles. They go last in the head so they win over base.css and page.css.
const look = document.head.appendChild(document.createElement('style'))
look.id = 'look'
history.scrollRestoration = 'manual'
if (!calm) {
  lenis = new Lenis({
    lerp: 0.115,
    prevent: (n) => n.closest?.('.screen') && n.scrollHeight > n.clientHeight + 2,
  })
  const f = (t) => {
    lenis.raf(t)
    requestAnimationFrame(f)
  }
  requestAnimationFrame(f)
}
const jump = (y) => {
  lenis?.scrollTo(y, { immediate: true, force: true })
  scrollTo({ top: y, behavior: 'instant' })
}

/* ---- getting around ---- */
// A short trip glides. A long one blinks and glides the last bit, so nobody watches twenty screens fly by.
async function glide(el) {
  const y = clamp(el ? el.getBoundingClientRect().top + scrollY : 0, 0, root.scrollHeight - innerHeight),
    far = Math.abs(y - scrollY) > innerHeight * 2.5
  if (calm) return jump(y)
  if (far) {
    await veil.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 170,
      easing: 'ease-out',
      fill: 'forwards',
    }).finished
    jump(clamp(y + (y < scrollY ? 1 : -1) * innerHeight * 0.55, 0, root.scrollHeight - innerHeight))
    veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out', fill: 'forwards' })
  }
  return new Promise((r) => {
    if (lenis) lenis.scrollTo(y, { duration: far ? 0.8 : 1, force: true, onComplete: r })
    else {
      scrollTo({ top: y, behavior: 'smooth' })
      setTimeout(r, 700)
    }
  })
}
let opened = 0
const menu = (open) => {
  const b = $('.mnb', bar),
    m = $('.mnu', bar)
  if (m.hidden === !open) return
  m.hidden = !open
  opened = scrollY
  bar.classList.toggle('open', open)
  b.setAttribute('aria-expanded', open)
  b.textContent = open ? 'Close' : 'Menu'
}
document.addEventListener('click', async (e) => {
  if (e.target.closest('.mnb')) return menu($('.mnu', bar).hidden)
  if (!e.target.closest('.mnu')) menu(false)
  if (e.target.closest('a[href^="#"]')) clicked = true
  const a = e.target.closest('[data-to]')
  if (!a) return
  e.preventDefault()
  clicked = false
  const t = a.dataset.to
  await glide(t === 'top' ? null : $('#' + t))
  if (t === 'page') page.focus({ preventScroll: true })
  if (t === 'demo' && matchMedia('(hover:hover)').matches) $('form.ask input').focus({ preventScroll: true })
})
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('.mnu', bar).hidden) {
    menu(false)
    $('.mnb', bar).focus()
  }
})
// Remember where the pointer came in and went out, so the wine spreads from there and drains back to there.
for (const ev of ['pointerover', 'pointerout'])
  document.addEventListener(ev, (e) => {
    const b = e.target.closest?.('.go')
    if (!b || b.contains(e.relatedTarget)) return
    const r = b.getBoundingClientRect()
    b.style.setProperty('--mx', clamp((e.clientX - r.x) / r.width) * 100 + '%')
    b.style.setProperty('--my', clamp((e.clientY - r.y) / r.height) * 100 + '%')
  })

/* ---- the bar ---- */
// Clear at the very top, frosted glass after that. Nothing else about it changes. The logo takes you back up, and a small arrow beside it says so.
function steer() {
  if (!bar || !here) return
  const y = Math.max(0, scrollY)
  left[here] = y
  bar.classList.toggle('on', y > 8)
  bar.classList.toggle('deep', y > innerHeight * 0.6)
  if (Math.abs(y - opened) > 40) menu(false)
}
addEventListener('scroll', steer, { passive: true })

// Nothing goes on the page until the lettering is here. Letters that swap halfway change every size around them.
// If it is very late, the page shows without it.
const glass = new Image() // the wine glass in the logo
glass.crossOrigin = 'anonymous'
glass.src = '/art/glass-mark.png'
const lettering = Promise.race([
  Promise.all(
    ['400 17px "Rethink Sans"', '800 21px "Epilogue"', '400 17px "Geist"']
      .map((f) => document.fonts.load(f))
      .concat(glass.decode()),
  ).catch(() => {}),
  new Promise((r) => setTimeout(r, 3000)),
])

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
  here = ''
  delete document.body.dataset.ready
  document.body.dataset.page = f ? 'feature' : 'home'
  await lettering
  if (mine !== turn) return
  // From here until the first section has started is one go, so the first thing anyone sees already has its final size.
  document.title = f ? FEATURES.find(([o]) => o === k)[1] + ' | BottleBrain' : TITLE
  look.textContent = ms.map((m) => m.css).join('\n')
  dock.innerHTML = nav(f ? k : '')
  bar = dock.firstElementChild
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
  here = k
  document.body.dataset.ready = k
  steer()
  // Other pages link straight to the demo form with /#demo.
  if (h === 'demo' && !back) jump($('#demo').getBoundingClientRect().top + scrollY)
}
addEventListener('hashchange', () => {
  const back = !clicked
  clicked = false
  show(back)
})
show()
