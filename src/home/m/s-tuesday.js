// One Tuesday. You get one bar, because you can only do one thing at a time. BottleBrain gets four, and they overlap.
// The light outside changes with the clock, and one short line says what's going on.
import { $, once, calm, listen, onLeave, clamp, mix } from '../kit.js'
const A = 9,
  B = 21,
  pc = (h) => ((h - A) / (B - A)) * 100
const YOU = [
  [9, 10.4, 'Scan the delivery', 1],
  [10.4, 13, 'With customers'],
  [13, 14.2, 'Look it over', 1],
  [14.2, 17, 'With customers'],
  [17, 18, 'Press send', 1],
  [18, 21, 'Home'],
]
// from, to, what it says, what it says on a phone, color
const BB = [
  [[9, 21, 'Answers your website', 'Website', '#a9e0d2']],
  [
    [9.3, 11.8, 'Cleans up six photos', 'Photos', '#ffb59f'],
    [13.1, 15.5, 'Finds Pinot buyers', 'Buyers', '#d9c4fa'],
  ],
  [
    [10, 13, 'Drafts six descriptions', 'Descriptions', '#ffd27a'],
    [14.4, 17, 'Drafts the email', 'Email', '#ffb3c4'],
  ],
  [[11.1, 20.3, 'Lists what people asked for', 'Requests', '#bcd7f8']],
]
const ASKED = [
  [12, 'Lamb?'],
  [13.7, 'Under $25?'],
  [15.7, 'A gift?'],
  [18.1, 'Thai food?'],
  [19.7, 'Something cold?'],
]
// Three lines for the whole day. The clock moves fast, so each line has to stay long enough to read.
const SAY = [
  [9, 'You’re unpacking. The photos are already getting cleaned up.'],
  [11.1, 'You’re with a customer. BottleBrain’s doing the rest.'],
  [18, 'You’re home. Your website is still answering.'],
]
const SKY = [
  [9, 255, 221, 176],
  [10.4, 255, 238, 192],
  [11.3, 226, 241, 229],
  [12.3, 200, 226, 250],
  [15.4, 200, 226, 250],
  [17.3, 255, 186, 160],
  [18.4, 236, 140, 150],
  [19.4, 74, 32, 74],
  [21, 43, 18, 48],
]
export const css = `
.tu{margin-top:clamp(120px,15vw,220px);padding:clamp(80px,8vw,120px) 0 clamp(80px,8vw,120px);background:rgb(255,221,176);color:#1b1518;transition:color .5s}.tu.dk{color:#fff}.tu h2{font-size:clamp(34px,3.9vw,60px)}
.tu .nw{display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,3.4vw,54px);align-items:baseline;margin-top:clamp(24px,2.8vw,42px)}.tu .nw b{font-weight:500;font-size:clamp(40px,4.6vw,70px);letter-spacing:-.055em;line-height:1;font-variant-numeric:tabular-nums;min-width:3.9em}.tu .nw p{font-size:clamp(20px,2vw,29px);line-height:1.22;letter-spacing:-.03em;max-width:none}
.tu .bars1{position:relative;margin-top:clamp(28px,3vw,46px);display:grid;gap:10px}.tu .bars1 h3{display:flex;gap:10px;font:500 18px/1.1 var(--body);letter-spacing:-.015em}.tu .bars1 h3 em{font-style:normal;font-weight:400;opacity:.72;font-variant-numeric:tabular-nums}.tu .tr1{position:relative}.tu .tr1.yo{margin-bottom:12px}
.tu .in1{clip-path:inset(0 calc(100% - var(--t,0%)) 0 0)}.tu .in1,.tu .tk{display:grid;gap:6px}.tu .tk{position:absolute;inset:0}.tu .ln{position:relative;height:46px;border-radius:14px}.tu .yo .ln{height:72px;border-radius:18px}.tu .tk .ln{background:rgba(255,255,255,.34)}.tu.dk .tk .ln{background:rgba(255,255,255,.12)}
.tu .sg1{position:absolute;top:0;bottom:0;left:var(--a);width:calc(var(--w) - 4px);background:var(--c,#fff);border-radius:14px;color:#1b1518;display:flex;align-items:center;padding:0 15px;font-size:16px;line-height:1.15;letter-spacing:-.015em;white-space:nowrap;overflow:hidden}.tu .yo .sg1{border-radius:18px;white-space:normal}.tu .sg1.tap{--c:#1b1518;color:#fff;font-weight:500}.tu.dk .sg1.tap{--c:#5b2f63}.tu .bbb .sg1{font-weight:500}.tu .sg1 u{display:none;text-decoration:none}
.tu .qn{position:absolute;top:50%;left:var(--a);translate:0 -50%;background:#fff;color:#17483f;border-radius:99px 99px 99px 4px;padding:6px 11px;font-size:13.5px;line-height:1.1;font-weight:500;white-space:nowrap}
.tu .hd2{position:absolute;z-index:3;left:var(--t,0%);top:14px;bottom:0;width:0;border-left:2.5px solid currentColor;opacity:var(--ho,0);transition:opacity .4s}.tu .hd2::before{content:"";position:absolute;left:-15px;top:-27px;width:28px;height:28px;border-radius:50%;background:#ffb01f;box-shadow:0 0 0 7px rgba(255,190,60,.28);transition:background 1s,box-shadow 1s}.tu.dk .hd2::before{background:#fff;box-shadow:0 0 0 7px rgba(255,255,255,.16)}
.tu .hs{display:flex;justify-content:space-between;font-size:15px;font-variant-numeric:tabular-nums;opacity:.8;margin-top:2px}.tu .ag2{margin-top:14px;min-height:44px;font-weight:500;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;opacity:0;pointer-events:none;transition:opacity .4s}.tu .ag2.on{opacity:1;pointer-events:auto}
@media(max-width:1080px){.tu .qn{display:none}.tu .sg1{font-size:14.5px;padding:0 11px}}
@media(max-height:520px) and (min-width:560px){.tu{padding-block:44px}.tu .yo .ln{height:52px}.tu .ln{height:36px}.tu .in1,.tu .tk{gap:4px}}
@media(max-width:860px) and (min-height:521px),(max-width:559px){.tu .nw{grid-template-columns:minmax(0,1fr);gap:10px}.tu .nw p{min-height:2.44em}.tu .bars1{grid-template-columns:minmax(0,1fr) minmax(0,2.3fr);grid-template-rows:auto 580px;gap:12px 10px}.tu .bars1 h3{display:grid;gap:4px;font-size:16px}.tu .bars1 h3 em{font-size:14px}.tu .bars1 .h-y{grid-area:1/1}.tu .bars1 .h-b{grid-area:1/2}.tu .bars1 .yo{grid-area:2/1;margin:0}.tu .bars1 .bbb{grid-area:2/2}.tu .in1,.tu .tk{height:100%;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px}.tu .ln,.tu .yo .ln{height:100%;border-radius:12px}.tu .in1{clip-path:inset(0 0 calc(100% - var(--t,0%)) 0)}.tu .sg1,.tu .yo .sg1{left:0;right:0;width:auto;top:var(--a);bottom:auto;height:calc(var(--w) - 4px);border-radius:12px;font-size:14.5px;padding:0 10px}.tu .bbb .sg1{writing-mode:vertical-rl;padding:12px 0;justify-content:start;align-items:center}.tu .bbb .sg1 s{display:none}.tu .bbb .sg1 u{display:block}.tu .hd2,.tu .hs{display:none}}
`
const seg = ([a, b, t, s, c]) =>
  `<div class="sg1${s === 1 ? ' tap' : ''}" style="--a:${pc(a)}%;--w:${pc(b) - pc(a)}%${c ? `;--c:${c}` : ''}">${c ? `<s style="text-decoration:none">${t}</s><u>${s}</u>` : t}</div>`
const lane = (k) => '<div class="ln"></div>'.repeat(k)
export const html = `<section class="tu"><div class="wrap"><h2>One Tuesday, side by side.</h2><div class="nw"><b></b><p></p></div>
<div class="bars1"><h3 class="h-y">You<em>one thing at a time</em></h3><div class="tr1 yo"><div class="tk">${lane(1)}</div><div class="in1"><div class="ln">${YOU.map(seg).join('')}</div></div></div><h3 class="h-b">BottleBrain<em class="ct2"></em></h3><div class="tr1 bbb"><div class="tk">${lane(4)}</div><div class="in1">${BB.map((l, i) => `<div class="ln">${l.map(seg).join('')}${i ? '' : ASKED.map(([h, t]) => `<span class="qn" style="--a:${pc(h)}%">${t}</span>`).join('')}</div>`).join('')}</div></div><div class="hs">${['9 AM', '11', '1 PM', '3', '5', '7', '9 PM'].map((h) => `<span>${h}</span>`).join('')}</div><i class="hd2" aria-hidden="true"></i></div><button class="ag2">Play the day again</button></div></section>`
export function start(el) {
  const S = $('.tu', el),
    ck = $('.nw b', el),
    say = $('.nw p', el),
    ag = $('.ag2', el),
    ct = $('.ct2', el),
    LEN = 8400,
    LEAD = 2200
  let live = true,
    run = 0,
    said = -1,
    cnt = ''
  onLeave(() => (live = false))
  const at = (h) => {
    S.style.setProperty('--t', pc(h).toFixed(2) + '%')
    const m = Math.floor((h * 60) / 10) * 10,
      H = Math.floor(m / 60)
    ck.textContent = `${((H + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${H < 12 ? 'AM' : 'PM'}`
    let i = SKY.findIndex((s) => s[0] > h)
    i = i < 0 ? SKY.length - 1 : i
    const a = SKY[i - 1],
      b = SKY[i],
      k = clamp((h - a[0]) / (b[0] - a[0]))
    S.style.background = `rgb(${[1, 2, 3].map((q) => Math.round(mix(a[q], b[q], k))).join(',')})`
    S.classList.toggle('dk', h > 18.95)
    const c = BB.flat().filter(([f, t]) => h >= f && h < t).length,
      w =
        h >= B
          ? 'four things at once'
          : c > 1
            ? `${['', '', 'two', 'three', 'four'][c]} things at once`
            : 'answering your website'
    if (w !== cnt) ct.textContent = cnt = w
    let s = 0
    SAY.forEach(([t], j) => h >= t && (s = j))
    if (s !== said) {
      said = s
      say.textContent = SAY[s][1]
      if (!calm)
        say.animate(
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' },
        )
    }
  }
  const play = () => {
    const me = ++run
    ag.classList.remove('on')
    S.style.setProperty('--ho', 1)
    let p = 0,
      last = 0,
      lead = LEAD // the clock holds at nine for a beat, so the first line gets read too
    const f = (t) => {
      if (!live || me !== run) return
      const dt = Math.min(220, last ? t - last : 16)
      last = t
      const r = S.getBoundingClientRect()
      if (r.bottom > 0 && r.top < innerHeight) {
        if (lead > 0) lead -= dt
        else p = Math.min(1, p + dt / LEN)
      }
      at(mix(A, B, p))
      if (p < 1) requestAnimationFrame(f)
      else {
        S.style.setProperty('--ho', 0)
        ag.classList.add('on')
      }
    }
    requestAnimationFrame(f)
  }
  if (calm) return at(B)
  at(A)
  listen(ag, 'click', play)
  once($('.bars1', el), play, 0.45)
}
