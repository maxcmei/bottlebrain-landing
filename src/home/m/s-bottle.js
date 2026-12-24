// One bottle, six steps, playing on its own clock. The picture sits on the left, one thing at a time on the right. The room changes color as the bottle moves along.
// On a computer it holds still for one screen of scrolling, and scrolling moves the story along. On a phone it never holds: it plays where it is, like a short clip, and you can tap to any step.
import {
  $,
  $$,
  icon,
  money,
  calm,
  clamp,
  span,
  loop,
  once,
  listen,
  warm,
  sized,
  phone,
  HOLD,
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
.ob{margin-top:clamp(120px,15vw,220px)}.ob .stick{padding-top:var(--dock)}.ob .g{display:grid;grid-template-columns:minmax(0,clamp(272px,26vw,360px)) minmax(0,1fr);gap:clamp(34px,6vw,100px);height:100%;align-items:center}.ob .tx{align-self:center;height:min(660px,84svh,100svh - var(--dock) - 28px);padding-top:clamp(0px,3svh,40px)}.ob h2{font-size:clamp(30px,2.9vw,44px);line-height:1.06;margin-bottom:clamp(18px,3.4svh,32px)}
.ob ol{display:grid;gap:4px}.ob li{position:relative;opacity:.45;transition:opacity .45s}.ob li:hover{opacity:.8}.ob li.on{opacity:1}.ob li button{display:block;width:100%;padding:9px 0 5px}.ob li b{display:block;font-weight:500;font-size:21px;letter-spacing:-.025em;line-height:1.2}.ob li div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.16,1,.3,1)}.ob li.on div{grid-template-rows:1fr}.ob li span{overflow:hidden;color:var(--soft);font-size:17px;line-height:1.45}.ob li.on span{padding-bottom:6px}.ob .pg6{display:none}
.ob .stg{position:relative;height:min(660px,84svh,100svh - var(--dock) - 28px);border-radius:32px;background:${ROOM[0]};transition:background .8s ease;overflow:hidden}
.ob .pic{position:absolute;left:0;top:0;width:var(--w);height:var(--h);transform-origin:0 0;will-change:transform;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(60,20,30,.16)}.ob .lift{--z:1.3}
.ob .nt{position:absolute;z-index:3;left:50%;bottom:20px;translate:-50% 0;display:grid;pointer-events:none;font:500 15.5px/1 "Geist";color:#fff;text-align:center;white-space:nowrap}.ob .nt span{grid-area:1/1;justify-self:center;display:inline-flex;gap:9px;align-items:center;padding:12px 18px;border-radius:99px;background:rgba(27,21,24,.88);opacity:0;transition:opacity .3s}.ob .nt span.on{opacity:1}
.ob .col{position:absolute;left:var(--cx);right:clamp(24px,4vw,52px);top:0;bottom:0;display:grid;align-items:center}.ob .col>div{grid-area:1/1;opacity:0;pointer-events:none}.ob h3{font-size:clamp(27px,2.6vw,38px);line-height:1.05;letter-spacing:-.04em}.ob .pg .pr{font-size:20px;margin-top:9px}.ob .pg p{margin-top:18px;font-size:18px;line-height:1.55;color:#43302a}.ob .pg p span{opacity:var(--o,0)}.ob .pg .by{display:inline-flex;margin-top:24px;height:46px;align-items:center;padding:0 22px;border-radius:10px;background:var(--accent);color:#fff;font-weight:500}
.ob .ask{display:grid;margin:0;max-width:none;gap:11px;font-size:17px;line-height:1.42}.ob .ask p{padding:13px 18px;border-radius:20px 20px 20px 6px;background:#fff;width:fit-content;max-width:94%;opacity:var(--o,0);transform:translateY(calc((1 - var(--o,0))*12px))}.ob .ask .me{justify-self:end;background:#17483f;color:#fff;border-radius:20px 20px 6px 20px}
.ob .ml{background:#fff;border-radius:18px;padding:22px 24px;font-size:17px;line-height:1.5}.ob .ml dl{margin:0 0 16px;padding-bottom:14px;border-bottom:1px solid var(--line);display:grid;grid-template-columns:66px 1fr;gap:7px 0;font-size:15.5px}.ob .ml dt{color:var(--soft)}.ob .ml dd{margin:0;font-weight:500}.ob .ml u{position:relative;text-decoration:none;display:inline-flex;transition:background .3s,transform .16s;gap:9px;align-items:center;margin-top:20px;background:var(--accent);color:#fff;font-weight:500;font-size:15.5px;padding:11px 20px;border-radius:10px}.ob .ml u.hit{transform:scale(.95)}.ob .ml u.ok{background:#1c6a48}.ob .ml u span{display:grid}.ob .ml u span i{grid-area:1/1;font-style:normal;transition:opacity .25s}.ob .ml u span i+i{opacity:0}.ob .ml u.ok span i{opacity:0}.ob .ml u.ok span i+i{opacity:1}
.ob .sl2 .rp{display:grid;grid-template-columns:44px 1fr;gap:4px 14px;background:#fff;border-radius:18px;padding:22px 24px;font-size:18px;line-height:1.45}.ob .sl2 .rp i{grid-row:span 2;width:44px;height:44px;border-radius:50%;background:#7a1230;color:#fff;display:grid;place-items:center;font:500 18px/1 "Geist"}.ob .sl2 .rp b{font-weight:500}.ob .sl2 .od{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:22px 6px 0;font-size:19px}.ob .sl2 .od b{font-weight:500;font-size:clamp(34px,3.4vw,50px);letter-spacing:-.045em;line-height:1}
@media(max-width:860px) and (min-height:521px),(max-width:559px){.ob .g{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;gap:14px;align-items:stretch}.ob .stick{height:min(920px,100svh - var(--dock) - 16px);padding:0}.ob .tx{height:auto;padding:0}.ob h2{font-size:26px;margin-bottom:12px}.ob ol{gap:0}.ob li{grid-area:1/1;visibility:hidden;opacity:0;transition:none}.ob li.on{visibility:visible;transition:opacity .3s}.ob li button{padding:0;pointer-events:none}.ob li div{grid-template-rows:1fr;transition:none}.ob li span,.ob li.on span{padding:3px 0 0}.ob li b{font-size:19px}.ob .pg6{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:6px}.ob .pg6 button{height:26px;display:grid;align-items:center}.ob .pg6 i{height:4px;border-radius:4px;background:linear-gradient(90deg,var(--ink) calc(var(--f,0)*100%),rgba(27,21,24,.16) 0)}.ob li span{font-size:15.5px}.ob .stg{height:auto;min-height:0;border-radius:24px}.ob .nt{bottom:12px}.ob .nt span{font-size:14px;padding:10px 14px}.ob .stg:not(.side) .col{left:18px;right:18px;top:var(--ct);bottom:14px;align-items:start}.ob .stg:not(.side) h3{font-size:23px}.ob .stg:not(.side) .pg .pr{font-size:16px;margin-top:3px}.ob .stg:not(.side) .pg p{font-size:15.5px;margin-top:8px;line-height:1.45}.ob .stg:not(.side) .pg .by{display:none}.ob .stg:not(.side) .ask{font-size:15px;gap:7px}.ob .stg:not(.side) .ask p{padding:9px 14px}.ob .stg:not(.side) .ml{padding:16px;font-size:15px}.ob .stg:not(.side) .ml dl{margin-bottom:10px;padding-bottom:10px;font-size:14px}.ob .stg:not(.side) .ml u{margin-top:12px}.ob .stg:not(.side) .rp{padding:16px 18px;font-size:16.5px}.ob .stg:not(.side) .od{padding:14px 6px 0;font-size:17px}.ob .stg:not(.side) .od b{font-size:32px}.ob .stg.tight .ask p{padding:7px 12px;font-size:14px;line-height:1.35}.ob .stg.tight .ask{gap:5px}.ob .stg.tight .ml{padding:12px 14px;font-size:14px;line-height:1.4}.ob .stg.tight .ml dl{margin-bottom:7px;padding-bottom:7px;gap:3px 0}.ob .stg.tight .ml u{padding:8px 16px;margin-top:9px}}
@media(max-height:520px) and (min-width:560px){.ob .stick{padding:0}.ob .tx{height:auto;padding:0}.ob .g{grid-template-columns:minmax(0,250px) minmax(0,1fr);gap:28px}.ob h2{font-size:25px;margin-bottom:14px}.ob ol{gap:0}.ob li{grid-area:1/1;visibility:hidden;opacity:0;transition:none}.ob li.on{visibility:visible;transition:opacity .3s}.ob li button{padding:0;pointer-events:none}.ob li div{grid-template-rows:1fr;transition:none}.ob li span,.ob li.on span{padding:3px 0 0}.ob li b{font-size:19px}.ob .pg6{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:6px}.ob .pg6 button{height:26px;display:grid;align-items:center}.ob .pg6 i{height:4px;border-radius:4px;background:linear-gradient(90deg,var(--ink) calc(var(--f,0)*100%),rgba(27,21,24,.16) 0)}.ob li span{font-size:15.5px}.ob .stg{height:max(346px,100svh - var(--dock) - 16px);border-radius:24px}.ob .col{font-size:15px}.ob h3{font-size:23px}.ob .pg p{font-size:15px;margin-top:8px;line-height:1.4}.ob .pg .pr{font-size:16px;margin-top:3px}.ob .pg .by{margin-top:12px;height:40px}.ob .ask{font-size:14.5px;gap:6px}.ob .ask p{padding:8px 13px}.ob .ml{padding:14px 16px;font-size:14px;line-height:1.4}.ob .ml dl{font-size:13.5px;margin-bottom:8px;padding-bottom:8px;gap:3px 0}.ob .ml u{margin-top:9px;padding:8px 16px}.ob .rp{padding:14px 16px;font-size:16px}.ob .nt{bottom:10px}.ob .nt span{padding:9px 13px;font-size:13.5px}}
`
const NOTE = [
  ['camera', 'Straight off your phone'],
  ['search', 'Finding the bottle'],
  ['camera', 'Clearing out the back room'],
  ['target', 'Standing it up straight'],
  ['check', 'Ready for the website'],
]
export const html = `<section class="ob hold"><div class="stick"><div class="wrap g"><div class="tx"><h2>Watch one bottle go from the back room to a sale.</h2><ol>${STEPS.map(([a, b]) => `<li><button type="button"><b>${a}</b></button><div><span>${b}</span></div></li>`).join('')}</ol><div class="pg6" role="group" aria-label="Steps">${STEPS.map(([a]) => `<button type="button" aria-label="${a}"><i></i></button>`).join('')}</div></div>
<div class="stg"><div class="pic">${lift(K, 'A crooked phone photo of a wine bottle on a shop’s back counter')}</div><div class="nt" aria-hidden="true">${NOTE.map(([i, t]) => `<span>${icon(i, 17)}${t}</span>`).join('')}</div>
<div class="col"><div class="pg"><h3>${w.name} ${w.type} ${w.year}</h3><div class="pr">${money(w.price)}</div><p>${words.map((x) => `<span>${x} </span>`).join('')}</p><span class="by">Add to cart</span></div><div class="ask"><p class="me">Something for short ribs tonight?</p><p>Olmo. Sour cherry and a little tar, and it stands up to the ribs.</p><p class="me">Is it heavy?</p><p>Less than you’d think. It smells like roses.</p></div><div class="ml"><dl><dt>To</dt><dd>${N.length} people who buy Nebbiolo</dd><dt>Subject</dt><dd>It smells like roses</dd></dl>You like a red with some perfume to it, so this one’s yours. Olmo 2019 just came in. Sour cherry, rose, a little tar.<br><u>${icon('mail', 17)}<span><i>Send</i><i>Sent</i></span></u></div><div class="sl2"><div class="rp"><i>R</i><b>Ruth</b><span>Yes please. Put two aside for me?</span></div><div class="od"><span>2 bottles of ${w.name}</span><b>${money(w.price * 2)}</b></div></div></div></div></div></div></section>`
// Where each step comes to rest, how long it takes to get there, and how long it waits before moving on by itself.
const END = [0.03, 0.398, 0.548, 0.688, 0.853, 1],
  MS = [150, 2300, 1300, 1500, 1500, 1300],
  REST = [550, 700, 1500, 1500, 1500, 0],
  CUT = [0, 0.07, 0.4, 0.56, 0.7, 0.86, 1.001]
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
    const at = p > 0.41 ? -1 : lt <= 0 ? 0 : lt < 0.25 ? 1 : lt < 0.6 ? 2 : lt < 0.86 ? 3 : 4
    nt.forEach((n, i) => n.classList.toggle('on', i === at))
    fade(pg, 0.44, 0.47, 0.55, 0.57, p)
    fade(ask, 0.575, 0.6, 0.69, 0.71, p)
    fade(ml, 0.715, 0.745, 0.855, 0.875, p)
    fade(sl2, 0.88, 0.905, 2, 3, p)
    snd.classList.toggle('hit', p > 0.812 && p < 0.824)
    snd.classList.toggle('ok', p >= 0.824)
    od.style.opacity = span(p, 0.925, 0.95)
    od.style.transform = `translateY(${(1 - span(p, 0.925, 0.95)) * 12}px)`
    const wr = clamp((p - 0.465) / 0.07)
    ds.forEach((s, i) => set(s, '--o', clamp((wr * (ds.length + 5) - i) / 5)))
    as.forEach((s, i) => set(s, '--o', span(p, 0.585 + i * 0.022, 0.605 + i * 0.022)))
    let now = 0
    while (now < 5 && p >= CUT[now + 1]) now++
    pg6.forEach((b, i) =>
      set(b, '--f', i < now ? 1 : i > now ? 0 : clamp((p - CUT[i]) / (END[i] - CUT[i])).toFixed(3)),
    )
    if (now !== was) {
      was = now
      li.forEach((l, i) => {
        l.classList.toggle('on', i === now)
        l.firstElementChild.setAttribute('aria-current', i === now ? 'step' : 'false')
      })
      stg.style.background = ROOM[now]
    }
  }
  let p = calm ? 0.548 : 0,
    aim = 0,
    rest = 0,
    begun = false,
    pushed = 0
  sized(stg, (a, b) => {
    W = a
    H = b
    if (!W) return
    measure()
    place(p)
  })
  const jump = (i) => {
    begun = true
    p = CUT[i] + (i ? 0.001 : 0)
    aim = i
    rest = 0
    if (calm) p = END[i]
    place(p)
    if (!calm)
      for (const e of [pic, $('.col', el)])
        e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })
  }
  ;[li, pg6].forEach((l) =>
    l.forEach((e, i) => listen(e.tagName === 'LI' ? e.firstElementChild : e, 'click', () => jump(i))),
  )
  if (calm) return
  once(stg, () => (begun = true), 0.55)
  loop(S, (t, dt) => {
    if (!begun) return
    if (HOLD.matches) {
      const r = S.getBoundingClientRect(),
        q = clamp(-r.top / Math.max(1, r.height - innerHeight)),
        s = r.top < 0 ? 1 + Math.min(4, Math.floor(q * 5)) : 0
      if (s > pushed) {
        pushed = s
        if (s > aim) {
          aim = s
          rest = 0
        }
      }
    }
    if (p < END[aim]) {
      const i = END.findIndex((e) => p < e)
      p = Math.min(
        END[aim],
        p + ((dt * 1000 * (END[i] - (i ? END[i - 1] : 0))) / MS[i]) * (1 + 1.3 * (aim - i)),
      )
      place(p)
    } else if (aim < 5 && (rest += dt * 1000) >= REST[aim]) {
      aim++
      rest = 0
    }
  })
}
