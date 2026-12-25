// Five reasons to write. Each card is the reason on the left and the actual email on the right.
import { $, $$, calm, loop, clamp, match, more, demo } from '../kit.js'
import { ground } from '../grounds.js'
import { mail, mailCss, wireMail } from '../mail.js'
const R = [
  {
    r: 'Something good just landed.',
    p: 'You can name three people who’d want it. BottleBrain can name the rest.',
    k: 'ferro',
    who: 'people who buy Nebbiolo',
    f: [['bought', 'neb']],
    s: 'The Barolo’s here',
    b: [
      'You’ve been buying Nebbiolo from us for a while, so you hear first.',
      'Ferro 2018. Dried rose, cherry and tar, and it wants a slow dinner. Want one put aside?',
    ],
    g: 'light',
    c: 'ruby',
  },
  {
    r: 'Something isn’t moving.',
    p: 'It’s a good bottle in a bad spot by the door. Tell the people who already drink it.',
    k: 'rio',
    who: 'people who buy Tempranillo',
    f: [
      ['bought', 'rioja'],
      ['recent', '90'],
    ],
    s: 'Your Tuesday bottle',
    b: [
      'We’ve got plenty of the Río and it’s drinking beautifully.',
      'Plum, leather, warm spice, $19. I’d start here.',
    ],
    g: 'layers',
    c: 'gold',
  },
  {
    r: 'You only got twelve bottles.',
    p: 'Give your best customers a head start before it goes on the shelf.',
    k: 'halo',
    who: 'top Champagne buyers',
    f: [
      ['bought', 'bubbles'],
      ['spend', '2000'],
    ],
    s: 'Twelve bottles. You first',
    b: [
      'We were given twelve of the Halo, and this is a short list.',
      'Write back today and I’ll hold yours until the weekend.',
    ],
    g: 'silk',
    c: 'sage',
  },
  {
    r: 'Somebody’s gone quiet.',
    p: 'They got busy. A note about their kind of wine is a good reason to come back.',
    k: 'juniper',
    who: 'Cabernet buyers, quiet 90 days',
    f: [
      ['bought', 'cab'],
      ['quiet', '90'],
    ],
    s: 'It’s been a while',
    b: [
      'The new Juniper Hill made me think of you.',
      'Blackcurrant, cedar, firm and dry, the way you like them. Stop in and I’ll open one.',
    ],
    g: 'fluted',
    c: 'plum',
  },
  {
    r: 'You’re pouring on Saturday.',
    p: 'Invite the people who come to tastings. Leave everyone else’s inbox alone.',
    k: 'marl',
    who: 'tasting regulars',
    f: [['events', '2']],
    s: 'Saturday, two o’clock',
    b: [
      'You’re one of the people who actually shows up to these.',
      'We’re opening something orange, and I want to watch your face.',
    ],
    g: 'silk',
    c: 'rose',
  },
]
// The list keeps the last card's bottom margin inside it and earlier cards have a little more, so the last one tucks in like the rest and the whole pile leaves together.
export const css = `${mailCss}
.s5 .stk{--st:14px;display:flow-root;margin-top:clamp(44px,5vw,72px)}.s5 .mid{display:none}.s5 .cw{position:sticky;top:calc(max(4.5svh,var(--dock) + 8px) + var(--i)*var(--st));height:min(82svh,620px,100svh - var(--dock) - 78px);margin-bottom:calc(6svh + (4 - var(--i))*var(--st))}.s5 .cd{position:relative;height:100%;border-radius:28px;overflow:hidden;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);background:#fff;box-shadow:0 0 0 1px var(--line),0 -14px 44px rgba(27,16,22,.07);transform-origin:50% 0;transform:scale(var(--s,1));will-change:transform}
.s5 .l{background:var(--bgc);padding:clamp(28px,3.6vw,56px);display:flex;flex-direction:column}.s5 .l h3{font-size:clamp(32px,3.3vw,50px);line-height:1.02;letter-spacing:-.045em}.s5 .l p{margin-top:16px;font-size:18px;line-height:1.5;color:var(--soft)}.s5 .l div{margin-top:auto;font-size:17px;color:var(--soft);line-height:1.35}.s5 .l div b{display:block;font-weight:500;font-size:clamp(44px,4vw,62px);line-height:1;letter-spacing:-.055em;color:var(--ink)}
.s5 .r{position:relative;display:grid;place-items:center;padding:24px;overflow:hidden}.s5 .r .mail{position:relative;width:min(500px,100%);box-shadow:0 30px 70px rgba(27,10,18,.26)}
@media(max-width:860px){.s5 .stk{--st:8px}.s5 .cw{top:calc(var(--dock) + 6px + var(--i)*var(--st));height:min(700px,100svh - var(--dock) - 46px)}.s5 .cd{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;border-radius:22px}.s5 .l{padding:22px 20px 16px}.s5 .l h3{font-size:28px}.s5 .l p{font-size:16px;margin-top:8px}.s5 .l div{margin-top:10px;font-size:15.5px}.s5 .l div b{display:inline;font-size:20px;letter-spacing:-.03em;margin-right:6px}.s5 .r{padding:14px;place-items:start center}.s5 .mail{font-size:14.5px}.s5 .mail .f{min-height:38px;font-size:14px}.s5 .mail .bd{padding-block:14px}.s5 .mail .ft{padding:0 16px 14px}.s5 .mail .ft p{display:none}}
@media(max-width:559px) and (max-height:720px){.s5 .stk{--st:5px}.s5 .cw{top:calc(var(--dock) + 4px + var(--i)*var(--st));height:calc(100svh - var(--dock) - 28px)}.s5 .l{padding:16px 18px 12px}.s5 .l h3{font-size:25px}.s5 .l p{font-size:15px;line-height:1.4;margin-top:6px}.s5 .l div{margin-top:6px}.s5 .r{padding:10px}.s5 .mail header{height:32px}.s5 .mail .f:first-of-type{display:none}.s5 .mail .bd{padding-block:11px;line-height:1.4;grid-template-columns:1fr 78px}.s5 .mail .bd p+p{margin-top:8px}.s5 .mail .ft{padding-bottom:11px}}
@media(max-width:860px) and (max-height:899px){.s5 .mid{display:flex;margin-bottom:6px;margin-right:20px}}@media(max-width:559px){.s5 .mid{width:100%;margin-right:0}}
@media(max-height:520px) and (min-width:560px){.s5 .cw{position:relative;top:0;height:auto;margin-bottom:20px}.s5 .cd{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);grid-template-rows:auto}.s5 .l div{margin-top:auto}.s5 .l div b{display:block;font-size:40px}.s5 .r{place-items:center;padding:18px}}
`
export const html = `<section class="sec s5"><div class="wrap"><h2>Five good reasons to write this week.</h2><p class="lede">You already say “I’ve got something for you” at the counter. These are those emails, drafted and addressed.</p>
<div class="stk">${R.map((x, i) => {
  const n = match(x.f.map(([kind, value]) => ({ kind, value }))).length
  return `<div class="cw" style="--i:${i};--bgc:${['#ffc4cb', '#ffd9a8', '#bfe3dc', '#dccbf5', '#ffb9a5'][i]};--soft:#4b3038"><article class="cd"><div class="l"><h3>${x.r}</h3><p>${x.p}</p><div><b>${n}</b>${x.who}</div></div><div class="r"><canvas class="gd" data-g="${x.g}" data-c="${x.c}"></canvas>${mail({ to: `${n} ${x.who}`, subject: x.s, body: x.b, k: x.k })}</div></article></div>`
}).join(
  '',
)}</div><p class="mo">${demo('mid')}${more('emails', 'More about emails')}${more('customers', 'More about customer groups')}</p></div></section>`
export function start(el) {
  wireMail(el)
  const G = $$('.gd', el).map((g, i) => {
    const k = g.dataset.g
    return ground(g, {
      kind: k,
      pal: g.dataset.c,
      at: { light: [0.5, 0.5], layers: [0.5, 0.42], silk: [0.5, 0.5], fluted: [0.5, 0.5] }[k],
      width: { light: 0.85, fluted: 1.0 }[k],
      seed: i * 5 + 1,
      fade: false,
    })
  })
  const W = $$('.cw', el),
    C = W.map((w) => w.firstElementChild)
  if (calm) return
  loop($('.stk', el), () => {
    const r = W.map((w) => w.getBoundingClientRect())
    C.forEach((c, i) => {
      let d = 0
      for (let j = i + 1; j < W.length; j++) d += clamp(1 - (r[j].top - r[i].top) / (r[i].height + 30))
      const v = (1 - d * 0.02).toFixed(4)
      if (c._v !== v) c.style.setProperty('--s', (c._v = v))
      if (G[i].s) G[i].s.hid = i < 4 && clamp(1 - (r[i + 1].top - r[i].top) / (r[i].height + 30)) > 0.93
    })
  }) // a card that's covered stops painting
}
