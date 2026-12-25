// Five scattered places become one dashboard, one at a time, each landing on the part it turns into. Then a pointer shows you around, once. It plays by itself when you reach it and never holds the page.
import {
  $,
  $$,
  calm,
  span,
  clamp,
  read,
  reel,
  warm,
  listen,
  wait,
  onLeave,
  appWindow,
  wireApp,
  WINES,
  money,
} from '../kit.js'
import { ground } from '../grounds.js'
const P = [
  {
    t: 'Camera roll',
    go: 'photos',
    to: 'Bottle Photos',
    cls: 'roll',
    b: ['dog', 'olmo', 'lunch', 'boxes', 'kite2', 'cat', 'sunset', 'halo', 'leak', 'field', 'ember2', 'rain']
      .map((k) => `<img decoding="sync" src="/art/roll-${k}.webp" alt="">`)
      .join(''),
    a: [23, 3, 23, 41, -2],
  },
  {
    t: 'wines_FINAL_v3',
    go: 'desc',
    to: 'Descriptions',
    b: `<table>${['juniper', 'olmo', 'briar', 'rio', 'bay'].map((k, i) => `<tr><td>${WINES[k].year} ${WINES[k].name}</td><td>${money(WINES[k].price)}</td><td>${i % 2 ? 'photo??' : 'needs words'}</td></tr>`).join('')}</table>`,
    a: [48.5, 6, 26, 39, 1.6],
  },
  {
    t: 'Inbox (214)',
    go: 'leads',
    to: 'Leads',
    b: '<b>Website contact form</b><br>do you have anything for lamb? need by sat<div style="height:11px"></div><b>Website contact form</b><br>hi, just checking on my last email',
    a: [76.5, 2, 22.5, 42, -1.4],
  },
  {
    t: 'Notes',
    go: 'gaps',
    to: 'Unmet Demand',
    b: 'ask rep about white rioja<br>someone wanted half bottles??<br>who was it',
    a: [27, 55, 25, 30, 1.8],
  },
  {
    t: 'Newsletter draft',
    go: 'campaigns',
    to: 'Campaigns',
    b: '<b>To: Entire list</b><br><br><div class="ln" style="width:86%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:78%"></div>',
    a: [58, 54, 30, 38, -1.8],
  },
]
const TOUR = [
  ['photos', 'A clean picture of every bottle, from your phone.'],
  ['desc', 'A first draft for every wine that’s missing one.'],
  ['leads', 'Everyone who asked and wants to hear back.'],
  ['gaps', 'What people asked for and you didn’t have.'],
  ['campaigns', 'The right people for each wine, and the email to send them.'],
]
export const css = `
.sw1{margin-top:clamp(120px,15vw,220px)}.sw1 .stick{height:100svh;min-height:600px;background:color-mix(in srgb,#dccbf5 calc(var(--g,0)*100%),#ece8e4);--soft:#51445c}.sw1 .hh{position:absolute;z-index:8;left:50%;top:max(clamp(26px,4.2svh,52px),var(--dock) + 12px);translate:-50% 0;width:min(1240px,100% - 64px);text-align:center}.sw1 .hh h2{font-size:clamp(30px,3.3vw,50px);line-height:1.05;position:relative;height:1.06em}.sw1 .hh h2 span{position:absolute;inset:0;white-space:nowrap}.sw1 .cp{height:1.5em;margin-top:9px;font-size:18px;color:var(--soft);position:relative}.sw1 .cp b{font-weight:500;color:var(--accent)}
.sw1 .rm{position:absolute;left:50%;translate:-50% 0;top:max(clamp(116px,18.5svh,164px),var(--dock) + 122px);bottom:clamp(20px,4svh,44px);max-height:700px;width:min(1240px,100% - 64px)}.sw1 .app{container:app/size}.sw1 .ov2{display:none}@container app (min-height:575px) and (min-width:700px){.sw1 .ov2{display:block;margin-top:16px}}.sw1 .ov2 .unmet li{padding:11px 0;font-size:14px}.sw1 .bk{position:absolute;inset:-14px;border-radius:32px;overflow:hidden;opacity:var(--g,0)}.sw1 .fr{position:absolute;inset:0;opacity:var(--o,0);border-radius:18px;box-shadow:0 0 0 1px var(--line),0 30px 80px rgba(27,16,22,.14)}.sw1 .fr .app{--app-h:100%;border-radius:18px}
.sw1 .app main{opacity:var(--m,0)}.sw1.mv aside button{opacity:.3;transition:opacity .4s,background .4s,color .4s}.sw1.mv aside button.lit{opacity:1;background:#f7e9ed;color:#8b1238;font-weight:500}.sw1.mv aside button[aria-current=page]:not(.lit){background:none;color:#4b3a48;font-weight:400}.sw1.mv aside h6,.sw1.mv aside .brand{opacity:.55}
.sw1 .tg{position:absolute;z-index:4;left:224px;white-space:nowrap;font:500 15px/1 "Geist";color:#8b1238;background:#f7e9ed;border-radius:99px;padding:9px 15px;opacity:0;translate:0 -50%}
.sw1 .pn1{position:absolute;z-index:5;left:var(--x);top:var(--y);width:var(--w);height:var(--h);background:#fff;border-radius:13px;box-shadow:0 0 0 1px rgba(27,16,22,.07),0 18px 44px rgba(27,16,22,.13);overflow:hidden;font:400 14px/1.45 "Geist";color:#6d5f69;will-change:transform,opacity;pointer-events:none}.sw1 .pn1 header{height:40px;display:flex;align-items:center;gap:7px;padding:0 14px;border-bottom:1px solid #eeeaec;color:#1d1520;font-weight:500;white-space:nowrap}.sw1 .pn1 header i{width:9px;height:9px;border-radius:50%;background:#dcd5d8}.sw1 .pn1 header span{margin-left:5px}.sw1 .pn1 .b{padding:13px 15px}.sw1 .pn1 b{color:#1d1520;font-weight:500}.sw1 .roll{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;padding:3px!important}.sw1 .roll img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 47%;display:block}.sw1 .roll img:nth-child(4n+1):nth-last-child(-n+4){border-bottom-left-radius:10px}.sw1 .roll img:last-child{border-bottom-right-radius:10px}.sw1 .pn1[data-g=photos]{height:auto}.sw1 table{border-collapse:collapse;width:100%;font-size:13px}.sw1 td{border:1px solid #e8e3e6;padding:5px 8px;white-space:nowrap}.sw1 .ln{height:9px;border-radius:5px;background:#ece7ea;margin-bottom:9px}
.sw1 .cur1{position:absolute;z-index:9;left:0;top:0;width:26px;height:30px;pointer-events:none;opacity:0;transition:transform .9s cubic-bezier(.5,0,.1,1),opacity .4s;filter:drop-shadow(0 4px 8px rgba(27,10,18,.35))}.sw1 .cur1::after{content:"";position:absolute;left:-15px;top:-15px;width:34px;height:34px;border-radius:50%;border:2px solid var(--accent);opacity:0}.sw1 .cur1.hit::after{animation:hit .55s ease-out}@keyframes hit{from{opacity:.9;transform:scale(.4)}to{opacity:0;transform:scale(1.4)}}
@media(max-width:860px) and (min-height:521px),(max-width:559px){.sw1 .hh,.sw1 .rm{width:calc(100% - 24px)}.sw1 .hh h2{height:2.15em;font-size:27px}.sw1 .hh h2 span{white-space:normal}.sw1 .hh{top:44px}.sw1 .cp{font-size:15px;height:3em;line-height:1.4}.sw1 .rm{top:186px;bottom:20px;max-height:none}.sw1 .tg,.sw1 .cur1{display:none}.sw1 .pn1{left:calc((var(--i)*7 + 2)*1%);top:calc((var(--i)*14 + 8)*1%);width:66%;height:34%}}
@media(max-width:860px){.sw1 .tg,.sw1 .cur1{display:none}}
@media(max-height:520px) and (min-width:560px){.sw1 .stick{min-height:420px}.sw1 .hh{top:18px}.sw1 .hh h2{font-size:22px}.sw1 .cp{font-size:14px;margin-top:2px}.sw1 .rm{top:82px;bottom:14px}}
`
export const html = `<section class="sw1 mv"><div class="stick"><div class="hh"><h2><span class="o">Right now it’s four tabs and a camera roll.</span><span class="n">It could be one window.</span></h2><p class="cp" role="status"></p></div><div class="rm"><div class="bk"><canvas class="gd"></canvas></div><div class="fr">${appWindow('overview')}${P.map((p) => `<span class="tg" data-t="${p.go}">was your ${p.t === 'wines_FINAL_v3' ? 'spreadsheet' : p.t.replace(/ \(.*/, '').toLowerCase()}</span>`).join('')}</div>${P.map((p, i) => `<article class="pn1" data-g="${p.go}" style="--i:${i};--x:${p.a[0]}%;--y:${p.a[1]}%;--w:${p.a[2]}%;--h:${p.a[3]}%" data-r="${p.a[4]}"><header><i></i><i></i><i></i><span>${p.t}</span></header><div class="b ${p.cls || ''}">${p.b}</div></article>`).join('')}<svg class="cur1" viewBox="0 0 26 30" aria-hidden="true"><path d="M3 2l19 12.500-8.300 1.700-4 8.300z" fill="#1b1518" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></div></div></section>`
export function start(el) {
  ground($('.gd', el), { kind: 'light', pal: 'plum', at: [0.6, 0.5], width: 0.9 })
  const S = $('.sw1', el),
    pn = $$('.pn1', S),
    o = $('.o', S),
    n = $('.n', S),
    cp = $('.cp', S),
    app = $('.app', S),
    fr = $('.fr', S),
    cur = $('.cur1', S),
    row = $('aside', S),
    side = P.map((p) => $(`aside [data-go=${p.go}]`, S)),
    tg = P.map((p) => $(`.tg[data-t=${p.go}]`, S)),
    go = wireApp(app)
  let live = true,
    hands = false,
    done = false,
    vis = false,
    said = '',
    last = -1
  onLeave(() => (live = false))
  warm(S)
  const io = new IntersectionObserver((es) => (vis = es[es.length - 1].isIntersecting), { threshold: 0.35 })
  io.observe(fr)
  onLeave(() => io.disconnect())
  const say = (h) => {
    if (h === said) return
    said = h
    cp.innerHTML = h
    if (!calm) cp.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 })
  }
  // On a phone the menu is a row you can swipe, so bring the one we're talking about into the middle.
  const bring = (b) => {
    if (innerWidth < 861)
      row.scrollTo({
        left: clamp(
          b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2,
          0,
          row.scrollWidth - row.clientWidth,
        ),
        behavior: calm ? 'instant' : 'smooth',
      })
  }
  const at = (e, dx = 0.62, dy = 0.5) => {
    const a = $('.rm', S).getBoundingClientRect(),
      b = e.getBoundingClientRect()
    cur.style.transform = `translate(${b.x - a.x + b.width * dx}px,${b.y - a.y + b.height * dy}px)`
  }
  const stop = () => {
    hands = true
    cur.style.opacity = 0
  }
  listen(app, 'pointerdown', () => done && stop())
  listen(app, 'pointermove', (e) => {
    if (done && e.pointerType === 'mouse' && (app._m = (app._m || 0) + 1) > 16) stop()
  })
  listen(app, 'click', (e) => {
    const b = e.target.closest('aside [data-go]'),
      t = b && TOUR.find(([k]) => k === b.dataset.go)
    if (done && t) {
      say(`<b>${b.textContent.trim()}.</b> ${t[1]}`)
      bring(b)
    }
  })
  const tour = async () => {
    if (calm) return
    await wait(1500)
    for (const [k, t] of TOUR) {
      while (live && !vis && !hands) await wait(250)
      if (!live || hands) break
      const b = $(`aside [data-go=${k}]`, app)
      cur.style.opacity = 1
      at(b)
      await wait(950)
      if (!live || hands) break
      bring(b)
      cur.classList.remove('hit')
      void cur.getBBox()
      cur.classList.add('hit')
      go(k)
      say(`<b>${b.textContent.trim()}.</b> ${t}`)
      await wait(Math.max(3400, read(cp.textContent)))
    }
    cur.style.opacity = 0
    if (live && !hands) {
      go('overview')
      say('Click around. It works.')
    }
  }
  reel(
    S,
    fr,
    [
      [0.1, 1900],
      [0.2, 500],
      [0.7, 10000],
      [0.84, 900],
    ],
    (p) => {
      const m = innerWidth < 861,
        s = span(p, 0.7, 0.76)
      o.style.opacity = 1 - clamp(s * 2.2)
      n.style.opacity = clamp(s * 2.2 - 1.2)
      S.style.setProperty('--o', span(p, 0.1, 0.2))
      S.style.setProperty('--m', span(p, 0.64, 0.74))
      S.style.setProperty('--g', span(p, 0.72, 0.82))
      const mid = m ? 0 : -0.11 * fr.offsetWidth * (1 - span(p, 0.08, 0.19))
      let now = -1
      pn.forEach((e, i) => {
        const a = 0.2 + i * 0.1,
          t = span(p, a, a + 0.048),
          b = side[i],
          tx = b.offsetLeft - (m ? row.scrollLeft : 0) + b.offsetWidth / 2,
          ty = b.offsetTop + b.offsetHeight / 2,
          cx = e.offsetLeft + e.offsetWidth / 2,
          cy = e.offsetTop + e.offsetHeight / 2
        e.style.transform = `translate(${(tx - cx) * t + mid}px,${(ty - cy) * t}px) rotate(${+e.dataset.r * (1 - t)}deg) scale(${1 - (1 - (b.offsetWidth || 180) / e.offsetWidth) * t}, ${1 - (1 - (b.offsetHeight || 38) / e.offsetHeight) * t})`
        e.style.opacity = 1 - clamp((t - 0.72) / 0.28)
        const lit = t > 0.86
        b.classList.toggle('lit', lit)
        if (!m) {
          tg[i].style.top = ty + 'px'
          tg[i].style.opacity = clamp((t - 0.86) / 0.14) * (1 - span(p, 0.7, 0.74))
        }
        if (p > a - 0.004 && i > now) now = i
      })
      S.classList.toggle('mv', p < 0.74)
      if (now !== last && p < 0.7) {
        last = now
        if (now >= 0) bring(side[now])
      }
      if (p > 0.82 && !done) {
        done = true
        say('Click around. It works.')
        tour()
      }
      if (!done)
        say(
          p >= 0.7
            ? ''
            : now < 0
              ? 'Nothing knows about anything else.'
              : `${P[now].t === 'wines_FINAL_v3' ? 'The spreadsheet' : P[now].t.replace(/ \(.*/, '')} becomes <b>${P[now].to}</b>`,
        )
      fr.style.pointerEvents = done ? '' : 'none'
    },
    0.45,
  )
}
