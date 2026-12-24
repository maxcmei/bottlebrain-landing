// They get an answer, you get the whole story. Plain panel, big obvious questions, one line of color carrying the result across.
import { $, $$, icon, more, listen, once, wait, calm, onLeave } from '../kit.js'
import { playChat, partsCss } from '../parts.js'
const Q = [
  {
    q: 'Do you have a Barolo around $60?',
    l: [
      ['me', 'Do you have a Barolo around $60?'],
      ['ai', 'Not on the shelf right now. Olmo is the same grape for $28, or I can pass it on to the shop.'],
      ['wine', 'olmo'],
      ['me', 'Pass it on please. I’m Dana, 555 0142.'],
      ['ai', 'Done. They’ll get back to you.'],
    ],
    ev: [
      ['target', 'You didn’t have it', 'Barolo around $60', 'Asked for 10 times this month.'],
      ['phone', 'Someone to call', 'Dana, 555 0142', 'Wants a Barolo around $60.'],
    ],
  },
  {
    q: 'A case for a wedding, $300 total',
    l: [
      ['me', 'I need a case for a wedding. $300 for all of it.'],
      ['ai', 'That’s $25 a bottle. Bay is $22, so twelve come to $264, and it won’t fight with dinner.'],
      ['wine', 'bay'],
      ['me', 'Can someone set it aside? It’s Owen, owen@home.com'],
      ['ai', 'I’ll ask the shop to confirm.'],
    ],
    ev: [
      ['phone', 'Someone to call', 'Owen, a case of Bay', 'For a wedding. $264 for twelve.'],
      ['grid', 'What people shop for', 'Weddings and parties', 'One more this month.'],
    ],
  },
  {
    q: 'What goes with Thai food?',
    l: [
      ['me', 'What goes with Thai food? Around $25.'],
      ['ai', 'Vale. It’s a Riesling with just enough sweetness to calm the chili down.'],
      ['wine', 'vale'],
      ['me', 'Too sweet?'],
      ['ai', 'Barely. You’ll taste lime first.'],
    ],
    ev: [
      ['grid', 'What people shop for', 'Dinner tonight', '72 people this month.'],
      ['pie', 'What gets clicked', 'Vale Riesling', 'Recommended, and they opened it.'],
    ],
  },
]
export const css = `${partsCss}
.sa .bx{margin-top:clamp(44px,5vw,72px);position:relative;border-radius:32px;background:var(--rm,#bfe3dc);transition:background .8s ease;padding:clamp(18px,2.6vw,36px)}.sa .qs{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:clamp(18px,2.2vw,30px)}.sa .qs span{font-weight:500;margin-right:6px}.sa .qs button{display:inline-flex;align-items:center;gap:11px;min-height:50px;padding:10px 12px 10px 19px;border-radius:99px;background:#fff;font-weight:500;font-size:16.5px;box-shadow:0 1px 2px rgba(27,16,22,.10);transition:background .2s,color .2s,box-shadow .2s}.sa .qs button:hover{box-shadow:0 1px 2px rgba(27,16,22,.10),0 8px 22px rgba(27,16,22,.12)}.sa .qs u{width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;text-decoration:none}.sa .qs [aria-pressed=true]{background:var(--ink);color:#fff}
.sa .two1{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,5vw,80px)}.sa .pane{background:#fff;border-radius:20px;padding:22px 24px 24px;min-height:500px}.sa .pane h3{font:500 17px/1.2 var(--body);letter-spacing:-.01em;color:var(--soft);margin-bottom:20px}.sa .talkbox{font:400 16.5px/1.42 "Geist"}
.sa .evs{display:grid;gap:14px}.sa .ev{display:grid;grid-template-columns:50px 1fr;gap:2px 17px;padding:20px;border-radius:16px;border:1px solid var(--line);line-height:1.4}.sa .ev .i{width:50px;height:50px;padding:13px;border-radius:14px;background:var(--rm,#bfe3dc);color:#1b1518;grid-row:span 3}.sa .ev i{font-style:normal;font-size:14.5px;color:var(--soft)}.sa .ev b{grid-column:2;font-weight:500;font-size:21px;letter-spacing:-.025em}.sa .ev span{grid-column:2;color:var(--soft);font-size:16px}.sa .wt{display:grid;place-items:center;height:300px;color:#8d8086;font-size:16.5px;text-align:center}
.sa .beam{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.sa .beam path{fill:none;stroke:var(--accent);stroke-width:3;stroke-linecap:round;opacity:0}
@media(max-width:860px){.sa .bx{margin-inline:-10px}.sa .two1{gap:14px}.sa .pane{padding:18px}.sa .ev{padding:16px;gap:2px 13px;grid-template-columns:44px 1fr}.sa .ev .i{width:44px;height:44px;padding:11px}.sa .ev b{font-size:19px}}
@media(max-width:679px){.sa .two1{grid-template-columns:minmax(0,1fr)}.sa .pane{min-height:0}.sa .talkbox{min-height:340px}.sa .qs button{width:100%;justify-content:space-between}.sa .beam{display:none}.sa .wt{height:120px}}
`
export const html = `<section class="sec sa"><div class="wrap"><h2>They get an answer. You get the whole story.</h2><p class="lede">Right now somebody asks, shrugs and leaves, and you never know it happened.</p>
<div class="bx"><div class="qs" role="group" aria-label="Ask a question"><span>Try one:</span>${Q.map((x, i) => `<button data-i="${i}" aria-pressed="false">${x.q}<u>${icon('arrow', 16)}</u></button>`).join('')}</div><div class="two1"><div class="pane"><h3>What your customer sees</h3><div class="talkbox"></div></div><div class="pane"><h3>What you see</h3><div class="evs"></div></div></div><svg class="beam" aria-hidden="true"><path/></svg></div><p class="mo">${more('questions', 'More about website questions')}${more('requests', 'More about requests')}</p></div></section>`
export function start(el) {
  const box = $('.talkbox', el),
    evs = $('.evs', el),
    bs = $$('.qs button', el),
    st = $('.bx', el),
    path = $('.beam path', el)
  let run = 0,
    live = true,
    used = false
  onLeave(() => {
    live = false
    run++
  })
  const shine = () => {
    const a = box.lastElementChild?.getBoundingClientRect(),
      h = $('.ev', evs)?.getBoundingClientRect(),
      s = st.getBoundingClientRect()
    if (!a || !h || calm || innerWidth < 680) return
    const x1 = a.right - s.x + 6,
      y1 = a.y + a.height / 2 - s.y,
      x2 = h.x - s.x - 4,
      y2 = h.y + h.height / 2 - s.y,
      m = (x1 + x2) / 2
    path.setAttribute('d', `M${x1} ${y1}C${m + 20} ${y1} ${m - 20} ${y2} ${x2} ${y2}`)
    const L = path.getTotalLength()
    path.style.strokeDasharray = `${L * 0.45} ${L * 2}`
    path.animate(
      [
        { strokeDashoffset: L * 0.45, opacity: 1 },
        { strokeDashoffset: -L, opacity: 1 },
      ],
      { duration: 1000, easing: 'cubic-bezier(.5,0,.2,1)' },
    )
  }
  const ask = async (i) => {
    const me = ++run
    st.style.setProperty('--rm', ['#bfe3dc', '#ffd9a8', '#dccbf5'][i])
    bs.forEach((b, k) => b.setAttribute('aria-pressed', k === i))
    evs.innerHTML = '<p class="wt">Listening for you.</p>'
    const ok = await playChat(box, Q[i].l, { gap: 850, still: () => !live || me !== run })
    if (!ok || me !== run) return
    evs.innerHTML = Q[i].ev
      .map(([ic, w, t, d]) => `<div class="ev">${icon(ic, 24)}<i>${w}</i><b>${t}</b><span>${d}</span></div>`)
      .join('')
    if (calm) return
    $$('.ev', evs).forEach((e, k) =>
      e.animate(
        [
          { opacity: 0, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 700, delay: 650 + k * 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
      ),
    )
    shine()
  }
  listen($('.qs', el), 'click', (e) => {
    const b = e.target.closest('button')
    if (b) {
      used = true
      ask(+b.dataset.i)
    }
  })
  evs.innerHTML = '<p class="wt">Listening for you.</p>'
  once(
    st,
    async () => {
      await wait(500)
      if (!used) ask(0)
    },
    0.35,
  )
}
