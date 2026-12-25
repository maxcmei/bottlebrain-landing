// Shared pieces: scrolling, "play once when seen", animation loops that stop off screen, icons, and rebuilt dashboard screens.
import { match, RULES, WINES, ORDER, ALL, SEGMENTS, UNMET, PEOPLE, TASTES, buyers } from './data.js'
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const $ = (q, r = document) => r.querySelector(q),
  $$ = (q, r = document) => [...r.querySelectorAll(q)]
export const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms))
// How long a line has to stay up before it may change by itself: never under two seconds, and longer when there's more to read.
export const read = (t) => Math.max(2000, 900 + 240 * t.trim().split(/\s+/).length)
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t,
  span = (t, a, b) => {
    const k = clamp((t - a) / (b - a))
    return k * k * (3 - 2 * k)
  }
let undo = []
export const onLeave = (f) => undo.push(f)
export const leave = () => {
  undo.forEach((f) => f())
  undo = []
}
export const listen = (el, ev, f, o) => {
  el.addEventListener(ev, f, o)
  onLeave(() => el.removeEventListener(ev, f, o))
}
export const once = (el, f, at = 0.35) => {
  if (!el) return
  const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && (io.disconnect(), f()), {
    threshold: at,
  })
  io.observe(el)
  onLeave(() => io.disconnect())
}
// Runs f(seconds, delta) every frame, only while el is on screen.
export const loop = (el, f) => {
  let id = 0,
    on = false,
    last = 0
  const tick = (now) => {
    if (!on) return
    const t = now / 1000,
      dt = Math.min(0.05, last ? t - last : 0.016)
    last = t
    f(t, dt)
    id = requestAnimationFrame(tick)
  }
  const io = new IntersectionObserver((es) => {
    const v = es[es.length - 1].isIntersecting
    if (v && !on) {
      on = true
      last = 0
      id = requestAnimationFrame(tick)
    }
    if (!v) {
      on = false
      cancelAnimationFrame(id)
    }
  })
  io.observe(el)
  onLeave(() => {
    on = false
    cancelAnimationFrame(id)
    io.disconnect()
  })
}
// Plays f(0..1) once, on its own clock, when `seen` comes into view. stops is a list of [how far, how many milliseconds]. It never holds the page, and it waits if you look away.
export const reel = (el, seen, stops, f, at = 0.5) => {
  if (calm) return f(1)
  let i = 0,
    k = 0,
    on = false
  f(0)
  once(seen, () => (on = true), at)
  loop(el, (t, dt) => {
    if (!on || i >= stops.length) return
    const from = i ? stops[i - 1][0] : 0,
      [to, ms] = stops[i]
    k = Math.min(1, k + (dt * 1000) / ms)
    f(from + (to - from) * k)
    if (k === 1) {
      i++
      k = 0
    }
  })
}
// Gets a section's pictures unpacked before you reach it, so none of them blinks the first time it shows.
export const warm = (el) => {
  const io = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return
      io.disconnect()
      $$('img', el).forEach((m) => m.decode?.().catch(() => {}))
    },
    { rootMargin: '150% 0px' },
  )
  io.observe(el)
  onLeave(() => io.disconnect())
}
export const sized = (el, f) => {
  const ro = new ResizeObserver(() => f(el.clientWidth, el.clientHeight))
  ro.observe(el)
  onLeave(() => ro.disconnect())
  f(el.clientWidth, el.clientHeight)
}
export const count = (el, to, ms = 700) => {
  const from = +(el.dataset.n || 0),
    t0 = performance.now(),
    k = (el._c = (el._c || 0) + 1)
  el.dataset.n = to
  if (calm) return void (el.textContent = to.toLocaleString())
  const go = (t) => {
    if (el._c !== k) return
    const p = clamp((t - t0) / ms),
      e = 1 - (1 - p) ** 4
    el.textContent = Math.round(mix(from, to, e)).toLocaleString()
    if (p < 1) requestAnimationFrame(go)
  }
  requestAnimationFrame(go)
}
export const type = async (el, text, ms = 14) => {
  const k = (el._t = (el._t || 0) + 1)
  if (calm) return void (el.textContent = text)
  el.textContent = ''
  const parts = text.split(/(?<=\s)/)
  for (const p of parts) {
    if (el._t !== k) return
    el.textContent += p
    await wait(ms * p.length)
  }
}
const I = {
  grid: 'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7',
  users:
    'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M3 20c0-3.500 2.700-5.500 6-5.500s6 2 6 5.500M16 5.500a3.200 3.200 0 0 1 0 6.200M17.500 14.800c2.200.7 3.500 2.500 3.500 5.200',
  chat: 'M4 5h16v11H11l-4 4v-4H4z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  pie: 'M12 3a9 9 0 1 0 9 9h-9zM15 3.500A9 9 0 0 1 20.500 9H15z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3.500 2',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  plus: 'M12 5v14M5 12h14',
  x: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  phone: 'M7 3h10v18H7zM11 18h2',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  pause: 'M8.500 5v14M15.500 5v14',
  play: 'M8 5l11 7-11 7z',
  again: 'M4 4.500v5h5M4.700 9.500a8 8 0 1 1-.500 4.500',
}
export const icon = (n, s = 18) =>
  `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`
export const PHONE = matchMedia('(max-width:860px) and (min-height:521px),(max-width:559px)')
export const phone = () => PHONE.matches
export const mark =
  '<span class="mark" role="img" aria-label="BottleBrain">BottleBra<i aria-hidden="true"></i>n</span>'
// The six features. Each has its own page and its own color, used everywhere that feature shows up.
export const FEATURES = [
  ['questions', 'Questions', '#bfe3dc', 'chat', 'Answers on your website, from your own shelves.'],
  ['scanning', 'Photos', '#cfe0f8', 'camera', 'A clean, straight picture of every bottle.'],
  ['descriptions', 'Descriptions', '#ffd9a8', 'file', 'A first draft for every wine that’s missing one.'],
  ['requests', 'Requests', '#ffc4cb', 'target', 'What people asked for and you didn’t have.'],
  ['customers', 'Customers', '#dccbf5', 'users', 'Groups built from what people actually buy.'],
  ['emails', 'Emails', '#ffb9a5', 'mail', 'The right bottle, to the people who’d want it.'],
]
// The dashboard is its own app.
const LOGIN = 'https://app.bottlebrain.io/login'
export const tone = (id) => FEATURES.find((f) => f[0] === id)[2]
export const more = (id, t) => `<a class="more" href="#${id}">${t}${icon('arrow', 17)}</a>`
// Every demo button on the site is this one: same words, same place to go, and it fills with wine from wherever your pointer comes in.
const roll =
  '<span class="t"><span>Request a demo</span><span aria-hidden="true">Request a demo</span></span>'
export const demo = (c = '', to = '#demo') =>
  `<a class="btn go ${c}" ${to === '#demo' ? 'data-to="demo" ' : ''}href="${to}">${roll}</a>`
// base is '/' on About and Contact, which are files of their own: from there every link goes back to the homepage's file first.
export const nav = (at = '', { base = '', ask = '#demo' } = {}) =>
  `<header class="nav">${base ? `<a href="/" class="home">${mark}</a>` : `<a href="#${at ? 'home' : 'top'}" class="home" ${at ? '' : 'data-to="top" title="Back to the top"'}>${mark}<svg class="ua" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.500M6 11.500l6-6 6 6"/></svg></a>`}<nav aria-label="Features">${FEATURES.map(([id, t, c]) => `<a href="${base}#${id}"${id === at ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div class="nav-end"><a class="login" href="${LOGIN}">Log in</a>${demo('small', ask)}<button class="mnb" aria-expanded="false">Menu</button></div><div class="mnu" hidden>${FEATURES.map(([id, t, c, i, d]) => `<a href="${base}#${id}" style="--c:${c}"><i>${icon(i, 20)}</i><span><b>${t}</b>${d}</span></a>`).join('')}</div></header>`
export const ending = (h, p, points = '', fine = '') =>
  `<section class="end" id="demo"><div class="wrap"><h2>${h}</h2><p>${p}</p>${points}<form class="ask" novalidate><div><label for="ask-name">Full name</label><input id="ask-name" name="name" type="text" autocomplete="name" placeholder="Your full name"><p class="er" id="ask-name-er" hidden></p></div><div><label for="ask-shop">Shop name</label><input id="ask-shop" name="organization" type="text" autocomplete="organization" placeholder="Your shop name"><p class="er" id="ask-shop-er" hidden></p></div><div><label for="ask-mail">Email</label><input id="ask-mail" name="email" type="email" autocomplete="email" placeholder="you@shop.com"><p class="er" id="ask-mail-er" hidden></p></div><button class="btn go">${roll}</button>${fine}</form><p class="said" role="status"></p></div></section>`
export const foot = (at = '', base = '') =>
  `<footer class="foot"><div class="wrap"><div class="f1">${mark}<nav aria-label="All pages">${FEATURES.map(([id, t]) => `<a href="${base}#${id}">${t}</a>`).join('')}${[
    ['about', 'Our story'],
    ['contact', 'Contact'],
  ]
    .map(([id, t]) => `<a href="/${id}"${id === at ? ' aria-current="page"' : ''}>${t}</a>`)
    .join(
      '',
    )}<a href="${LOGIN}">Log in</a></nav></div><div class="f2"><span>${base ? '' : 'Names, wines, prices and counts on this page are examples.'}</span><a href="https://www.petitphilippe.com/" rel="noopener">See it live at Petit Philippe</a><button data-to="top">Back to the top${icon('up', 16)}</button></div></div></footer>`
export const footer = (h, p) => ending(h, p) + foot()
export const shot = (k, alt) =>
  `<img class="btl" src="/art/tile-${k}-s.webp" alt="${alt ?? `${WINES[k].name} ${WINES[k].type} ${WINES[k].year}`}" loading="lazy" decoding="async">`
export const money = (n) => '$' + n.toLocaleString()

/* ---------- rebuilt dashboard screens ---------- */
const NAV = [
  [
    null,
    [
      ['overview', 'Overview', 'grid'],
      ['gaps', 'Unmet Demand', 'target'],
      ['desc', 'Descriptions', 'file'],
      ['photos', 'Bottle Photos', 'camera'],
      ['leads', 'Leads', 'chat'],
    ],
  ],
  [
    'Email marketing',
    [
      ['segments', 'Segments', 'pie'],
      ['campaigns', 'Campaigns', 'mail'],
    ],
  ],
]
const card = (t, sub, body, cls = '') =>
  `<section class="card ${cls}"><header><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</header>${body}</section>`
export const segCard = (s) =>
  `<button class="seg" data-seg="${s.name}"><b>${s.name}</b><em>${s.count.toLocaleString()}</em><span>${s.rule}</span></button>`
export const unmet = (n = 5) =>
  `<ol class="unmet">${UNMET.slice(0, n)
    .map(([t, c]) => `<li><span>${t}</span><i style="--w:${(c / 9) * 100}%"></i><b>${c}</b></li>`)
    .join('')}</ol>`
export const emailCard = (k, who) => {
  const w = WINES[k]
  return `<article class="mailcard" style="--tint:${w.tint};--mk:${w.ink}"><div class="mc-top"><span>To</span><b>${who}</b></div><div class="mc-top"><span>Subject</span><b>The new ${w.name} is in</b></div><div class="mc-hero">${shot(k, '')}<h4>You liked the last one.</h4></div><div class="mc-body"><p contenteditable="plaintext-only" spellcheck="false" aria-label="Email text, editable">The ${w.year} ${w.name} landed this week. ${w.long} I put a few aside, so write back if you want one.</p><div class="mc-buy"><span><b>${w.name}</b>${w.type} ${w.year}</span><b>${money(w.price)}</b></div></div></article>`
}
const SCREENS = {
  overview: () =>
    `<div class="two">${card(
      'This week',
      'A few things worth acting on',
      `<div class="todo">${[
        [
          'chat',
          'Call Dana about two Juniper Hill',
          'Asked at 10:04 PM. Wants to pick up tomorrow.',
          'leads',
        ],
        ['target', 'Three people asked for white Rioja', 'Nothing on the shelf under $20.', 'gaps'],
        ['camera', 'Six new photos to look over', 'From this morning’s delivery.', 'photos'],
        [
          'pie',
          `${SEGMENTS[0].count} Nebbiolo buyers have gone quiet`,
          'No purchase in 90 days.',
          'segments',
        ],
      ]
        .map(
          ([i, a, b, go]) =>
            `<button data-go="${go}">${icon(i)}<span><b>${a}</b>${b}</span>${icon('arrow', 15)}</button>`,
        )
        .join('')}</div>`,
    )}${card(
      'What people asked for',
      'Last 30 days',
      `<div class="bars">${[
        ['Gifts', 46],
        ['Dinner tonight', 71],
        ['Under $25', 88],
        ['A wine they had before', 39],
        ['Something new', 54],
      ]
        .map(([t, v]) => `<div><span>${t}</span><i style="--w:${v}%"></i><b>${v}</b></div>`)
        .join('')}</div>`,
    )}</div><div class="ov2">${card('Unmet demand', 'What people asked for and you didn’t have', unmet(3))}</div>`,
  gaps: () =>
    card('Unmet demand', 'What customers asked for that you didn’t have. In their own words.', unmet()),
  desc: () =>
    `<div class="two wide">${card('Needs a description', '42 wines', `<div class="rows">${ORDER.map((k, i) => `<button data-desc="${k}" aria-pressed="${!i}">${shot(k, '')}<span><b>${WINES[k].name}</b>${WINES[k].type} ${WINES[k].year}</span></button>`).join('')}</div>`)}${card('Draft', 'Change anything you like', `<div class="draft"><h4></h4><p contenteditable="plaintext-only" spellcheck="false" aria-label="Draft description, editable"></p><div class="acts"><button class="mini solid" data-keep>${icon('check', 15)}<span>Looks good</span></button><button class="mini" data-again>Try another</button></div></div>`)}</div>`,
  photos: () =>
    card(
      'Ready to look over',
      'Six bottles from this morning',
      `<div class="shots">${ORDER.map((k) => `<button data-photo="${k}" aria-pressed="false">${shot(k, '')}<span>${WINES[k].name}</span><i>${icon('check', 14)}</i></button>`).join('')}</div>`,
    ),
  leads: () =>
    card(
      'Leads',
      'People who left a way to reach them',
      `<div class="rows plain">${[
        ['Dana R.', 'Two Juniper Hill, pick up tomorrow', '10:04 PM'],
        ['Owen T.', 'Case of something sparkling for a wedding', 'Tuesday'],
        ['Lila M.', 'Same Pinot she bought in June', 'Monday'],
      ]
        .map(
          ([a, b, c]) => `<div><i class="ava">${a[0]}</i><span><b>${a}</b>${b}</span><time>${c}</time></div>`,
        )
        .join('')}</div>`,
    ),
  segments: () =>
    card(
      'Segments',
      'Who you can write to, and the rule behind each group',
      ['Your groups', 'Activity', 'Behavior', 'Taste']
        .map(
          (f) =>
            `<h5>${f}</h5><div class="segs">${SEGMENTS.filter((s) => s.family === f)
              .map(segCard)
              .join('')}</div>`,
        )
        .join(''),
    ),
  campaigns: () =>
    `<div class="two wide">${card('New wine', 'Pick one', `<div class="rows">${ORDER.map((k, i) => `<button data-mail="${k}" aria-pressed="${!i}">${shot(k, '')}<span><b>${WINES[k].name}</b>${buyers(k).length} past ${TASTES[WINES[k].taste].name} buyers</span></button>`).join('')}</div>`)}<div class="mailslot">${emailCard('juniper', `${buyers('juniper').length} Cabernet buyers`)}</div></div>`,
}
export const appWindow = (at = 'overview') =>
  `<div class="app" data-at="${at}"><aside><div class="brand">${mark}</div>${NAV.map(([g, items]) => `${g ? `<h6>${g}</h6>` : ''}${items.map(([k, t, i]) => `<button data-go="${k}" aria-current="${k === at ? 'page' : 'false'}">${icon(i)}${t}</button>`).join('')}`).join('')}</aside><main><div class="bar"><b class="ttl">${at}</b><span class="shop">Example Wine Shop</span></div><div class="screen"></div></main></div>`
export function wireApp(app) {
  const main = $('.screen', app),
    titles = Object.fromEntries(NAV.flatMap(([, l]) => l.map(([k, t]) => [k, t])))
  const setDesc = (k, alt) => {
    const w = WINES[k]
    $('.draft h4', app).textContent = `${w.name} ${w.type} ${w.year}`
    type($('.draft p', app), alt ? `${w.short} ${w.long.split('. ').slice(-1)[0]}` : w.long, 7)
    $('.draft', app).dataset.k = k
    $('[data-keep]', app).classList.remove('done')
    $('[data-keep] span', app).textContent = 'Looks good'
  }
  const go = (k) => {
    app.dataset.at = k
    main.innerHTML = SCREENS[k]()
    main.scrollTop = 0
    $('.ttl', app).textContent = titles[k]
    $$('aside [data-go]', app).forEach((b) =>
      b.setAttribute('aria-current', b.dataset.go === k ? 'page' : 'false'),
    )
    main.animate(
      calm
        ? []
        : [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'none' },
          ],
      { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' },
    )
    if (k === 'desc') setDesc('juniper')
  }
  listen(app, 'click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const d = b.dataset
    if (d.go) go(d.go)
    const press = (q) => $$(q, app).forEach((x) => x.setAttribute('aria-pressed', x === b))
    if (d.desc) {
      press('[data-desc]')
      setDesc(d.desc)
    }
    if ('again' in d) setDesc($('.draft', app).dataset.k, !(b._alt = !b._alt) ? 0 : 1)
    if ('keep' in d) {
      b.classList.add('done')
      $('span', b).textContent = 'Saved'
    }
    if (d.photo) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')
    if (d.mail) {
      press('[data-mail]')
      $('.mailslot', app).innerHTML = emailCard(
        d.mail,
        `${buyers(d.mail).length} ${TASTES[WINES[d.mail].taste].name} buyers`,
      )
    }
    if (d.seg) go('campaigns')
  })
  go(app.dataset.at)
  return go
}
export { match, RULES, WINES, ORDER, ALL, SEGMENTS, UNMET, PEOPLE, TASTES, buyers }
