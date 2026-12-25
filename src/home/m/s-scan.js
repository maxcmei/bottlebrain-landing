// The phone stays put and coaches each shot the way the real scanner does: bottle outline, level, one short instruction. Then the bottle is cut out, stood up straight and filed.
import { $, $$, icon, listen, once, calm, onLeave, loop, warm, clamp, more, WINES, money } from '../kit.js'
import { lift, setLift, liftCss, EDGE } from '../lift.js'
const Z = 1.28,
  L = ['olmo', 'kite', 'ember', 'halo', 'marl']
// How each bottle first shows up in the camera, and what the scanner says about it. Moves are [message, what gets fixed].
const TAKE = {
  olmo: [
    { lean: -8, x: 4.5, y: 1 },
    ['Straighten the phone.', { lean: -1.8 }],
    ['Move the phone right.', { x: 0.4, y: 0.2 }],
  ],
  kite: [{ lean: 6.5, x: -1, y: 0 }, ['Straighten the phone.', { lean: 1.8, x: 0.2 }]],
  ember: [{ lean: -2, x: -7, y: 0 }, ['Move the phone left.', { x: -0.3, lean: -1.6 }]],
  halo: [{ lean: 2.4, x: 0.6, y: 5 }, ['Lower the phone.', { y: 0.2, lean: 1.9 }]],
  marl: [{ lean: -5.5, x: 2, y: -1 }, ['Straighten the phone.', { lean: -1.6, x: 0.2, y: 0 }]],
}
export const scanCss = `${liftCss}
.cam{--cw:min(330px,78vw);position:relative;width:var(--cw);aspect-ratio:330/668;border-radius:54px;background:#0f0e10;padding:10px;box-shadow:0 0 0 1.5px #4b474c,0 40px 80px rgba(27,30,60,.28);margin-inline:auto}.cam .scr{position:relative;width:100%;height:100%;border-radius:45px;overflow:hidden;background:#141012;color:#fff;font:500 14px/1 "Geist"}
.cam .hd{position:absolute;left:0;right:0;top:0;height:64px;display:flex;align-items:end;justify-content:space-between;padding:0 20px 16px;font-size:14.5px}.cam .hd span:first-child{color:#d9d3d6}.cam .hd span:last-child{color:#b9b1b5;font-variant-numeric:tabular-nums}
.cam .vf{position:absolute;left:0;right:0;top:64px;aspect-ratio:3/4;overflow:hidden;background:#cbbfae}.cam .vf>div{position:absolute;inset:0}.cam .lift{--z:${Z};--accent:#4ce0a0}
.cam .gh{position:absolute;z-index:4;overflow:visible;transition:opacity .25s,left .3s,top .3s,width .3s,height .3s}.cam .gh path{fill:none;stroke:#ffffffb3;stroke-width:2.5px;stroke-dasharray:9 8;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 2px #0009);transition:stroke .2s,stroke-width .2s}.cam .gh.see path{stroke:#ffffffe6;stroke-dasharray:none}.cam .gh.good path{stroke:#4ce0a0;stroke-width:4px;stroke-dasharray:none}
.cam .lv{position:absolute!important;inset:auto!important;z-index:4;right:14px!important;top:14px!important;width:50px;height:50px;border:2.5px solid #fff;border-radius:50%;filter:drop-shadow(0 0 3px #0008);transition:opacity .25s,border-color .2s}.cam .lv::before{content:"";position:absolute;inset:11px;border:2px solid #ffffffb3;border-radius:50%}.cam .lv i{position:absolute;inset:15px;border-radius:50%;background:#ffc35c;box-shadow:0 0 0 2px #1410128c;transition:background .2s}.cam .lv.good{border-color:#4ce0a0}.cam .lv.good i{background:#4ce0a0}
.cam .hide{opacity:0}.cam .fl{position:absolute;inset:0;z-index:6;box-shadow:inset 0 0 0 5px #fff;opacity:0;pointer-events:none}
.cam .ct1{position:absolute;left:0;right:0;bottom:0;top:calc(64px + (var(--cw) - 20px)*4/3);display:grid;grid-template-rows:1fr auto;padding:12px 18px 20px}.cam .cue{display:flex;gap:8px;align-items:center;justify-content:center;font-size:16px;font-weight:600;letter-spacing:-.01em;text-align:center;line-height:1.25}.cam .cue .i{color:#ffc35c}.cam .cue.good .i{color:#4ce0a0}
.cam .kn{display:grid;grid-template-columns:1fr auto 1fr;align-items:center}.cam .stk1{position:relative;width:38px;height:50px;border-radius:7px;background:#2a2427}.cam .stk1 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:7px;box-shadow:0 0 0 1.5px #fff}.cam .sh{width:60px;height:60px;border-radius:50%;background:#8d8589;box-shadow:0 0 0 4px #ffffff2e;transition:background .2s,box-shadow .2s,transform .14s}.cam .sh.good{background:#fff;box-shadow:0 0 0 5px #ffffff59}.cam .sh.p{transform:scale(.86)}.cam .dnb{justify-self:end;background:#fff;color:#141012;border-radius:99px;padding:11px 14px;font-weight:600;font-size:13.5px;white-space:nowrap}
.fly{position:absolute;z-index:50;border-radius:14px;overflow:hidden;pointer-events:none;left:0;top:0;transform-origin:0 0}.fly img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(${Z})}
`
export const camera = () =>
  `<div class="cam" aria-hidden="true"><div class="scr"><div class="hd"><span>‹ Back</span><span class="no"></span></div><div class="vf">${L.map((k) => `<div class="sl">${lift(k)}</div>`).join('')}<svg class="gh" viewBox="0 0 100 370" preserveAspectRatio="none"><path d="M33 2h34q3 0 3 4v92q0 16 12 29 16 17 16 42v187q0 12-9 12H11q-9 0-9-12V169q0-25 16-42 12-13 12-29V6q0-4 3-4Z"/></svg><div class="lv"><i></i></div><i class="fl"></i></div><div class="ct1"><div class="cue"></div><div class="kn"><i class="stk1"></i><i class="sh"></i><span class="dnb">Done · 0</span></div></div></div></div>`
// Runs the whole delivery. onShot(i, viewfinder) files each finished picture. rate() can hurry the clock a little.
export function runCamera(
  root,
  { alive, onShot = async () => {}, onStart = () => {}, onEnd = () => {}, rate = () => 1.25 },
) {
  const vf = $('.vf', root),
    S = $$('.sl', root),
    LF = $$('.lift', root),
    gh = $('.gh', root),
    lv = $('.lv', root),
    cue = $('.cue', root),
    sh = $('.sh', root),
    fl = $('.fl', root),
    dnb = $('.dnb', root),
    stk = $('.stk1', root),
    no = $('.no', root)
  let run = 0
  const say = (t, good, ic) => {
      cue.classList.toggle('good', !!good)
      cue.innerHTML = (good ? icon('check', 18) : ic ? icon(ic, 18) : '') + t
    },
    ready = (g) => {
      gh.classList.toggle('good', g)
      sh.classList.toggle('good', g)
    }
  const pose = (i, s) => {
    setLift(LF[i], 0, s)
    lv.firstElementChild.style.transform = `translate(${clamp(s.lean * 2.1, -14, 14)}px,${clamp(s.y * 1.6, -9, 9)}px)`
    lv.classList.toggle('good', Math.abs(s.lean) < 2.5)
  }
  const tween = (ms, f, ok) =>
      new Promise((r) => {
        let v = 0,
          l = 0
        const g = (n) => {
          if (!ok()) return r()
          v += Math.min(60, l ? n - l : 0) * rate()
          l = n
          const p = clamp(v / ms)
          f(p)
          p < 1 ? requestAnimationFrame(g) : r()
        }
        requestAnimationFrame(g)
      }),
    ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
    hold = (ms, ok) => tween(ms, () => {}, ok)
  const frame = (i) => {
    const [x, y, w, h] = EDGE[L[i]].box,
      W = (w / 9) * Z * 1.08,
      H = (h / 12) * Z * 1.025
    Object.assign(gh.style, {
      left: 50 + (x / 9 + w / 18 - 50) * Z - W / 2 + '%',
      top: 50 + (y / 12 + h / 24 - 50) * Z - H / 2 + '%',
      width: W + '%',
      height: H + '%',
    })
  }
  const filed = (i) => {
    const im = new Image()
    im.src = `/art/tile-${L[i]}-s.webp`
    stk.append(im)
    dnb.textContent = `Done · ${i + 1}`
  }
  const last = () => {
    gh.classList.add('hide')
    lv.classList.add('hide')
    ready(false)
    say('All five are in.', 1)
    no.textContent = '5 of 5'
  }
  const play = async () => {
    const me = ++run,
      ok = () => alive() && me === run && root.isConnected
    onStart()
    stk.innerHTML = ''
    dnb.textContent = 'Done · 0'
    S.forEach((s, i) => {
      s.style.transform = `translateX(${i ? 100 : 0}%)`
      s.style.zIndex = i
    })
    if (calm) {
      S[0].style.transform = 'none'
      setLift(LF[0], 1)
      for (let i = 0; i < L.length; i++) await onShot(i, null)
      last()
      return onEnd()
    }
    for (let i = 0; i < L.length; i++) {
      const [from, ...fix] = TAKE[L[i]],
        s = { ...from }
      no.textContent = `${i + 1} of 5`
      pose(i, s)
      ready(false)
      gh.classList.remove('see')
      frame(i)
      if (!i) say('Looking for the bottle')
      if (i)
        await tween(
          360,
          (p) => {
            const e = ease(p)
            S[i].style.transform = `translateX(${(1 - e) * 100}%)`
            S[i - 1].style.transform = `translateX(${-e * 100}%)`
          },
          ok,
        )
      if (!ok()) return
      gh.classList.remove('hide')
      lv.classList.remove('hide')
      await hold(i ? 90 : 1000, ok)
      gh.classList.add('see')
      for (const [t, to] of fix) {
        if (!ok()) return
        say(t, 0, 'phone')
        await hold(i ? 550 : 700, ok)
        const a = { ...s }
        await tween(
          i ? 500 : 650,
          (p) => {
            const e = ease(p)
            for (const k in to) s[k] = a[k] + (to[k] - a[k]) * e
            pose(i, s)
          },
          ok,
        )
      }
      if (!ok()) return
      ready(true)
      say('Looks good. Take the photo.', 1)
      await hold(i ? 900 : 1300, ok)
      if (!ok()) return
      sh.classList.add('p')
      fl.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' })
      await hold(100, ok)
      sh.classList.remove('p')
      ready(false)
      gh.classList.add('hide')
      lv.classList.add('hide')
      say('Got it.', 1)
      await tween(i ? 850 : 1500, (p) => setLift(LF[i], p, s), ok)
      if (!ok()) return
      await hold(120, ok)
      if (!ok()) return
      filed(i)
      const f = onShot(i, vf)
      if (i === L.length - 1) await f
      else await hold(90, ok)
      if (!ok()) return
    }
    last()
    onEnd()
  }
  // Everything done at once, for someone who has already scrolled by.
  const finish = () => {
    run++
    S.forEach((s, i) => {
      s.style.transform = `translateX(${i === 4 ? 0 : -100}%)`
      setLift(LF[i], 1)
      if (stk.children.length <= i) filed(i)
    })
    last()
    onEnd()
  }
  return { play, finish, stop: () => run++ }
}
export const css = `${scanCss}
.sn{margin-top:clamp(120px,15vw,220px);padding:clamp(56px,8svh,96px) 0;background:#cfe0f8;--soft:#3d4a63}.sn .g{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(44px,7vw,112px);align-items:center}.sn .cam{--cw:min(330px,calc((100svh - var(--dock) - 56px)*.494))}
.sn h2{font-size:clamp(32px,3.5vw,54px);max-width:none}.sn .lede{font-size:18px;margin-top:12px;max-width:36em}
.sn ul{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(12px,1.5vw,20px);margin-top:clamp(24px,4svh,38px)}.sn li .t{aspect-ratio:4/5;border-radius:14px;background:rgba(255,255,255,.42);overflow:hidden;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}.sn li img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transform:scale(${Z})}.sn li.in img{opacity:1}.sn li.in .t{box-shadow:0 12px 26px rgba(30,50,100,.15)}
.sn li>div+div{opacity:0;transform:translateY(8px);transition:opacity .4s,transform .6s cubic-bezier(.16,1,.3,1)}.sn li.in>div+div{opacity:1;transform:none}.sn li b{display:flex;justify-content:space-between;gap:8px;font-weight:500;font-size:18px;letter-spacing:-.025em;margin-top:12px}.sn li span{display:block;color:var(--soft);font-size:14.5px;line-height:1.35;margin-top:3px;min-height:2.7em}
.sn .ac{display:flex;gap:10px 26px;align-items:center;margin-top:clamp(10px,2svh,20px);flex-wrap:wrap}.sn .st{display:inline-flex;gap:9px;align-items:center;font-weight:500;font-variant-numeric:tabular-nums;min-width:8.6em;color:#12543a}.sn .st .i{opacity:0;transition:opacity .3s}.sn .st.ok .i{opacity:1}.sn .ag{font-weight:500;color:var(--ink);min-height:44px;opacity:0;pointer-events:none;transition:opacity .4s;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}.sn .ag.on{opacity:1;pointer-events:auto}
.sn .fly{position:absolute}
@media(max-height:760px) and (min-width:861px){.sn .cam .hd{height:54px;padding-bottom:13px}.sn .cam .vf{top:54px}.sn .cam .ct1{top:calc(54px + (var(--cw) - 20px)*4/3);padding:8px 16px 15px}.sn .cam .cue{font-size:15px}.sn .cam .sh{width:50px;height:50px}.sn .cam .stk1{width:34px;height:44px}.sn .cam{border-radius:46px}.sn .cam .scr{border-radius:37px}}
@media(max-width:1080px) and (min-width:861px){.sn .lede{font-size:16px}.sn li span{display:none}}
@media(max-width:860px) and (min-height:521px),(max-width:559px){.sn .g{grid-template-columns:minmax(0,1fr);gap:14px;justify-items:center}.sn .cx{display:contents}.sn h2{order:1;font-size:27px;text-align:center}.sn .lede{display:none}.sn .cam{order:2;--cw:min(300px,70vw,calc((100svh - var(--dock) - 232px)*.494));border-radius:40px;padding:8px}.sn .cam .scr{border-radius:33px}.sn .cam .hd{height:44px;padding:0 16px 10px;font-size:12.5px}.sn .cam .vf{top:44px}.sn .cam .ct1{top:calc(44px + (var(--cw) - 16px)*4/3);padding:6px 12px 12px}.sn .cam .cue{font-size:12.5px;gap:5px;white-space:nowrap}.sn .cam .cue .i{width:15px}.sn .cam .sh{width:42px;height:42px}.sn .cam .stk1{width:28px;height:36px}.sn .cam .dnb{font-size:11.5px;padding:8px 10px}.sn .cam .lv{transform:scale(.8);transform-origin:100% 0}.sn ul{order:3;width:100%;gap:8px;margin:0}.sn li .t{border-radius:9px}.sn li b{font-size:13.5px;margin-top:6px;justify-content:center}.sn li b i{display:none}.sn li span{display:none}.sn .ac{order:4;margin:0;justify-content:center;font-size:15px}.sn .ac .more{display:none}}
@media(max-height:520px) and (min-width:560px){.sn .g{gap:32px}.sn .cam{--cw:calc((100svh - 24px)*.494);border-radius:30px;padding:6px}.sn .cam .scr{border-radius:25px}.sn .cam .hd{height:28px;padding:0 12px 6px;font-size:10.5px}.sn .cam .vf{top:28px}.sn .cam .ct1{top:calc(28px + (var(--cw) - 12px)*4/3);padding:3px 9px 7px}.sn .cam .cue{font-size:10.5px;gap:4px}.sn .cam .cue .i{width:12px}.sn .cam .sh{width:30px;height:30px}.sn .cam .stk1{width:21px;height:28px}.sn .cam .dnb{font-size:9.5px;padding:6px 8px}.sn .cam .lv{transform:scale(.55);transform-origin:100% 0}.sn h2{font-size:26px}.sn .lede{font-size:15px;line-height:1.4;margin-top:6px}.sn ul{margin-top:14px;gap:9px}.sn li b{font-size:14px;margin-top:6px}.sn li b i,.sn li span,.sn .ac .more{display:none}.sn .ac{margin-top:4px;font-size:15px}}
`
export const html = `<section class="sn"><div class="wrap"><div class="g">${camera()}<div class="cx"><h2>Unpack the box. Fill the website.</h2><p class="lede">Your phone tells you when the shot’s right. BottleBrain takes the background off, stands the bottle up straight and drafts the description. Nothing goes live until you’ve looked at it.</p><ul>${L.map((k) => `<li><div class="t"><img decoding="sync" src="/art/done-${k}.webp" alt="${WINES[k].name}"></div><div><b>${WINES[k].name}<i style="font-style:normal">${money(WINES[k].price)}</i></b><span>${WINES[k].short}</span></div></li>`).join('')}</ul><div class="ac"><span class="st"><em style="font-style:normal"></em>${icon('check', 18)}</span>${more('scanning', 'More about bottle photos')}<button class="ag">Watch it again</button></div></div></div></div></section>`
export function start(el) {
  const S = $('.sn', el),
    g = $('.g', el),
    li = $$('li', el),
    ag = $('.ag', el),
    st = $('.st', el),
    em = $('.st em', el)
  let live = true,
    done = 0,
    gone = 0,
    begun = false,
    over = false
  warm(S)
  const land = (i) => {
    if (li[i].classList.contains('in')) return
    li[i].classList.add('in')
    done++
    em.textContent = done === 5 ? 'Ready to check' : `${done} of 5`
    st.classList.toggle('ok', done === 5)
  }
  // The picture travels inside this section, not over the window, so it scrolls with the page and always lands in its own spot.
  const fly = (i, vf) => {
    if (!vf) return Promise.resolve(land(i))
    const G = g.getBoundingClientRect(),
      a = vf.getBoundingClientRect(),
      b = $('.t', li[i]).getBoundingClientRect(),
      f = document.createElement('div')
    f.className = 'fly'
    f.innerHTML = `<img src="/art/done-${L[i]}.webp" alt="">`
    f.style.width = a.width + 'px'
    f.style.height = a.height + 'px'
    g.append(f)
    const k = b.width / a.width,
      cut = (a.height - b.height / k) / 2
    const at = (r, s, dy = 0) => `translate(${r.x - G.x}px,${r.y - G.y - dy}px) scale(${s})`
    return f
      .animate(
        [
          { transform: at(a, 1), clipPath: 'inset(0 0 0 0 round 0px)' },
          { transform: at(b, k, cut * k), clipPath: `inset(${cut}px 0 ${cut}px 0 round ${14 / k}px)` },
        ],
        { duration: 520, easing: 'cubic-bezier(.45,0,.1,1)', fill: 'forwards' },
      )
      .finished.catch(() => {})
      .then(() => {
        land(i)
        setTimeout(() => f.remove(), 60)
      })
  }
  const reset = () => {
    over = false
    done = 0
    em.textContent = '0 of 5'
    st.classList.remove('ok')
    ag.classList.remove('on')
    $$('.fly', g).forEach((f) => f.remove())
    li.forEach((l) => l.classList.remove('in'))
  }
  const c = runCamera($('.cam', el), {
    alive: () => live,
    rate: () => 1.4 + gone * 1.1,
    onStart: reset,
    onShot: fly,
    onEnd: () => {
      over = true
      li.forEach((_, i) => land(i))
      ag.classList.add('on')
    },
  })
  em.textContent = '0 of 5'
  onLeave(() => {
    live = false
    c.stop()
  })
  const play = () => {
    begun = true
    c.play()
  }
  listen(ag, 'click', play)
  once(g, () => begun || play(), 0.35)
  if (calm) return
  loop(S, () => {
    const r = S.getBoundingClientRect()
    gone = clamp(-r.top / (r.height * 0.6))
  }) // it picks up the pace a little as you move on
  // Once it's fully out of sight, the rest gets filed at once, so it's done if you come back.
  const io = new IntersectionObserver((es) => {
    const e = es[es.length - 1]
    if (!e.isIntersecting && e.boundingClientRect.top < 0 && begun && !over) c.finish()
  })
  io.observe(S)
  onLeave(() => io.disconnect())
}
