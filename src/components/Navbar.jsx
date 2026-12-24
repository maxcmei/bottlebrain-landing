import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Wordmark from './Wordmark'

// This bar is for About and Contact; the homepage has its own
// (src/home/kit.js). sectionLinks open the homepage's feature pages, so
// keep them in step with FEATURES there. A thin divider separates them
// from pageLinks, where future subpages (pricing, comparisons, …) belong.
const sectionLinks = [
  { label: 'Questions', href: '/#questions' },
  { label: 'Photos', href: '/#scanning' },
  { label: 'Descriptions', href: '/#descriptions' },
  { label: 'Requests', href: '/#requests' },
  { label: 'Customers', href: '/#customers' },
  { label: 'Emails', href: '/#emails' },
]

const pageLinks = [{ label: 'About', href: '/about' }]

// The retailer dashboard is a separate app (bottlebrain-dashboard →
// app.bottlebrain.io). Kept out of pageLinks and styled as a quiet ghost
// button so it sits with the action cluster without competing with the
// demo CTA — visitors are prospects, log-in is for shops we already have.
const LOGIN_URL = 'https://app.bottlebrain.io/login'

/*
 * The pill adapts to what's underneath it: dark glass over the dark
 * sections (hero, analytics, footer — anything tagged [data-nav-dark])
 * and warm cream glass over the light ones. `light` drives every
 * color in the bar, all transitioned together over 300ms.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [overDark, setOverDark] = useState(true)
  const [open, setOpen] = useState(false)
  const barRef = useRef(null)
  // A/B: append ?noglass to the URL to strip backdrop-filter and test
  // whether the flicker is Chrome's backdrop-filter scroll glitch
  const noGlass =
    typeof window !== 'undefined' && window.location.search.includes('noglass')

  useEffect(() => {
    // Single-writer rAF loop instead of scroll-event callbacks: one
    // place computes the mode each frame, so event bursts can never
    // race. The mode may flip at most once per FLIP_COOLDOWN ms —
    // rapid flicker is mechanically impossible, and any transient
    // mis-read self-corrects on a later frame as a calm, single change.
    const FLIP_COOLDOWN = 250
    let targets = []
    let dark = true
    let lastFlip = 0
    let raf

    const loop = () => {
      setScrolled(window.scrollY > 20)
      if (!targets.length) targets = Array.from(document.querySelectorAll('[data-nav-dark]'))
      const rect = barRef.current?.getBoundingClientRect()
      const mid = rect ? rect.top + rect.height / 2 : 51
      // Hysteresis by inflating (dark) / deflating (light) the dark
      // rects — stable for both top and bottom edges, unlike a
      // shifted trigger line.
      const H = dark ? 10 : -10
      const nowDark = targets.some((el) => {
        const r = el.getBoundingClientRect()
        return r.top - H < mid && r.bottom + H > mid
      })
      const now = performance.now()
      if (nowDark !== dark && now - lastFlip >= FLIP_COOLDOWN) {
        dark = nowDark
        lastFlip = now
        setOverDark(nowDark)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const light = scrolled && !overDark
  // one inherited color drives the whole wordmark (text + masked glass)
  const brandColor = light ? '#8b1a3a' : '#fdfbf8'

  return (
    // viewport-fit=cover lets the page run under the iOS status bar (so
    // Safari's glass chrome samples cellar-dark instead of white); the
    // nav must then respect the safe-area inset or it hides behind the
    // clock/Dynamic Island. Desktop: env() is 0, max() keeps the 1rem.
    <nav
      className="fixed left-4 right-4 z-50"
      style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
    >
      <div
        ref={barRef}
        // translateZ(0): community-verified mitigation for Chrome's
        // backdrop-filter scroll flicker — keeps the pill on a stable,
        // pre-promoted compositor layer
        style={{ borderRadius: 9999, transform: 'translateZ(0)' }}
        className={`mx-auto max-w-5xl px-7 py-3.5 flex items-center justify-between transition-[background-color,border-color] duration-200 ${
          noGlass
            ? light
              ? 'bg-cream-50 shadow-lg shadow-wine-950/[0.16] border border-white/50'
              : scrolled
                ? 'bg-wine-950 shadow-lg shadow-wine-950/[0.16] border border-white/10'
                : 'bg-wine-950/80 border border-white/[0.08]'
            : light
              ? 'bg-cream-50/70 backdrop-blur-xl shadow-lg shadow-wine-950/[0.16] border border-white/50'
              : scrolled
                ? 'bg-wine-950/45 backdrop-blur-xl shadow-lg shadow-wine-950/[0.16] border border-white/10'
                : 'bg-white/[0.05] backdrop-blur-sm border border-white/[0.08]'
        }`}
      >
        <a
          href="/"
          className="shrink-0"
          style={{ color: brandColor, transition: 'color 0.2s ease' }}
        >
          <Wordmark className="text-xl" />
        </a>

        {/* lg, not md: the full row (wordmark + 5 links + 2 buttons) needs
            ~790px of pill and only has ~680 at the md floor — at 768 the
            links wrapped to two lines and collided with the wordmark
            (pre-existing; the Log in button made it worse). 768–1023 now
            gets the mobile sheet instead, which fits everything. */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5 whitespace-nowrap">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative text-sm font-semibold transition-colors duration-200 ${
                light ? 'text-wine-900' : 'text-white/90'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  light ? 'bg-wine-800' : 'bg-white/70'
                }`}
              />
            </a>
          ))}
          <span
            aria-hidden="true"
            className={`h-4 w-px transition-colors duration-200 ${
              light ? 'bg-wine-900/25' : 'bg-white/25'
            }`}
          />
          {pageLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative text-sm font-semibold transition-colors duration-200 ${
                light ? 'text-wine-900' : 'text-white/90'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  light ? 'bg-wine-800' : 'bg-white/70'
                }`}
              />
            </a>
          ))}
          <div className="flex items-center gap-2">
            <a
              href={LOGIN_URL}
              className={`text-sm font-semibold px-4 py-2.5 rounded-full border cursor-pointer transition-colors duration-150 ${
                light
                  ? 'border-wine-900/25 text-wine-900 hover:bg-wine-900/[0.06]'
                  : 'border-white/25 text-white/90 hover:bg-white/10'
              }`}
            >
              Log in
            </a>
            {/* 150ms: quick enough that the inversion's low-contrast
                midpoint lasts ~2 frames, slow enough to feel eased */}
            <a
              href="/#demo"
              // border-transparent: matches Log in's 1px border so both
              // pills are the same height
              className={`text-sm font-semibold px-5 py-2.5 rounded-full border border-transparent cursor-pointer transition-colors duration-150 ${
                light
                  ? 'bg-wine-800 text-white hover:bg-wine-900'
                  : 'bg-cream-50 text-wine-900 hover:bg-white'
              }`}
            >
              Get a Demo
            </a>
          </div>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-1 transition-colors duration-200 cursor-pointer ${
            light ? 'text-ink-900' : 'text-white'
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-auto max-w-5xl mt-2 rounded-3xl bg-cream-50 shadow-xl p-6 space-y-1"
          >
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-semibold text-ink-900 hover:text-wine-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="my-2 h-px bg-ink-900/10" aria-hidden="true" />
            {pageLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-semibold text-ink-900 hover:text-wine-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#demo"
              onClick={() => setOpen(false)}
              className="block mt-4 text-center bg-wine-800 text-white py-3 rounded-full font-semibold hover:bg-wine-900 transition-colors"
            >
              Get a Demo
            </a>
            <a
              href={LOGIN_URL}
              onClick={() => setOpen(false)}
              className="block mt-2 text-center border border-ink-900/20 text-ink-900 py-3 rounded-full font-semibold hover:bg-ink-900/[0.04] transition-colors"
            >
              Log in
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
