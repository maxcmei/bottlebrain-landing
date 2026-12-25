// One page per feature. Same shape every time: what it does with a working example, the details, the honest fine print, and the next one.
import {
  $,
  icon,
  demo,
  calm,
  once,
  listen,
  wait,
  onLeave,
  count,
  type,
  clamp,
  appWindow,
  wireApp,
  segCard,
  unmet,
  FEATURES,
  tone,
  WINES,
  RULES,
  match,
  SEGMENTS,
  buyers,
  TASTES,
} from '../kit.js'
import { playChat, partsCss } from '../parts.js'
import { camera, runCamera, scanCss } from './s-scan.js'
import { lift, setLift } from '../lift.js'
import { mail, mailCss, wireMail } from '../mail.js'
const pic = (k, s = '-s') =>
  `<img class="ph0" src="/art/color-${k}${s}.webp" alt="${WINES[k].name} ${WINES[k].type}" loading="lazy">`
const ev = (ic, a, b, c) =>
  `<div class="evc"><i>${icon(ic, 22)}</i><span>${a}</span><b>${b}</b><span>${c}</span></div>`
const P = {
  questions: {
    h: 'Your website can talk about wine now.',
    p: 'A shopper types what they’re cooking and what they want to spend. They get a wine from your shop, with the price and a link to buy it.',
    demo: '<div class="cardx"><div class="talkbox"></div></div>',
    d: [
      [
        'It does the budget math.',
        '“$300 for a case” and “around $25 a bottle” are different questions. It knows which one it’s being asked.',
        `<div class="calc"><span>A case for $300</span><b>12 bottles of Bay at $22</b><em>$264</em></div>`,
      ],
      [
        'It helps on every bottle’s own page.',
        'Someone already looking at a wine can ask about that one.',
        `<div class="bp"><div>${pic('briar')}</div><ul>${['What goes with this?', 'Is it a good gift?', 'Anything similar?', 'How should I serve it?'].map((x) => `<li>${x}</li>`).join('')}</ul></div>`,
      ],
      [
        'When you don’t have it, it says so.',
        'It offers something close, or takes a number and passes it to you.',
        ev('phone', 'Someone to call', 'Dana, 555 0142', 'Wants a Barolo around $60.'),
      ],
    ],
    f: [
      [
        'Where do the suggestions come from?',
        'Your own catalog. It refreshes on a schedule and favors what’s in stock.',
      ],
      ['Does it look like my shop?', 'It carries your name and your color.'],
      ['Can it promise somebody a bottle?', 'No. It takes the request, and you decide on the hold.'],
      ['Does checkout change?', 'No. Your store still handles the sale.'],
    ],
  },
  scanning: {
    h: 'Every bottle, clean and standing straight.',
    p: 'Walk down the row with your phone. It tells you when each shot is right, then BottleBrain takes the background off and lines every bottle up the same way.',
    demo: camera(),
    d: [
      [
        'It coaches you through the shot.',
        'Match the outline, center the dot, press the button. If the phone’s tilted or the label’s turned away, it tells you.',
        `<div class="gd3">${[
          [
            'M33 2h34q3 0 3 4v92q0 16 12 29 16 17 16 42v187q0 12-9 12H11q-9 0-9-12V169q0-25 16-42 12-13 12-29V6q0-4 3-4Z',
            'Outline',
          ],
          [0, 'Level'],
        ]
          .map(
            ([q, n]) =>
              `<div>${q ? `<svg viewBox="-3 -3 106 376"><path d="${q}"/></svg>` : '<i class="lvl"><u></u></i>'}<span>${n}</span></div>`,
          )
          .join(
            '',
          )}<div><svg viewBox="-4 -4 108 52" class="ar"><path d="M94 8C90 42 14 42 8 12M0 22l9-12 13 7"/></svg><span>Turn the label</span></div></div>`,
      ],
      [
        'The background comes off.',
        'And the label stays exactly as printed.',
        `<div class="lf">${lift('ember', 'A bottle photographed on a back counter')}</div>`,
      ],
      [
        'They all match.',
        'Same size, same angle, same light, so your shop page looks like one shop.',
        `<div class="six">${['juniper', 'kite', 'olmo', 'halo', 'vale', 'ember'].map((k) => `<img class="ph0" src="/art/tile-${k}-s.webp" alt="${WINES[k].name}" loading="lazy">`).join('')}</div>`,
      ],
    ],
    f: [
      ['Do I need a photo setup?', 'No. A phone and the back counter are enough.'],
      ['Can I do a whole delivery at once?', 'Yes. Scan down the row, then check the pictures together.'],
      ['Does anything get posted by itself?', 'No. You approve each photo first.'],
      [
        'How do they get to my site?',
        'BottleBrain gives you a file to import into Lightspeed. On another system? We’ll check it with you on the demo.',
      ],
    ],
  },
  descriptions: {
    h: 'Something better than “great with steak.”',
    p: 'BottleBrain writes a first draft for the wines that don’t have one. You read it, change what you’d say differently, and keep it.',
    demo: '<div class="cardx wr"><div class="pcx"></div><div><h3></h3><p></p></div></div>',
    d: [
      [
        'Do a whole shelf at once.',
        'Pick the wines that are missing words and draft them together.',
        `<ul class="lst">${['juniper', 'bay', 'rio', 'fawn'].map((k) => `<li><i>${icon('check', 15)}</i><b>${WINES[k].name}</b><span>${WINES[k].type}</span></li>`).join('')}</ul>`,
      ],
      [
        'Change it until it sounds like you.',
        'Every section can be edited. Go ahead, this one works.',
        `<p class="edt" contenteditable="plaintext-only" spellcheck="false" aria-label="Example description, editable">${WINES.briar.long}</p>`,
      ],
      [
        'Send it where your listings live.',
        'Export the finished ones and import them into Lightspeed.',
        ev('file', 'Ready to import', '18 descriptions', 'Checked by you.'),
      ],
    ],
    app: ['desc', 'This is the screen you’d use.'],
    f: [
      [
        'Will it make things up?',
        'It’s a draft, so read it before it goes anywhere. You have the last word on every one.',
      ],
      [
        'Does it overwrite what I’ve written?',
        'Drafts wait for you. Nothing changes on your site until you import it.',
      ],
      ['Can I redo one I don’t like?', 'Yes. Ask for another, or edit the one you have.'],
      [
        'Do I need to be on Lightspeed?',
        'The import file is made for Lightspeed. If you’re on something else, we’ll check it on the demo.',
      ],
    ],
  },
  requests: {
    h: 'Hear about the sale you almost had.',
    p: 'Someone wanted a white Rioja under $20 and you didn’t have one. They’d normally just leave. Now it goes on a list, in their own words.',
    demo: `<div class="cardx um"><h3>Asked for this month</h3>${unmet(5)}</div>`,
    d: [
      [
        'The same request keeps coming up.',
        'You see how often, so it’s in your head when your rep walks in.',
        '<div class="calc"><span>White Rioja under $20</span><b>Seven people asked</b><em>7</em></div>',
      ],
      [
        'Some of them left a number.',
        'Those go in their own list, with what they wanted.',
        ev('phone', 'Someone to call', 'Owen, sparkling for a wedding', 'Prefers email.'),
      ],
      [
        'You also see what they liked.',
        'Which wines got recommended and which ones people opened.',
        ev('pie', 'What gets clicked', 'Vale Riesling', 'Recommended, and they opened it.'),
      ],
    ],
    app: ['gaps', 'Everything they asked for, in one list.'],
    f: [
      [
        'Is every miss a gap on my shelf?',
        'Not always. Sometimes a wine’s just listed under a different name, so take a look before you order.',
      ],
      ['Do I get told about a new lead?', 'Yes. Your team gets an email.'],
      ['Can I read the conversations?', 'Where it’s turned on for your account, yes.'],
      ['Does it reserve bottles?', 'No. You follow up by phone or email and decide.'],
    ],
  },
  customers: {
    h: 'Find the people who’d actually want it.',
    p: 'You know your regulars. BottleBrain knows all of them, by what they’ve bought, how lately and how often.',
    demo: `<div class="cardx rb"><h3>Build a group</h3><div class="rl"></div><div class="ad"><button class="mini" data-add>${icon('plus', 15)}Add a rule</button></div><div class="tt"><b data-n="0">0</b><span>people in this example shop</span></div></div>`,
    d: [
      [
        'Some groups are already made.',
        'Best customers, case buyers, people who’ve gone quiet.',
        `<div class="sgs">${[2, 3, 4].map((i) => segCard(SEGMENTS[i]).replace('<button', '<div').replace('</button>', '</div>')).join('')}</div>`,
      ],
      [
        'Grouped by taste, too.',
        'Somebody who keeps coming back for Pinot belongs with the other Pinot people.',
        `<div class="pls">${Object.values(TASTES)
          .map((t) => `<span>${t.name}</span>`)
          .join('')}</div>`,
      ],
      [
        'Look before you write.',
        'Open a group to see who’s in it and what they’ve been buying, and take anyone out.',
        ev('users', 'Ellen M.', 'Mostly Nebbiolo', 'Last in five weeks ago.'),
      ],
    ],
    app: ['segments', 'Click a group and it starts the email.'],
    f: [
      ['Where does this come from?', 'The purchase history you already have.'],
      [
        'Can I make my own rules?',
        'Yes. Combine what they bought, when, how much they’ve spent and whether they came to a tasting.',
      ],
      ['Can I move people around?', 'Yes. You can adjust who’s in a group.'],
      [
        'Does this include people who only chatted?',
        'No. A question on your website is a separate thing from a purchase.',
      ],
    ],
  },
  emails: {
    h: '“I’ve got something for you.” Sent to the right people.',
    p: 'Pick a wine or a group. BottleBrain drafts the email and shows you who’d get it. You change what you like and send it.',
    demo: '<div class="mlx"></div>',
    d: [
      [
        'Start from a reason.',
        'One bottle, one producer, an allocation, or a round-up of what’s new.',
        `<div class="pls">${['One bottle', 'A producer', 'An allocation', 'What’s new'].map((t) => `<span>${t}</span>`).join('')}</div>`,
      ],
      [
        'See who’s getting it.',
        'Check the names before anything goes out.',
        `<ul class="lst">${buyers('ferro')
          .filter((p) => p.by.neb < 15 && p.by.neb > 6)
          .filter((p, i, a) => i % 9 === 0)
          .slice(0, 4)
          .map(
            (p) =>
              `<li><i>${icon('check', 15)}</i><b>${p.name}</b><span>${p.by.neb} bottles of Nebbiolo</span></li>`,
          )
          .join('')}</ul>`,
      ],
      [
        'Your hand’s on the button.',
        'It lands in Constant Contact as an unsent draft. You send it from there.',
        ev(
          'mail',
          'Draft, not sent',
          'The Barolo’s here',
          `${buyers('ferro').length} people who buy Nebbiolo`,
        ),
      ],
    ],
    app: ['campaigns', 'Pick a wine and the email changes.'],
    f: [
      ['Does it send by itself?', 'Never. It makes drafts.'],
      ['Can I set up a regular one?', 'Yes. A schedule can prepare drafts for you to look over.'],
      ['Can I change the words?', 'All of them.'],
      ['What if I don’t use Constant Contact?', 'You can download the email as HTML and take it with you.'],
    ],
  },
}
const css = `${partsCss}${scanCss}${mailCss}
.fp{--soft:#4a3d43}.fp .top{background:var(--tn);padding:0 0 clamp(80px,8vw,120px)}.fp .top .g0{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:clamp(40px,7vw,120px);align-items:center;padding-top:clamp(120px,17svh,180px);min-height:min(100svh,820px)}.fp h1{font-size:clamp(42px,4.9vw,76px);line-height:1.01;max-width:9.5em}.fp .lede{margin-top:20px}.fp .top .btn:not(.small){margin-top:28px}
.fp .top .cam .sh{width:52px;height:52px}.fp .top .cam .dnb{padding-inline:11px}.fp .top .cam{--cw:min(272px,74vw)}.fp .top .cam .ct1{padding:8px 14px 14px}.fp .top .cam .cue{font-size:15px}.fp .top .cam .sh{width:50px;height:50px}.fp .top .cam .hd{height:64px}
.fp .cardx{background:#fff;border-radius:26px;padding:clamp(20px,2.4vw,32px);box-shadow:0 30px 70px rgba(40,20,30,.13)}.fp .cardx .talkbox{min-height:410px;font:400 17px/1.42 "Geist"}.fp .cardx h3{font-size:22px}
.fp .wr{display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:start;min-height:320px}.fp .wr .pcx{border-radius:18px;overflow:hidden;aspect-ratio:4/5}.fp .wr h3{font-size:30px;letter-spacing:-.04em;line-height:1.05}.fp .wr p{margin-top:14px;font-size:18px;line-height:1.5}
.fp .um li{font-size:17px;padding:17px 0}.fp .um{--bar:#c2264f}
.fp .rl{display:grid;gap:10px;margin-top:18px}.fp .rl div{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:13px 14px 13px 18px;border-radius:15px;background:#f4effb;font-size:16.5px}.fp .rl select{min-height:40px;border:0;border-radius:10px;background:#fff;padding:0 10px;font-weight:500;box-shadow:0 0 0 1px rgba(60,30,90,.18)}.fp .rl button{margin-left:auto;width:40px;height:40px;border-radius:10px;display:grid;place-items:center}.fp .rl button:hover{background:rgba(60,30,90,.1)}.fp .ad{margin-top:12px}.fp .mini{min-height:44px}.fp .tt{display:flex;gap:14px;align-items:baseline;margin-top:20px;color:var(--soft)}.fp .tt b{font-weight:500;font-size:64px;letter-spacing:-.055em;line-height:1;color:#5a2d93;font-variant-numeric:tabular-nums}
.fp .dd{display:grid;gap:clamp(64px,8vw,120px);padding-top:clamp(96px,11vw,170px)}.fp .dd article{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1fr);gap:clamp(30px,6vw,100px);align-items:center}.fp .dd article:nth-child(even) .vz{order:-1}.fp .dd h2{font-size:clamp(30px,3.1vw,48px);line-height:1.05}.fp .dd p.t{margin-top:14px;font-size:19px;line-height:1.5;color:var(--soft);max-width:27em}.fp .vz{background:var(--tn);border-radius:32px;min-height:340px;display:grid;place-items:center;padding:clamp(22px,3vw,44px);overflow:hidden;position:relative}
.fp .evc{background:#fff;border-radius:20px;padding:24px;display:grid;grid-template-columns:52px 1fr;gap:2px 18px;width:min(420px,100%);color:var(--soft);font-size:16px;line-height:1.4}.fp .evc i{grid-row:span 3;width:52px;height:52px;border-radius:15px;background:var(--tn);color:#1b1518;display:grid;place-items:center}.fp .evc b{font-weight:500;font-size:22px;letter-spacing:-.03em;color:var(--ink);line-height:1.2}.fp .evc>:nth-child(n+3){grid-column:2}
.fp .calc{background:#fff;border-radius:20px;padding:26px;width:min(420px,100%);display:grid;grid-template-columns:1fr auto;align-items:end;gap:4px 16px;color:var(--soft)}.fp .calc span{grid-column:1/-1}.fp .calc b{font-weight:500;font-size:22px;letter-spacing:-.03em;color:var(--ink);line-height:1.15}.fp .calc em{font-style:normal;font-size:52px;line-height:.9;letter-spacing:-.05em;color:var(--ink)}
.fp .bp{display:grid;grid-template-columns:190px 1fr;gap:22px;align-items:center;width:100%}.fp .bp>div{border-radius:18px;overflow:hidden;aspect-ratio:4/5}.fp .bp ul,.fp .pls{display:flex;flex-wrap:wrap;gap:10px}.fp .bp li,.fp .pls span{background:#fff;border-radius:99px;padding:12px 19px;font-weight:500;font-size:16.5px}.fp .pls{justify-content:center;max-width:440px}.fp .pls span{font-size:19px;padding:14px 23px}
.fp .gd3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:100%;text-align:center;font-weight:500;color:#fff}.fp .gd3>div{background:#141012;border-radius:20px;height:270px;display:grid;grid-template-rows:1fr auto;place-items:center;padding:22px 8px 18px}.fp .gd3 svg{height:172px}.fp .gd3 svg path{fill:none;stroke:#4ce0a0;stroke-width:4;stroke-linejoin:round;stroke-linecap:round}.fp .gd3 .ar{height:52px}.fp .gd3 .ar path{stroke:#ffc35c;stroke-width:5}.fp .lvl{position:relative;width:92px;height:92px;border:3px solid #fff;border-radius:50%}.fp .lvl::before{content:"";position:absolute;inset:22px;border:2.5px solid #ffffffb3;border-radius:50%}.fp .lvl u{position:absolute;inset:29px;border-radius:50%;background:#4ce0a0;animation:bub 5s ease-in-out infinite}@keyframes bub{0%,100%{transform:translate(0,0);background:#4ce0a0}30%,45%{transform:translate(20px,-9px);background:#ffc35c}}
.fp .lf{position:relative;width:min(330px,80%);aspect-ratio:3/4;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(30,40,80,.2)}.fp .lf .lift{--z:1.3}.fp .six{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}.fp .six img{border-radius:14px;aspect-ratio:4/5}
.fp .lst{background:#fff;border-radius:20px;padding:8px 24px;width:min(420px,100%)}.fp .lst li{display:grid;grid-template-columns:28px auto 1fr;gap:12px;align-items:center;padding:15px 0;border-top:1px solid var(--line);font-size:16.5px}.fp .lst li:first-child{border:0}.fp .lst i{width:28px;height:28px;border-radius:50%;background:var(--tn);display:grid;place-items:center}.fp .lst b{font-weight:500}.fp .lst span{color:var(--soft);text-align:right}.fp .edt{background:#fff;border-radius:20px;padding:26px 28px;font-size:20px;line-height:1.48;letter-spacing:-.015em;cursor:text;width:min(460px,100%)}.fp .sgs{display:grid;gap:10px;width:min(440px,100%);--u-ink:#1d1520;--u-soft:#5d4f6b;--u-line:transparent;--u-wine:#5a2d93;font-family:"Geist"}.fp .sgs .seg{padding:17px 20px;font-size:15px}.fp .sgs .seg b{font-size:17px}.fp .sgs .seg em{font-size:24px}
.fp .ap{padding-top:clamp(96px,11vw,170px)}.fp .ap h2{font-size:clamp(30px,3.1vw,48px)}.fp .ap .bx1{margin-top:34px;background:var(--tn);border-radius:32px;padding:clamp(12px,2.4vw,34px)}.fp .ap .app{--app-h:620px;box-shadow:0 30px 80px rgba(27,16,22,.16)}
.fp .qa{padding-top:clamp(96px,11vw,170px)}.fp .qa h2{font-size:clamp(30px,3.1vw,48px)}.fp .qa dl{margin:36px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:38px clamp(30px,6vw,100px)}.fp .qa dt{font-weight:500;font-size:21px;letter-spacing:-.025em;line-height:1.25}.fp .qa dd{margin:8px 0 0;color:var(--soft);font-size:17.5px;line-height:1.5}
.nx{display:block;text-decoration:none;color:#1b1518;background:var(--nt);margin-top:clamp(110px,13vw,190px);padding:clamp(56px,6vw,92px) 0}.nx .wrap{display:flex;justify-content:space-between;align-items:center;gap:24px}.nx span{font-size:17px}.nx b{display:block;font-weight:500;font-size:clamp(32px,4.2vw,64px);letter-spacing:-.045em;line-height:1.05;margin-top:6px}.nx .i{transition:transform .3s;flex:none}.nx:hover .i{transform:translateX(10px)}.nx+.end,div:has(>.nx)+.end{margin-top:0}
@media(max-width:980px){.fp .top .g0{grid-template-columns:minmax(0,1fr);padding-top:104px;gap:44px}}@media(max-width:860px){.fp .dd article{grid-template-columns:minmax(0,1fr);gap:24px}.fp .dd article:nth-child(even) .vz{order:0}.fp .vz{min-height:0;border-radius:24px}.fp .qa dl{grid-template-columns:minmax(0,1fr);gap:28px}.fp .wr{grid-template-columns:120px 1fr;gap:18px;min-height:380px}.fp .wr h3{font-size:24px}.fp .wr p{font-size:16.5px}.fp .bp{grid-template-columns:120px 1fr;gap:14px}.fp .bp li{font-size:15px;padding:10px 14px}.fp .gd3{gap:8px}.fp .gd3>div{height:220px;font-size:14.5px}.fp .gd3 svg{height:130px}.fp .gd3 .ar{height:36px;max-width:74px}.fp .lvl{scale:.75}.fp .tt b{font-size:52px}.fp .ap .bx1{margin-inline:-12px;border-radius:24px}}
`
export const page = (id) => {
  const x = P[id],
    i = FEATURES.findIndex((f) => f[0] === id),
    nx = FEATURES[(i + 1) % FEATURES.length]
  return {
    css,
    html: `<div class="fp" data-f="${id}" style="--tn:${tone(id)}"><section class="top" id="top"><div class="wrap g0"><div><h1>${x.h}</h1><p class="lede">${x.p}</p>${demo()}</div><div class="dm">${x.demo}</div></div></section>
<section class="dd wrap">${x.d.map(([h, p, v]) => `<article><div><h2>${h}</h2><p class="t">${p}</p></div><div class="vz">${v}</div></article>`).join('')}</section>
${x.app ? `<section class="ap wrap"><h2>${x.app[1]}</h2><div class="bx1">${appWindow(x.app[0])}</div></section>` : ''}
<section class="qa wrap"><h2>Good to know</h2><dl>${x.f.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></section></div>
<a class="nx" href="#${nx[0]}" style="--nt:${nx[2]}"><div class="wrap"><div><span>Next</span><b>${nx[1]}</b></div>${icon('arrow', 54)}</div></a>`,
    start: (el) => start(el, id),
  }
}
function start(el, id) {
  let live = true
  onLeave(() => (live = false))
  const app = $('.app', el),
    dm = $('.dm', el)
  if (app) wireApp(app)
  if (id === 'questions') {
    const T = [
      [
        ['me', 'What goes with Thai food? Around $25.'],
        ['ai', 'Vale. It’s a Riesling with just enough sweetness to calm the chili down.'],
        ['wine', 'vale'],
        ['me', 'Too sweet?'],
        ['ai', 'Barely. You’ll taste lime first.'],
      ],
      [
        ['me', 'My dad loves a big red. We’re grilling lamb.'],
        ['ai', 'Juniper Hill. It’s firm enough for the lamb, and he’ll like the cedar.'],
        ['wine', 'juniper'],
        ['me', 'Should I open it early?'],
        ['ai', 'An hour if you can.'],
      ],
    ]
    ;(async () => {
      for (let i = 0; live; i = (i + 1) % 2) {
        await playChat($('.dm .talkbox', el), T[i], { gap: 850, still: () => !live })
        if (calm) return
        await wait(5200)
      }
    })()
  }
  if (id === 'scanning') {
    const c = runCamera($('.cam', el), {
      alive: () => live,
      onEnd: async () => {
        if (calm) return
        await wait(2200)
        if (live) c.play()
      },
    })
    onLeave(c.stop)
    c.play()
    const lf = $('.lf .lift', el)
    setLift(lf, 0)
    once(
      lf,
      async () => {
        while (live) {
          if (calm) return setLift(lf, 1)
          await wait(900)
          const t0 = performance.now()
          await new Promise((r) => {
            const f = (n) => {
              if (!live) return r()
              const p = clamp((n - t0) / 3200)
              setLift(lf, p, { lean: -5.5, x: 1.5 })
              p < 1 ? requestAnimationFrame(f) : r()
            }
            requestAnimationFrame(f)
          })
          await wait(3600)
          if (!live) return
          setLift(lf, 0, { lean: -5.5, x: 1.5 })
        }
      },
      0.5,
    )
  }
  if (id === 'descriptions') {
    const K = ['olmo', 'fawn', 'rio', 'halo']
    ;(async () => {
      for (let i = 0; live; i = (i + 1) % K.length) {
        const w = WINES[K[i]]
        $('.pcx', el).innerHTML = pic(K[i], '')
        $('.wr h3', el).textContent = `${w.name} ${w.type}`
        await type($('.wr p', el), w.long, 17)
        if (calm) return
        await wait(5600)
      }
    })()
  }
  if (id === 'customers') {
    const rules = [
        { kind: 'bought', value: 'pinot' },
        { kind: 'quiet', value: '90' },
      ],
      rl = $('.rl', el),
      n = $('.tt b', el),
      add = $('[data-add]', el)
    const draw = () => {
      rl.innerHTML = rules
        .map(
          (r, i) =>
            `<div><span>${RULES[r.kind].label}</span><select data-i="${i}" aria-label="${RULES[r.kind].label}">${RULES[r.kind].options.map(([v, t]) => `<option value="${v}"${v === r.value ? ' selected' : ''}>${t}</option>`).join('')}</select><button data-x="${i}" aria-label="Remove this rule">${icon('x', 16)}</button></div>`,
        )
        .join('')
      add.hidden = rules.length >= 4
      count(n, match(rules).length)
    }
    listen(rl, 'change', (e) => {
      rules[+e.target.dataset.i].value = e.target.value
      count(n, match(rules).length)
    })
    listen(rl, 'click', (e) => {
      const b = e.target.closest('[data-x]')
      if (b) {
        rules.splice(+b.dataset.x, 1)
        draw()
      }
    })
    listen(add, 'click', () => {
      const k = Object.keys(RULES).find((q) => !rules.some((r) => r.kind === q))
      if (k) {
        rules.push({ kind: k, value: RULES[k].options[0][0] })
        draw()
      }
    })
    draw()
  }
  if (id === 'emails') {
    const M = [
        [
          'ferro',
          'people who buy Nebbiolo',
          'The Barolo’s here',
          [
            'You’ve been buying Nebbiolo from us for a while, so you hear first.',
            'Ferro 2018. Dried rose, cherry and tar. Want one put aside?',
          ],
        ],
        [
          'briar',
          'people who buy Pinot Noir',
          'Your kind of Pinot',
          [
            'This is the one I’d hand you across the counter.',
            'Briar 2023. Red cherry and damp leaves, light on its feet.',
          ],
        ],
        [
          'fawn',
          'people who buy Rosé',
          'For the patio',
          ['It’s warm enough now, and you usually buy a few.', 'Fawn 2024. Bone dry, a little salty, $18.'],
        ],
      ],
      box = $('.mlx', el)
    wireMail(el)
    ;(async () => {
      for (let i = 0; live; i = (i + 1) % 3) {
        const [k, who, s, b] = M[i]
        box.innerHTML = mail({ to: `${buyers(k).length} ${who}`, subject: s, body: b, k })
        if (calm) return
        box.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' },
        )
        await wait(9000)
      }
    })()
  }
}
