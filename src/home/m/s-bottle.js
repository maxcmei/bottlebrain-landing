// One bottle, six numbered steps. The steps sit on the left with a line joining them, and the picture on the right shows the one you're on. The room changes color as the bottle moves along.
// It plays through by itself when you reach it, and the page scrolls freely. Click any step and it goes there and waits for you.
import {
  $,
  $$,
  icon,
  money,
  calm,
  clamp,
  mix,
  span,
  read,
  loop,
  once,
  listen,
  onLeave,
  warm,
  sized,
  phone,
  WINES,
  buyers,
} from '../kit.js'
import { lift, setLift, liftCss } from '../lift.js'
const K = 'olmo',
  w = WINES[K],
  N = buyers(K),
  words = w.long.split(' ')
const STEPS = [
  ['Take one picture.', 'On the back counter, a bit crooked, in whatever light you’ve got.'],
  [
    'The background comes off.',
    'BottleBrain finds the bottle, stands it up straight and leaves the label exactly as printed.',
  ],
  ['The page gets written.', 'It’s a first draft. Change what you’d say differently.'],
  ['It answers for you.', 'From your shelves, at your prices.'],
  [`It finds ${N.length} people who’d want it.`, 'They’ve all bought Nebbiolo from you. You send the email.'],
  ['Ruth takes two.', 'And that started with one picture.'],
]
const ROOM = ['#eadfd3', '#dfe9f6', '#ffd9a8', '#bfe3dc', '#ffc4cb', '#ffd873']
export const css = `${liftCss}
.ob{margin-top:clamp(120px,15vw,220px);--stg:min(660px,84svh,100svh - var(--dock) - 28px)}.ob .g{display:grid;grid-template-columns:minmax(0,clamp(304px,29vw,400px)) minmax(0,1fr);gap:clamp(34px,5vw,84px);align-items:center}.ob .tx{height:max(var(--stg),576px)}.ob h2{font-size:clamp(30px,2.9vw,44px);line-height:1.06;margin-bottom:clamp(16px,2.8svh,28px)}
.ob ol i,.ob .pg6 i{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:500 16px/1 "Geist";font-variant-numeric:tabular-nums;color:var(--soft);box-shadow:inset 0 0 0 1.5px rgba(27,21,24,.3);transition:background .35s,color .35s,box-shadow .35s}.ob .was i{background:var(--ink);color:#fff;box-shadow:none}.ob .on i{background:var(--accent);color:#fff;box-shadow:none}.ob button:hover i{box-shadow:inset 0 0 0 1.5px var(--ink)}
.ob li{position:relative;color:var(--soft);transition:color .35s}.ob li.on,.ob li:hover{color:var(--ink)}.ob li button{display:flex;gap:16px;width:100%;padding:7px 0}.ob li b{font-weight:500;font-size:21px;letter-spacing:-.025em;line-height:1.2;padding-top:3.5px}.ob li div{display:grid;grid-template-rows:0fr;margin-left:48px;transition:grid-template-rows .5s cubic-bezier(.16,1,.3,1)}.ob li.on div{grid-template-rows:1fr}.ob li span{overflow:hidden;color:var(--soft);font-size:17px;line-height:1.45}.ob li.on span{padding-bottom:8px}
.ob li:not(:last-child)::before,.ob .pg6 button:not(:last-child)::after{content:"";position:absolute;background:linear-gradient(var(--to,180deg),var(--ink) calc(var(--f,0)*100%),rgba(27,21,24,.18) 0)}.ob li::before{left:15px;width:2px;top:43px;bottom:-3px}.ob .pg6{display:none}
.ob .ctl{display:inline-flex;gap:16px;align-items:center;min-height:44px;margin-top:6px;font-weight:500}.ob .ctl[hidden]{display:none}.ob .ctl .i{width:32px;flex:none}.ob .ctl span{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.ob .stg{position:relative;height:var(--stg);border-radius:32px;background:${ROOM[0]};transition:background .8s ease;overflow:hidden}
.ob .pic{position:absolute;left:0;top:0;width:var(--w);height:var(--h);transform-origin:0 0;will-change:transform;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(60,20,30,.16)}.ob .lift{--z:1.3}
.ob .nt{position:absolute;z-index:3;left:50%;bottom:20px;translate:-50% 0;display:grid;pointer-events:none;font:500 15.5px/1 "Geist";color:#fff;text-align:center;white-space:nowrap}.ob .nt span{grid-area:1/1;justify-self:center;display:inline-flex;gap:9px;align-items:center;padding:12px 18px;border-radius:99px;background:rgba(27,21,24,.88);opacity:0;transition:opacity .3s}.ob .nt span.on{opacity:1}
.ob .col{position:absolute;left:var(--cx);right:clamp(24px,4vw,52px);top:0;bottom:0;display:grid;align-items:center}.ob .col>div{grid-area:1/1;opacity:0;pointer-events:none}.ob h3{font-size:clamp(27px,2.6vw,38px);line-height:1.05;letter-spacing:-.04em}.ob .pg .pr{font-size:20px;margin-top:9px}.ob .pg p{margin-top:18px;font-size:18px;line-height:1.55;color:#43302a}.ob .pg p span{opacity:var(--o,0)}.ob .pg .by{display:inline-flex;margin-top:24px;height:46px;align-items:center;padding:0 22px;border-radius:10px;background:var(--accent);color:#fff;font-weight:500}
.ob .ask{display:grid;margin:0;max-width:none;gap:11px;font-size:17px;line-height:1.42}.ob .ask p{padding:13px 18px;border-radius:20px 20px 20px 6px;background:#fff;width:fit-content;max-width:94%;opacity:var(--o,0);transform:translateY(calc((1 - var(--o,0))*12px))}.ob .ask .me{justify-self:end;background:#17483f;color:#fff;border-radius:20px 20px 6px 20px}
.ob .ml{background:#fff;border-radius:18px;padding:22px 24px;font-size:17px;line-height:1.5}.ob .ml dl{margin:0 0 16px;padding-bottom:14px;border-bottom:1px solid var(--line);display:grid;grid-template-columns:66px 1fr;gap:7px 0;font-size:15.5px}.ob .ml dt{color:var(--soft)}.ob .ml dd{margin:0;font-weight:500}.ob .ml u{position:relative;text-decoration:none;display:inline-flex;transition:background .3s,transform .16s;gap:9px;align-items:center;margin-top:20px;background:var(--accent);color:#fff;font-weight:500;font-size:15.5px;padding:11px 20px;border-radius:10px}.ob .ml u.hit{transform:scale(.95)}.ob .ml u.ok{background:#1c6a48}.ob .ml u span{display:grid}.ob .ml u span i{grid-area:1/1;font-style:normal;transition:opacity .25s}.ob .ml u span i+i{opacity:0}.ob .ml u.ok span i{opacity:0}.ob .ml u.ok span i+i{opacity:1}
.ob .sl2 .rp{display:grid;grid-template-columns:44px 1fr;gap:4px 14px;background:#fff;border-radius:18px;padding:22px 24px;font-size:18px;line-height:1.45}.ob .sl2 .rp i{grid-row:span 2;width:44px;height:44px;border-radius:50%;background:#7a1230;color:#fff;display:grid;place-items:center;font:500 18px/1 "Geist"}.ob .sl2 .rp b{font-weight:500}.ob .sl2 .od{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:22px 6px 0;font-size:19px}.ob .sl2 .od b{font-weight:500;font-size:clamp(34px,3.4vw,50px);letter-spacing:-.045em;line-height:1}
@media(max-width:860px),(max-height:520px){.ob .tx{height:auto;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center}.ob h2,.ob ol{grid-column:1/-1}.ob ol{display:grid}.ob li{grid-area:1/1;visibility:hidden;opacity:0;transition:none}.ob li.on{visibility:visible;opacity:1;transition:opacity .3s}.ob li i,.ob li::before{display:none}.ob li button{padding:0;pointer-events:none}.ob li b{font-size:20px;padding:0}.ob li div{grid-template-rows:1fr;margin:0;transition:none}.ob li span,.ob li.on span{padding:3px 0 0;font-size:15.5px}.ob .pg6{display:flex;grid-area:2/1}.ob ol{grid-row:3}.ob .pg6 button{position:relative;flex:1;height:44px;display:flex;align-items:center}.ob .pg6 button:last-child{flex:none}.ob .pg6 i{width:30px;height:30px;font-size:15px}.ob .pg6 button::after{--to:90deg;left:35px;right:5px;top:21px;height:2px}.ob .ctl{grid-area:2/2;margin:0;min-width:44px;justify-content:center;border-radius:10px;background:var(--quiet);min-height:38px}.ob .ctl .i{width:18px}.ob .ctl span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(max-width:860px) and (min-height:521px),(max-width:559px){.ob .g{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;gap:14px;align-items:stretch}.ob .g{height:min(920px,100svh - var(--dock) - 16px)}.ob h2{font-size:26px;margin-bottom:6px}.ob .stg{height:auto;min-height:0;border-radius:24px}.ob .nt{bottom:12px}.ob .nt span{font-size:14px;padding:10px 14px}.ob .stg:not(.side) .col{left:18px;right:18px;top:var(--ct);bottom:14px;align-items:start}.ob .stg:not(.side) h3{font-size:23px}.ob .stg:not(.side) .pg .pr{font-size:16px;margin-top:3px}.ob .stg:not(.side) .pg p{font-size:15.5px;margin-top:8px;line-height:1.45}.ob .stg:not(.side) .pg .by{display:none}.ob .stg:not(.side) .ask{font-size:15px;gap:7px}.ob .stg:not(.side) .ask p{padding:9px 14px}.ob .stg:not(.side) .ml{padding:16px;font-size:15px}.ob .stg:not(.side) .ml dl{margin-bottom:10px;padding-bottom:10px;font-size:14px}.ob .stg:not(.side) .ml u{margin-top:12px}.ob .stg:not(.side) .rp{padding:16px 18px;font-size:16.5px}.ob .stg:not(.side) .od{padding:14px 6px 0;font-size:17px}.ob .stg:not(.side) .od b{font-size:32px}.ob .stg.tight .ask p{padding:7px 12px;font-size:14px;line-height:1.35}.ob .stg.tight .ask{gap:5px}.ob .stg.tight .ml{padding:12px 14px;font-size:14px;line-height:1.4}.ob .stg.tight .ml dl{margin-bottom:7px;padding-bottom:7px;gap:3px 0}.ob .stg.tight .ml u{padding:8px 16px;margin-top:9px}}
@media(max-height:520px) and (min-width:560px){.ob .g{grid-template-columns:minmax(0,250px) minmax(0,1fr);gap:28px}.ob h2{font-size:25px;margin-bottom:8px}.ob .stg{height:max(346px,100svh - var(--dock) - 16px);border-radius:24px}.ob .col{font-size:15px}.ob h3{font-size:23px}.ob .pg p{font-size:15px;margin-top:8px;line-height:1.4}.ob .pg .pr{font-size:16px;margin-top:3px}.ob .pg .by{margin-top:12px;height:40px}.ob .ask{font-size:14.5px;gap:6px}.ob .ask p{padding:8px 13px}.ob .ml{padding:14px 16px;font-size:14px;line-height:1.4}.ob .ml dl{font-size:13.5px;margin-bottom:8px;padding-bottom:8px;gap:3px 0}.ob .ml u{margin-top:9px;padding:8px 16px}.ob .rp{padding:14px 16px;font-size:16px}.ob .nt{bottom:10px}.ob .nt span{padding:9px 13px;font-size:13.5px}}
`
// One short line at a time over the picture, so it never races the step's own words.
const NOTE = [
  ['camera', 'Straight off your phone'],
  ['camera', 'Clearing out the back room'],
  ['check', 'Ready for the website'],
]
export const html = `<section class="ob"><div class="wrap g"><div class="tx"><h2>Watch one bottle go from the back room to a sale.</h2><div class="pg6" role="group" aria-label="Steps">${STEPS.map(([a], i) => `<button type="button" aria-label="Step ${i + 1}: ${a}"><i>${i + 1}</i></button>`).join('')}</div><ol>${STEPS.map(([a, b], i) => `<li><button type="button"><i>${i + 1}</i><b>${a}</b></button><div><span>${b}</span></div></li>`).join('')}</ol><button type="button" class="ctl"></button></div>
<div class="stg"><div class="pic">${lift(K, 'A crooked phone photo of a wine bottle on a shop’s back counter')}</div><div class="nt" aria-hidden="true">${NOTE.map(([i, t]) => `<span>${icon(i, 17)}${t}</span>`).join('')}</div>
<div class="col"><div class="pg"><h3>${w.name} ${w.type} ${w.year}</h3><div class="pr">${money(w.price)}</div><p>${words.map((x) => `<span>${x} </span>`).join('')}</p><span class="by">Add to cart</span></div><div class="ask"><p class="me">Something for short ribs tonight?</p><p>Olmo. Sour cherry and a little tar, and it stands up to the ribs.</p><p class="me">Is it heavy?</p><p>Less than you’d think. It smells like roses.</p></div><div class="ml"><dl><dt>To</dt><dd>${N.length} people who buy Nebbiolo</dd><dt>Subject</dt><dd>It smells like roses</dd></dl>You like a red with some perfume to it, so this one’s yours. Olmo 2019 just came in. Sour cherry, rose, a little tar.<br><u>${icon('mail', 17)}<span><i>Send</i><i>Sent</i></span></u></div><div class="sl2"><div class="rp"><i>R</i><b>Ruth</b><span>Yes please. Put two aside for me?</span></div><div class="od"><span>2 bottles of ${w.name}</span><b>${money(w.price * 2)}</b></div></div></div></div></div></section>`
// Where each step starts and comes to rest in the picture's story, and how many milliseconds it spends moving in and moving out.
const CUT = [0, 0.07, 0.4, 0.56, 0.7, 0.86, 1.001],
  END = [0.03, 0.398, 0.548, 0.688, 0.853, 1],
  IN = [1, 3400, 2200, 3600, 2600, 2000],
  OUT = [1, 120, 150, 150, 120, 0]
// A step stays up long enough to read its own words, plus a little extra where the picture has words of its own.
const LEN = STEPS.map(([a, b], i) => read(a + ' ' + b) + [0, 0, 800, 2000, 700, 0][i])
const where = (i, t) => {
  const out = LEN[i] - OUT[i]
  return t < IN[i]
    ? mix(CUT[i], END[i], t / IN[i])
    : t < out || i === 5
      ? END[i]
      : mix(END[i], CUT[i + 1], (t - out) / OUT[i])
}
export function start(el) {
  const S = $('.ob', el),
    stg = $('.stg', el),
    pic = $('.pic', el),
    lf = $('.lift', el),
    li = $$('li', el),
    pg6 = $$('.pg6 button', el),
    nt = $$('.nt span', el),
    ds = $$('.pg p span', el),
    as = $$('.ask p', el),
    [pg, ask, ml, sl2] = [$('.pg', el), $('.ask', el), $('.ml', el), $('.sl2', el)],
    snd = $('.ml u', el),
    od = $('.od', el),
    ctl = $('.ctl', el),
    set = (e, k, v) => e.style.setProperty(k, v)
  let W = 0,
    H = 0,
    w0 = 0,
    h0 = 0,
    k1 = 1,
    from = [0, 0],
    to = [0, 0],
    was = -1
  warm(S)
  const fade = (e, a, b, c, d, p) => {
    const o = span(p, a, b) * (1 - span(p, c, d))
    e.style.opacity = o
    e.style.transform = `translateY(${(1 - span(p, a, b)) * 18 - span(p, c, d) * 18}px)`
  }
  // Sizes are worked out once per window size. After that the picture only slides and scales, so nothing gets laid out again while it moves.
  const measure = () => {
    const m = phone() && W < 600
    h0 = m ? Math.min(H - 76, (W - 60) / 0.75) : H - 112
    w0 = h0 * 0.75
    const h1 = m
        ? Math.min(H * 0.5, W * 0.8, Math.max(92, H - 292))
        : Math.min(H - 130, (W * (W < 700 ? 0.38 : 0.42)) / 0.75),
      w1 = h1 * 0.75,
      pad = m ? 14 : Math.min(48, W * 0.06)
    k1 = h1 / h0
    from = [(W - w0) / 2, m ? 14 : 30]
    to = [m ? (W - w1) / 2 : pad, m ? 14 : (H - h1) / 2]
    stg.classList.toggle('side', !m)
    stg.classList.toggle('tight', m && H < 450)
    set(S, '--w', w0 + 'px')
    set(S, '--h', h0 + 'px')
    set(S, '--cx', pad + w1 + Math.min(56, W * 0.065) + 'px')
    set(S, '--ct', h1 + 32 + 'px')
  }
  const place = (p) => {
    if (!W) return
    const t = span(p, 0.4, 0.46),
      L = (a, b) => a + (b - a) * t
    pic.style.transform = `translate(${L(from[0], to[0])}px,${L(from[1], to[1])}px) scale(${L(1, k1)})`
    const lt = clamp((p - 0.075) / 0.3)
    setLift(lf, lt, { lean: -6, x: 2.2, y: -1 })
    const at = p > 0.41 ? -1 : lt <= 0 ? 0 : lt < 0.86 ? 1 : 2
    nt.forEach((n, i) => n.classList.toggle('on', i === at))
    fade(pg, 0.44, 0.47, 0.55, 0.57, p)
    fade(ask, 0.575, 0.6, 0.69, 0.71, p)
    fade(ml, 0.715, 0.745, 0.855, 0.875, p)
    fade(sl2, 0.88, 0.905, 2, 3, p)
    snd.classList.toggle('hit', p > 0.836 && p < 0.846)
    snd.classList.toggle('ok', p >= 0.846)
    od.style.opacity = span(p, 0.925, 0.95)
    od.style.transform = `translateY(${(1 - span(p, 0.925, 0.95)) * 12}px)`
    const wr = clamp((p - 0.465) / 0.07)
    ds.forEach((s, i) => set(s, '--o', clamp((wr * (ds.length + 5) - i) / 5)))
    as.forEach((s, i) => set(s, '--o', span(p, 0.585 + i * 0.022, 0.605 + i * 0.022)))
    let now = 0
    while (now < 5 && p >= CUT[now + 1]) now++
    if (now !== was) {
      was = now
      for (const l of [li, pg6])
        l.forEach((e, i) => {
          e.classList.toggle('was', i < now)
          e.classList.toggle('on', i === now)
          ;(l === li ? e.firstElementChild : e).setAttribute('aria-current', i === now ? 'step' : 'false')
        })
      stg.style.background = ROOM[now]
    }
  }
  // Which step, how long it's been up, and whether it's playing. 'step' means someone picked this one: it plays its own part and waits.
  let step = 0,
    t = 0,
    p = calm ? END[0] : 0,
    mode = 'play',
    begun = false,
    seen = false
  sized(stg, (a, b) => {
    W = a
    H = b
    if (!W) return
    measure()
    place(p)
  })
  const line = () => {
      for (const l of [li, pg6])
        l.forEach((e, i) => set(e, '--f', i < step ? 1 : i > step ? 0 : clamp(t / LEN[i]).toFixed(3)))
    },
    turn = (m) => {
      mode = m
      const [ic, w] = { play: ['pause', 'Pause'], over: ['again', 'Watch it again'] }[m] || ['play', 'Play']
      ctl.innerHTML = `${icon(ic, 18)}<span>${w}</span>`
    },
    go = (i) => {
      begun = true
      step = i
      t = 0
      p = calm ? END[i] : where(i, 0)
      place(p)
      line()
      if (!calm)
        for (const e of [pic, $('.col', el)])
          e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })
    }
  ;[li, pg6].forEach((l) =>
    l.forEach((e, i) =>
      listen(e.tagName === 'LI' ? e.firstElementChild : e, 'click', () => {
        go(i)
        turn('step')
      }),
    ),
  )
  turn('play')
  ctl.hidden = calm
  if (calm) return
  listen(ctl, 'click', () => {
    if (mode === 'over') go(0)
    begun = true
    turn(mode === 'play' ? 'stop' : 'play')
  })
  once(stg, () => (begun = true), 0.55)
  // It waits whenever most of the picture is off screen, so no step goes by unseen.
  const io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting), { threshold: 0.3 })
  io.observe(stg)
  onLeave(() => io.disconnect())
  loop(S, (_, dt) => {
    if (!begun || !seen || mode === 'stop' || mode === 'over') return
    t += dt * 1000
    if (step === 5 && t >= IN[5]) {
      t = IN[5]
      turn('over')
    } else if (mode === 'step' && t >= IN[step]) {
      t = IN[step]
      turn('stop')
    } else if (t >= LEN[step]) {
      step++
      t = 0
    }
    const q = where(step, t)
    if (q !== p) place((p = q))
    line()
  })
}
