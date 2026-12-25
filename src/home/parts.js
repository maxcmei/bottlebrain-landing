// The scripted conversation, used by the answers section and the Questions page.
import { $, wait, calm, money, WINES } from './kit.js'

export const partsCss = `
.ph{position:relative;display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,3vw,44px);align-items:center}
.phone{position:relative;width:min(250px,60vw);aspect-ratio:250/510;border-radius:40px;background:#0f0e11;padding:8px;box-shadow:0 0 0 1.5px #55515a,0 30px 60px rgba(20,10,16,.28)}.phone .scr{position:relative;width:100%;height:100%;border-radius:33px;overflow:hidden;background:#6e6257}
.phone .room{position:absolute;inset:0;background:linear-gradient(#8d8274 0 13%,#5d5147 13.3% 14.5%,#a4988a 15% 70%,#77695b 70.4%,#54483e);filter:blur(5px)}.phone .room::before{content:"";position:absolute;left:-10%;right:-10%;top:16%;height:52%;background:repeating-linear-gradient(90deg,#4c2f2b 0 26px,#a4988a 26px 34px,#3b4030 34px 60px,#a4988a 60px 70px,#6d5233 70px 96px,#a4988a 96px 104px);opacity:.7}
.phone .btl{position:absolute;left:50%;bottom:21%;translate:-50% 0;height:62%;width:auto;z-index:2;filter:brightness(.78) sepia(.24) contrast(.94);transition:filter .7s}.phone .cln{position:absolute;inset:0;z-index:1;background:linear-gradient(#fff,#f3f2f4 76%,#e4e2e6 76.3%,#f6f5f7);clip-path:inset(100% 0 0 0);transition:clip-path .9s cubic-bezier(.3,.9,.2,1)}.phone.done .cln{clip-path:inset(0)}.phone.done .btl{filter:none}
.phone .fr{position:absolute;inset:26px 26px 92px;z-index:3;border:2.5px solid #fff;border-radius:16px;clip-path:polygon(0 0,30px 0,30px 30px,0 30px,0 calc(100% - 30px),30px calc(100% - 30px),30px 100%,0 100%,0 0,100% 0,100% 30px,calc(100% - 30px) 30px,calc(100% - 30px) calc(100% - 30px),100% calc(100% - 30px),100% 100%,calc(100% - 30px) 100%,calc(100% - 30px) 0);transition:border-color .4s}.phone.done .fr{border-color:var(--p-acc,#8b1a3a)}
.phone .say{position:absolute;z-index:4;left:12px;right:12px;bottom:14px;height:50px;border-radius:21px;background:rgba(15,14,17,.92);color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font:500 15px/1 "Geist",sans-serif}.phone .say .i{color:#8fd6a9}
.thumbs{display:flex;gap:8px;flex-wrap:wrap}.thumbs button{width:62px;height:84px;border-radius:12px;background:var(--p-tile,rgba(20,10,16,.05));display:grid;place-items:center;transition:background .2s,box-shadow .2s;position:relative}.thumbs button:hover{background:var(--p-tile-h,rgba(20,10,16,.1))}.thumbs button[aria-pressed=true]{box-shadow:0 0 0 2px var(--p-acc,#8b1a3a)}.thumbs .btl{height:68px;width:auto}.thumbs i{position:absolute;right:5px;top:5px;width:17px;height:17px;border-radius:50%;background:#1d6b4a;color:#fff;display:grid;place-items:center;opacity:0;scale:.4;transition:.3s}.thumbs .ok i{opacity:1;scale:1}
.talkbox{display:flex;flex-direction:column;gap:9px;font-size:16px;line-height:1.42}.talkbox p{width:fit-content;max-width:86%;padding:11px 15px;border-radius:19px;background:var(--p-them,#f0eef0);color:var(--p-them-ink,inherit);border-bottom-left-radius:5px}.talkbox p.me{align-self:end;background:var(--p-acc,#8b1a3a);color:var(--p-acc-ink,#fff);border-radius:19px;border-bottom-right-radius:5px}.talkbox .pick{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;padding:9px 16px 9px 10px;border-radius:16px;background:var(--p-card,#fff);color:var(--p-card-ink,#1b1016);box-shadow:0 0 0 1px rgba(20,10,16,.08);width:min(300px,90%)}.talkbox .pick .btl{height:65px;width:52px;object-fit:cover;border-radius:8px}.talkbox .pick b{display:block;font-weight:600}.talkbox .pick span{font-size:14px;color:#6d5f69}.talkbox>*{animation:pop .5s cubic-bezier(.16,1,.3,1) both}@keyframes pop{from{opacity:0;transform:translateY(10px)}}
.talkbox .dots{display:flex;gap:5px;padding:15px 16px}.talkbox .dots i{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.35;animation:dot 1s infinite}.talkbox .dots i:nth-child(2){animation-delay:.15s}.talkbox .dots i:nth-child(3){animation-delay:.3s}@keyframes dot{40%{opacity:.9}80%{opacity:.35}}
.copyedit{outline-offset:8px;border-radius:6px;cursor:text}
.want{display:grid}.want li{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 2ch;gap:18px;align-items:center;padding:15px 0;border-top:1px solid var(--p-line,rgba(20,10,16,.12))}.want li:first-child{border-top:0}.want i{height:9px;border-radius:5px;background:var(--p-rail,rgba(20,10,16,.08));position:relative;overflow:hidden}.want i::after{content:"";position:absolute;inset:0;border-radius:5px;background:var(--p-acc,#8b1a3a);width:var(--w);transform-origin:0;animation:grow 1s cubic-bezier(.16,1,.3,1) both}.want b{font-weight:600;text-align:right;font-variant-numeric:tabular-nums}@keyframes grow{from{transform:scaleX(0)}}
.quad{display:grid;grid-template-columns:repeat(12,1fr);gap:18px;margin-top:48px}.q{border-radius:var(--q-r,28px);padding:clamp(24px,2.6vw,38px);position:relative;overflow:hidden}.q h3{font-size:clamp(23px,2vw,30px);letter-spacing:-.035em;max-width:15em}.q>p{color:var(--soft);margin-top:9px;max-width:32em}
.q1{grid-column:span 7;background:var(--q1,#e8e4e7)}.q1 .thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.q1 .thumbs button{width:auto;height:172px;border-radius:18px}.q1 .thumbs .btl{height:140px}.q1 .ph{margin-top:28px;--p-tile:rgba(255,255,255,.7);--p-tile-h:#fff}
.q2{grid-column:span 5;background:var(--q2,#f3dcdd);min-height:480px}.q2 .big{position:absolute;right:30px;bottom:-250px;height:620px;width:auto;rotate:12deg;filter:drop-shadow(24px 20px 24px rgba(80,20,10,.25))}.q2 .copyedit{margin-top:26px;font-size:clamp(19px,1.55vw,23px);line-height:1.45;letter-spacing:-.02em;color:var(--q2-ink,#3f1420);max-width:none;position:relative;z-index:1}
.q3{grid-column:span 5;background:var(--q3,#fff)}.q3 .talkbox{margin-top:24px;min-height:340px}.q4{grid-column:span 7;background:var(--q4,#f2ead4)}.q4 .want{margin-top:22px;font-size:18px}
@media(max-width:1080px){.q1,.q2,.q3,.q4{grid-column:1/-1}}
@media(max-width:600px){.q2{min-height:520px}.q2 .big{bottom:-330px}.q1 .thumbs button{height:120px;min-width:84px}.q1 .thumbs .btl{height:96px}.phone{width:200px}.ph{grid-template-columns:minmax(0,1fr);justify-items:center}}
`

/* A scripted conversation. Lines: ['me', text] | ['ai', text] | ['wine', key] */
export async function playChat(box, lines, { gap = 620, still = () => false } = {}) {
  const id = (box._id = (box._id || 0) + 1),
    ok = () => box._id === id && box.isConnected && !still()
  box.innerHTML = ''
  for (const [who, v] of lines) {
    if (who === 'ai' && !calm) {
      const d = document.createElement('p')
      d.className = 'dots'
      d.innerHTML = '<i></i><i></i><i></i>'
      box.append(d)
      await wait(gap)
      d.remove()
      if (!ok()) return false
    }
    box.insertAdjacentHTML(
      'beforeend',
      who === 'wine'
        ? `<div class="pick"><img class="btl" src="/art/color-${v}-s.webp" alt=""><span><b>${WINES[v].name}</b>${WINES[v].type} ${WINES[v].year}</span><b>${money(WINES[v].price)}</b></div>`
        : `<p class="${who === 'me' ? 'me' : ''}">${v}</p>`,
    )
    await wait(who === 'wine' ? 600 : 300 + 60 * v.split(' ').length)
    if (!ok()) return false
  }
  return true
}
