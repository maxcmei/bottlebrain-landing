// The opening. Five bottles in a bright room. Every few seconds the labels turn around the glass to new names, and the room changes color with them.
// Click a bottle and you can type your own name on its label. It stays there while the rooms change.
import { $, $$, demo, phone as small1, calm, onLeave, listen, sized, wait, clamp, PEOPLE } from '../kit.js'
import { RINGS, STOPS } from '../stage.js'
let mine = null // { i: which bottle, n: the name typed on it }
const KIND = { b_burg: 'neb', b_rose: 'rose', b_champ: 'bubbles', b_bdx: 'cab', b_gold: 'chard' },
  first = (p) => p.name.split(' ')[0],
  RATIO = 2100 / 928,
  ROOMS = ['coral', 'gold', 'lilac', 'green', 'pink']
const pool = Object.fromEntries(
  Object.entries(KIND).map(([b, k]) => {
    const s = new Set(),
      l = []
    for (const p of PEOPLE) {
      const c = p.by[k] || 0
      if (c >= 9 && c <= 36 && !s.has(first(p)) && first(p).length < 7) {
        s.add(first(p))
        l.push({ n: first(p), c })
      }
    }
    if (b === 'b_burg') l.sort((x, y) => (y.n === 'Ruth') - (x.n === 'Ruth'))
    return [b, l]
  }),
)
// Why that name is on that bottle. Each bottle has a few reasons and takes them in turn: things they bought, asked for, or came in for.
const WHY = [
  [
    (c) => `Bought ${c} Nebbiolos from you. A new one just came in.`,
    () => 'Asked for a Barolo last month. You didn’t have one. Now you do.',
    () => 'Hasn’t been in for 90 days. This is the bottle to write about.',
    () => 'Comes to all your tastings. You’re pouring this on Saturday.',
  ],
  [
    (c) => `${c} bottles of rosé since last summer. This year’s is here.`,
    () => 'Wanted something cold for the patio, under $20.',
    () => 'Drinks rosé in January too. A good one to tell first.',
  ],
  [
    (c) => `Buys Champagne ${c > 15 ? 'by the case' : 'for every birthday'}. You just got more.`,
    () => 'You only got twelve bottles. This is who hears first.',
    () => 'Asked your website what to pour at a wedding.',
  ],
  [
    () => 'Asked your website for a Cabernet to go with lamb.',
    () => 'Wrote at 10 at night. Wants two, and picks up tomorrow.',
    (c) => `Bought ${c} Cabernets from you, then went quiet.`,
  ],
  [
    () => 'Asked your website for a Chardonnay under $30.',
    () => 'Needed a gift by Friday. Your website suggested this.',
    (c) => `${c} Chardonnays so far. You just got one they haven’t tried.`,
    () => 'Likes Chardonnay, but not too much oak.',
  ],
]
// Label art. Each draws the picture half of a label; the name always sits underneath in the same place.
const wave = (x, w, y, a, f, o, to) => {
  x.beginPath()
  x.moveTo(0, to)
  for (let i = 0; i <= w; i += 8) x.lineTo(i, y + Math.sin((i / w) * f + o) * a)
  x.lineTo(w, to)
  x.fill()
}
const ART = [
  (x, w, h, a, b) => {
    x.fillStyle = a
    x.beginPath()
    x.arc(w / 2, h * 0.36, h * 0.24, 0, 7)
    x.fill()
    x.fillStyle = b
    for (let i = 0; i < 6; i++) x.fillRect(0, h * 0.385 + i * h * 0.036, w, 3 + i * 2.4)
  },
  (x, w, h, a, b, c) => {
    ;[a, c, b].forEach((q, i) => {
      x.fillStyle = q
      wave(x, w, h * (0.22 + i * 0.11), h * (0.055 - i * 0.008), 5.4, i * 1.9, h * 0.54)
    })
  },
  (x, w, h, a, b, c) => {
    const n = 5,
      s = w / n
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < n; i++) {
        x.fillStyle = (i + j) % 3 === 0 ? a : (i + j) % 3 === 1 ? c : b
        x.beginPath()
        ;(i + j) % 2
          ? x.arc(i * s, h * 0.06 + (j + 1) * s, s, -Math.PI / 2, 0)
          : x.arc((i + 1) * s, h * 0.06 + j * s, s, Math.PI / 2, Math.PI)
        x.lineTo((i + ((i + j) % 2 ? 0 : 1)) * s, h * 0.06 + (j + ((i + j) % 2 ? 1 : 0)) * s)
        x.fill()
      }
  },
  (x, w, h, a, b, c) => {
    x.lineWidth = h * 0.034
    for (let i = 0; i < 6; i++) {
      x.strokeStyle = [a, c][i % 2]
      x.beginPath()
      x.arc(w / 2, h * 0.53, h * (0.07 + i * 0.07), Math.PI, 0)
      x.stroke()
    }
  },
  (x, w, h, a, b, c) => {
    for (let i = 0; i < 9; i++) {
      x.fillStyle = [a, c, a][i % 3]
      const s = w / 9
      x.fillRect(
        i * s,
        h * (0.08 + 0.16 * Math.abs(Math.sin(i * 0.9 + 0.5))),
        s * 0.62,
        h * 0.46 - h * 0.16 * Math.abs(Math.sin(i * 0.9 + 0.5)),
      )
    }
  },
]
// paper, ink, two print colors
const PRINT = {
  coral: [
    ['#fff6ea', '#5a1420', '#e4472f', '#f2a43c'],
    ['#7a1230', '#ffe9dd', '#ff8d6b', '#f7c46a'],
    ['#fff6ea', '#1c3557', '#2f6fb5', '#e4472f'],
    ['#ffd9a0', '#5a1420', '#c22f35', '#7a1230'],
    ['#fff6ea', '#1f4a3a', '#2f8a68', '#f2a43c'],
  ],
  gold: [
    ['#fffaf0', '#4a2410', '#e0792b', '#c22f35'],
    ['#1f4a3a', '#fff0cf', '#f2b632', '#7fbf9a'],
    ['#fffaf0', '#5a1636', '#d9477a', '#e0792b'],
    ['#d8452e', '#fff3e2', '#ffd06b', '#7a1230'],
    ['#fffaf0', '#1c3557', '#3f7fc4', '#f2b632'],
  ],
  lilac: [
    ['#fffaf4', '#3b1c5a', '#7a4bc2', '#e8739a'],
    ['#3b1c5a', '#f6eaff', '#c79bf2', '#ffb36b'],
    ['#ffe4a3', '#4a2410', '#e0792b', '#7a4bc2'],
    ['#fffaf4', '#5a1636', '#d9477a', '#f2b632'],
    ['#f7b7c9', '#5a1636', '#b22a5c', '#7a4bc2'],
  ],
  green: [
    ['#fffaee', '#1f4a3a', '#2f8a58', '#c9d94a'],
    ['#fffaee', '#5a1420', '#e4472f', '#f2a43c'],
    ['#1f4a3a', '#f3f7dc', '#9fce7a', '#f2d24b'],
    ['#ffd9c9', '#5a1420', '#d8452e', '#2f8a58'],
    ['#fffaee', '#1c3557', '#3f7fc4', '#2f8a58'],
  ],
  pink: [
    ['#fffaf4', '#5a1636', '#d02f63', '#f49a4c'],
    ['#a3163f', '#ffe7ea', '#ff9db0', '#ffd06b'],
    ['#fffaf4', '#1f4a3a', '#2f8a68', '#d02f63'],
    ['#ffd06b', '#5a1636', '#d02f63', '#7a1230'],
    ['#fffaf4', '#3b1c5a', '#7a4bc2', '#f49a4c'],
  ],
}
const label = (ring, room, i, name) => {
  const [p, ink, a, c] = PRINT[room][i],
    w = 520,
    h = Math.round(w * ring.ratio),
    v = document.createElement('canvas'),
    x = v.getContext('2d')
  v.width = w
  v.height = h
  x.fillStyle = p
  x.fillRect(0, 0, w, h)
  x.save()
  x.beginPath()
  x.rect(0, 0, w, h * (h < w ? 0.5 : 0.54))
  x.clip()
  ART[(i + ROOMS.indexOf(room)) % 5](x, w, h, a, p, c)
  x.restore()
  x.fillStyle = ink
  x.textAlign = 'center'
  const low = h < w
  x.font = `${low ? 56 : 62}px "Hedvig Letters Serif"`
  x.fillText('for', w / 2, h * (low ? 0.625 : 0.642))
  let s = low ? 150 : 172
  do x.font = `${(s -= 4)}px "Hedvig Letters Serif"`
  while (x.measureText(name).width > w * 0.86)
  x.fillText(name, w / 2, h * (low ? 0.9 : 0.885))
  v.size = s / h
  v.line = low ? 0.9 : 0.885
  v.ink = ink
  return v
}
export const css = `
.h1n{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:clamp(98px,14svh,164px);--ink:#2a0d16;--soft:#57232f;--line:rgba(60,10,25,.2);color:var(--ink)}.h1n>*{position:relative;z-index:2}.h1n h1{max-width:none}.h1n .lede{max-width:37em;color:var(--ink)}.h1n>.btn{margin-top:22px}
.h1n .stg1{position:absolute;inset:0;z-index:0;--iw:calc(var(--ih)*2100/928)}.h1n .rm1{position:absolute;inset:0;opacity:0}.h1n .rm1.was{opacity:1}.h1n .rm1.on{opacity:1;z-index:1;transition:opacity 1.1s ease}.h1n .rm1 i{position:absolute;bottom:0;height:calc(var(--ih) + 1px);width:calc(50% - var(--iw)/2 + 1px)}.h1n .rm1 i+i{right:0}.h1n .rm1 i:first-child{left:0}.h1n .rm1 img{position:absolute;left:50%;bottom:0;height:var(--ih);width:auto;max-width:none;aspect-ratio:2100/928;translate:-50% 0}
.h1n .lbs{position:absolute;z-index:2;left:50%;bottom:0;height:var(--ih);aspect-ratio:2100/928;translate:-50% 0}.h1n .rm1 i,.h1n .rm1 img,.h1n .lbs{transition:opacity .45s}.h1n .wait{opacity:0}.h1n .lbs canvas{position:absolute}.h1n .lbs button{position:absolute;border-radius:20px;cursor:text}.h1n .nm{position:absolute;z-index:3;border:0;padding:0;margin:0;background:none;color:transparent;text-align:center;font-family:"Hedvig Letters Serif",serif;line-height:1.2;outline:none;letter-spacing:0}.h1n .nm::selection{background:rgba(139,18,56,.18);color:transparent}
.h1n .who{position:absolute;left:var(--wx,0);top:var(--wy,0);width:var(--wd,230px);translate:0 -50%;text-align:left;pointer-events:none}.h1n .who.lf{text-align:right}.h1n .who b,.h1n .who span{display:block;opacity:0;transform:translateY(6px);transition:opacity .28s,transform .28s}.h1n .who b{font-weight:500;font-size:25px;letter-spacing:-.035em;line-height:1.1}.h1n .who span{font-size:16.5px;line-height:1.38;letter-spacing:-.01em;margin-top:5px;text-wrap:balance}.h1n .who.on b,.h1n .who.on span{opacity:1;transform:none;transition:opacity .5s .32s,transform .7s cubic-bezier(.16,1,.3,1) .32s}.h1n .who.on span{transition-delay:.42s}
.h1n .who i{position:absolute;top:50%;left:calc(100% + 16px);width:var(--wl,60px);height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .28s}.h1n .who i::after{content:"";position:absolute;right:-4px;top:-3.25px;width:8px;height:8px;border-radius:50%;background:currentColor}.h1n .who:not(.lf) i{left:auto;right:calc(100% + 16px);transform-origin:100% 50%}.h1n .who:not(.lf) i::after{right:auto;left:-4px}.h1n .who.on.ln i{transform:scaleX(1);transition:transform .55s cubic-bezier(.5,0,.1,1)}
@media(max-height:520px) and (min-width:560px){.h1n{min-height:600px;padding-top:84px}}@media(max-width:860px){.h1n h1,.h1n .lede{padding-inline:20px}}
.h1n.sm .who{position:relative;left:auto;top:auto;translate:none;width:min(19em,100% - 48px);text-align:center;margin-top:20px;min-height:74px;z-index:2}.h1n.sm .who b{font-size:20px}.h1n.sm .who span{font-size:15.5px;margin-top:2px}.h1n.sm .who i{display:none}
`
export const html = `<section class="hero h1n" id="top"><h1>Every bottle has somebody’s name on it.</h1><p class="lede">BottleBrain helps you tell the right people when their kind of wine comes in, and helps everyone else find theirs on your website.</p>${demo()}
<div class="who lf" aria-hidden="true"><b></b><span></span><i></i></div><div class="stg1" role="img" aria-label="Five wine bottles with customers’ names printed on their labels">${ROOMS.map((r, i) => `<div class="rm1${i ? '' : ' on'}" data-r="${r}" style="background:linear-gradient(90deg,${STOPS[r].t.map((c, j) => `${c} calc(50% + var(--iw)*${(j / 13 - 0.5).toFixed(4)})`).join(',')})">${[STOPS[r].l, STOPS[r].r].map((c) => `<i${i ? '' : ' class="wait"'} style="background:linear-gradient(${c.join(',')})"></i>`).join('')}<img ${i ? 'data-' : 'class="wait" fetchpriority="high" '}src="/art/stage-${r}.webp" alt=""></div>`).join('')}<div class="lbs wait" aria-hidden="true"></div></div><input class="nm" hidden maxlength="10" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Your name, for the label"></section>`
// Settles once the opening's own pictures are in, so the rest of the page can start on its own.
let mine1 = Promise.resolve()
export const arrived = () => mine1
export async function start(el) {
  const H = $('.h1n', el),
    S = $('.stg1', el),
    box = $('.lbs', el),
    rooms = $$('.rm1', el),
    band = new Image()
  let live = true,
    room = 0,
    ih = 0
  onLeave(() => (live = false))
  band.fetchPriority = 'high'
  band.src = '/art/stage-band.webp'
  const cv = RINGS.map((r) => {
      const c = document.createElement('canvas'),
        b = document.createElement('button')
      b.tabIndex = -1
      box.append(c, b)
      return { r, c, b, x: c.getContext('2d'), s: document.createElement('canvas'), t: 1, at: 0 }
    }),
    names = RINGS.map(() => ''),
    who = $('.who', el),
    inp = $('.nm', el),
    hand = matchMedia('(pointer:coarse)').matches ? 'Tap' : 'Click',
    cnt = RINGS.map(() => 0),
    nth = RINGS.map(() => 0),
    spot = [],
    next = RINGS.map((_, i) => (i ? i * 3 : 0))
  const name = (i) => {
    const p = pool[RINGS[i].k]
    let q
    do q = p[next[i]++ % p.length]
    while (names.includes(q.n))
    cnt[i] = q.c
    return (names[i] = q.n)
  }
  let offer = -1
  const pick = (i) => {
    if (mine?.i === i) return (names[i] = mine.n)
    if (offer === i) {
      offer = -1
      return (names[i] = 'you')
    }
    return name(i)
  }
  const words = (i) =>
    mine?.i === i
      ? mine.n
        ? [mine.n, 'This one’s yours. Now picture one for every regular.']
        : ['Your name?', 'Type it. It goes right on the label.']
      : names[i] === 'you'
        ? ['You?', hand + ' a bottle to put your name on it.']
        : [names[i], WHY[i][nth[i]++ % WHY[i].length](cnt[i])]
  // The little note beside the bottles. It names one label at a time and says why.
  let tell0 = 0
  const hush = () => {
      tell0++
      who.classList.remove('on')
    },
    tell = async (i, after = 0) => {
      hush()
      const me = tell0
      await wait(calm ? 0 : Math.max(300, after))
      if (!live || me !== tell0) return
      const [a, b] = words(i)
      $('b', who).textContent = a
      $('span', who).textContent = b
      const s = spot[i < 3 ? 0 : 1]
      if (s) {
        who.classList.toggle('lf', i < 3)
        who.classList.toggle('ln', i === 0 || i === 4)
        for (const k in s) who.style.setProperty(k, s[k])
      }
      void who.offsetWidth
      who.classList.add('on')
    }
  // Angle a (radians, 0 faces you) to a place on the bottle, for the top and bottom edge of the paper.
  const at = (l, a) => {
    const f = clamp((a / (Math.PI / 180) + 90) / 5, 0, 35.999),
      i = Math.floor(f),
      t = f - i
    return [l[i][0] + (l[i + 1][0] - l[i][0]) * t, l[i][1] + (l[i + 1][1] - l[i][1]) * t]
  }
  const wrap = (o, tex, turn, W, Hh, x) => {
    const { r } = o,
      n = 72,
      st = (r.half * 2) / n
    for (let j = 0; j < n; j++) {
      const a = -r.half + j * st + turn,
        b = a + st
      if (b < -1.55 || a > 1.55) continue
      const p = at(r.top, a),
        q = at(r.top, b),
        m = at(r.bot, a),
        x0 = p[0] * W - o.X,
        x1 = q[0] * W - o.X
      if (x1 - x0 < 0.02) continue
      x.drawImage(
        tex,
        (j / n) * tex.width,
        0,
        tex.width / n,
        tex.height,
        x0,
        p[1] * Hh - o.Y,
        x1 - x0 + 0.7,
        (m[1] - p[1]) * Hh,
      )
    }
  }
  const draw = (o) => {
    const { c, x, s } = o
    if (!c.width || !o.now) return
    const W = o.W,
      Hh = o.Hh,
      e = o.t >= 1 ? 1 : 1 - (1 - o.t) ** 3,
      y = s.getContext('2d'),
      G = 3.1
    x.globalCompositeOperation = 'source-over'
    x.clearRect(0, 0, c.width, c.height)
    if (o.old && e < 1) wrap(o, o.old, e * G, W, Hh, x)
    wrap(o, o.now, (e - 1) * G, W, Hh, x)
    y.globalCompositeOperation = 'copy'
    y.drawImage(
      band,
      (o.X / W) * band.width,
      (o.Y / Hh) * band.height,
      (c.width / W) * band.width,
      (c.height / Hh) * band.height,
      0,
      0,
      c.width,
      c.height,
    )
    y.globalCompositeOperation = 'destination-in'
    y.drawImage(c, 0, 0)
    x.globalCompositeOperation = 'multiply'
    x.drawImage(s, 0, 0)
  }
  const spin = (i, wait0 = 0) => {
    const o = cv[i]
    o.old = o.now
    o.now = label(RINGS[i], ROOMS[room], i, pick(i))
    if (calm) {
      o.t = 1
      return draw(o)
    }
    o.t = 0
    const t0 = performance.now() + wait0,
      my = (o.my = (o.my || 0) + 1)
    const f = (n) => {
      if (!live || o.my !== my) return
      o.t = clamp((n - t0) / 1250)
      draw(o)
      if (o.t < 1) requestAnimationFrame(f)
    }
    requestAnimationFrame(f)
  }
  // Your name on a bottle. The box you type in is invisible and sits exactly over the name, so the cursor blinks on the label itself.
  const over = () => {
    const i = mine?.i
    if (i === undefined || inp.hidden) return
    const o = cv[i],
      r = o.r,
      t = r.top[18],
      b = r.bot[18],
      W = ih * RATIO,
      hl = (b[1] - t[1]) * ih,
      fs = o.now.size * hl
    Object.assign(inp.style, {
      left: H.clientWidth / 2 - W / 2 + parseFloat(o.c.style.left) + 'px',
      width: o.c.style.width,
      top: H.clientHeight - ih + t[1] * ih + hl * o.now.line - fs * 0.97 + 'px',
      fontSize: fs + 'px',
      caretColor: o.now.ink,
    })
  }
  const write = () => {
    const o = cv[mine.i]
    o.my = (o.my || 0) + 1
    o.old = null
    o.t = 1
    names[mine.i] = mine.n
    o.now = label(o.r, ROOMS[room], mine.i, mine.n)
    draw(o)
    over()
    const [a, b] = words(mine.i)
    $('b', who).textContent = a
    $('span', who).textContent = b
  }
  const own = (i) => {
    const old = mine?.i
    if (old !== i) {
      mine = { i, n: '' }
      if (old !== undefined) spin(old)
    }
    inp.hidden = false
    inp.value = mine.n
    write()
    inp.focus({ preventScroll: true })
    tell(i)
  }
  listen(inp, 'input', () => {
    mine.n = inp.value.replace(/\s+/g, ' ').trimStart()
    write()
  })
  listen(inp, 'keydown', (e) => {
    if (e.key === 'Enter' || e.key === 'Escape') inp.blur()
  })
  listen(inp, 'blur', () => {
    if (!live || inp.hidden) return
    inp.hidden = true
    mine.n = mine.n.trim()
    if (!mine.n) {
      const i = mine.i
      mine = null
      spin(i)
      tell(i, 700)
    }
  })
  // Work out every size right away, before anything is on screen. The pictures can take their time; their place is already kept.
  sized(H, (w, h) => {
    const phone = small1(),
      btn = $('.btn:not(.small)', H),
      tall = (e) => clamp((h - (e.offsetTop + e.offsetHeight) - 20) / 0.9, 320, 700),
      lx = (r, f) => f(...r.top.map((p) => p[0])),
      gapAt = (H0) => {
        const W0 = H0 * RATIO
        return (
          Math.min(
            w / 2 - W0 / 2 + lx(RINGS[0], Math.min) * W0,
            w / 2 + W0 / 2 - lx(RINGS[4], Math.max) * W0,
          ) - 32
        )
      },
      side0 = gapAt(tall(btn)),
      small = phone || side0 - clamp(side0 * 0.17, 30, 74) - 34 <= 140
    H.classList.toggle('sm', small)
    ih = phone ? w / (3 * (RINGS[3].base[0] - RINGS[2].base[0])) / RATIO : tall(small ? who : btn)
    H.style.setProperty('--ih', ih + 'px')
    H.style.minHeight = small ? `max(100svh, ${who.offsetTop + who.offsetHeight + ih * 0.93}px)` : ''
    const W = ih * RATIO,
      d = Math.min(2.5, Math.max(2, devicePixelRatio || 1))
    cv.forEach((o) => {
      const xs = o.r.top.map((p) => p[0]),
        x0 = Math.min(...xs) * W - 3,
        x1 = Math.max(...xs) * W + 3,
        ys = [...o.r.top, ...o.r.bot].map((p) => p[1]),
        y0 = Math.min(...ys) * ih - 3,
        y1 = Math.max(...ys) * ih + 3
      Object.assign(o.c.style, {
        left: x0 + 'px',
        top: y0 + 'px',
        width: x1 - x0 + 'px',
        height: y1 - y0 + 'px',
      })
      o.c.width = o.s.width = Math.round((x1 - x0) * d)
      o.c.height = o.s.height = Math.round((y1 - y0) * d)
      o.X = x0 * d
      o.Y = y0 * d
      o.W = W * d
      o.Hh = ih * d
      Object.assign(o.b.style, {
        left: x0 + 'px',
        width: x1 - x0 + 'px',
        top: o.r.cap[1] * ih + 'px',
        height: (o.r.base[1] - o.r.cap[1]) * ih + 'px',
      })
      draw(o)
    })
    // where the note goes: beside the first and the last bottle, level with their labels
    const x0 = (r, l) =>
        w / 2 - W / 2 + (l ? Math.min(...r.top.map((p) => p[0])) : Math.max(...r.top.map((p) => p[0]))) * W,
      y0 = (r) => h - ih + ((r.top[18][1] + r.bot[18][1]) / 2) * ih,
      a = x0(RINGS[0], 1),
      b = x0(RINGS[4], 0),
      room0 = Math.min(a, w - b) - 32,
      L = clamp(room0 * 0.17, 30, 74),
      D = Math.min(238, room0 - L - 34)
    who.style.visibility = small || D > 128 ? '' : 'hidden'
    spot[0] = {
      '--wx': a + 7 - L - 16 - D + 'px',
      '--wy': y0(RINGS[0]) + 'px',
      '--wd': D + 'px',
      '--wl': L + 'px',
    }
    spot[1] = {
      '--wx': b - 7 + L + 16 + 'px',
      '--wy': y0(RINGS[4]) + 'px',
      '--wd': D + 'px',
      '--wl': L + 'px',
    }
    over()
  })
  // The bottles and their labels fade in together once both are here.
  const first1 = $('img', rooms[0])
  mine1 = Promise.all([
    first1.decode().catch(() => {}),
    band.decode().catch(() => {}),
    document.fonts.load('60px "Hedvig Letters Serif"').catch(() => {}),
  ])
  await mine1
  if (!live) return
  cv.forEach((o, i) => {
    o.now = label(RINGS[i], ROOMS[0], i, pick(i))
    draw(o)
    listen(o.b, 'pointerdown', (e) => e.preventDefault())
    listen(o.b, 'click', () => own(i))
  })
  $$('.wait', S).forEach((e) => e.classList.remove('wait'))
  cv.forEach((o, i) =>
    listen(o.b, 'pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || calm || !inp.hidden || o.t < 1) return
      if (mine?.i === i) return tell(i)
      spin(i)
      tell(i, 750)
    }),
  )
  tell(H.classList.contains('sm') ? 2 : 0, 700)
  if (calm) return
  let turn = 0,
    first = !mine
  const sm = () => H.classList.contains('sm'),
    next1 = () => {
      const l = sm() ? [2, 1, 3] : [0, 4, 1, 3, 2]
      return l[++turn % l.length]
    }
  const load = (n) => {
    const m = $('img', rooms[n])
    if (m.dataset.src) {
      m.src = m.dataset.src
      delete m.dataset.src
    }
    return m.decode().catch(() => {})
  }
  await wait(6600)
  while (live) {
    const n = (room + 1) % ROOMS.length
    await load(n)
    if (!live) return
    if (!document.hidden && inp.hidden && scrollY < innerHeight * 0.8) {
      room = n
      const i = next1()
      if (first && !mine) offer = i
      first = false
      /* The old room stays solid underneath while the new one fades in over it, so no white shows through. */ rooms.forEach(
        (r) => {
          r.classList.toggle('was', r.classList.contains('on'))
          r.classList.remove('on')
        },
      )
      rooms[n].classList.add('on')
      hush()
      cv.forEach((_, j) => spin(j, j * 120))
      tell(i, 1300 + i * 112)
    }
    await wait(8000)
  }
}
