// What every page shares: soft scrolling, the bar and its phone menu, getting around, and waiting for the lettering.
import Lenis from 'lenis'
import { $, calm, clamp } from './kit.js'
const page = $('#page'),
  dock = $('#dock'),
  veil = $('#veil'),
  root = document.documentElement
let lenis, bar
// Which page is up, and how far down each one was left.
export const place = { now: '', left: {} }
export const mount = (html) => {
  dock.innerHTML = html
  bar = dock.firstElementChild
}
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
export const jump = (y) => {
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
  const a = e.target.closest('[data-to]')
  if (!a) return
  e.preventDefault()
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
export function steer() {
  if (!bar || !place.now) return
  const y = Math.max(0, scrollY)
  place.left[place.now] = y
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
export const lettering = Promise.race([
  Promise.all(
    ['400 17px "Rethink Sans"', '800 21px "Epilogue"', '400 17px "Geist"']
      .map((f) => document.fonts.load(f))
      .concat(glass.decode()),
  ).catch(() => {}),
  new Promise((r) => setTimeout(r, 3000)),
])
