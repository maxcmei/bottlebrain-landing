// The email card, used by the five reasons and the Emails page. Send works: it says who it went to, then resets so you can press it again.
import { $, icon, listen, WINES } from './kit.js'
export const mailCss = `
.mail{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 2px rgba(27,16,22,.06),0 30px 80px rgba(27,16,22,.13);font:400 16px/1.5 "Geist",sans-serif;color:#1b1518}.mail header{display:flex;align-items:center;gap:7px;height:44px;padding:0 17px;background:#f6f4f3;font-weight:500;font-size:14.5px;color:#4c4147}.mail header i{width:10px;height:10px;border-radius:50%;background:#dcd6d3}.mail header span{margin-left:7px}.mail .f{display:grid;grid-template-columns:72px 1fr;align-items:center;min-height:45px;padding:6px 20px;border-bottom:1px solid #f0edeb;font-size:15px;color:#7a6d73}.mail .f b{font-weight:500;color:#1b1518}.mail .f .to{justify-self:start;background:#f7e9ed;color:#8b1238;border-radius:99px;padding:4px 13px}.mail .bd{display:grid;grid-template-columns:1fr 136px;gap:22px;padding:22px 20px 20px}.mail .bd p+p{margin-top:12px}.mail .bd .pc{border-radius:12px;overflow:hidden;aspect-ratio:4/5;align-self:start}.mail .bd .pc+*{grid-column:1/-1}.mail .ft{display:flex;align-items:center;gap:16px;padding:0 20px 20px;font-size:14.5px;color:#7a6d73}.mail .snd{flex:none;display:grid;overflow:hidden;background:#8b1238;color:#fff;font-weight:500;min-height:44px;padding:0 20px;border-radius:10px;transition:background .25s,transform .14s}.mail .snd:hover{background:#a3163f}.mail .snd:active{transform:scale(.96)}.mail .snd.ok,.mail .snd.ok:hover{background:#1c6a48}.mail .snd span{grid-area:1/1;display:inline-flex;gap:9px;align-items:center;transition:transform .4s cubic-bezier(.3,0,.1,1),opacity .25s}.mail .snd span+span{transform:translateY(120%);opacity:0}.mail .snd.ok span{transform:translateY(-120%);opacity:0}.mail .snd.ok span+span{transform:none;opacity:1}
@media(max-width:520px){.mail .bd{grid-template-columns:1fr 96px;gap:14px;padding-inline:16px}.mail .f{padding-inline:16px;grid-template-columns:62px 1fr}}
`

export const mail = ({ to, subject, body, k }) =>
  `<article class="mail"><header><i></i><i></i><i></i><span>New email</span></header><div class="f"><span>From</span><b>Your Wine Shop</b></div><div class="f"><span>To</span><b class="to">${to}</b></div><div class="f"><span>Subject</span><b>${subject}</b></div><div class="bd"><div>${body.map((p) => `<p>${p}</p>`).join('')}</div><div class="pc"><img class="ph0" src="/art/color-${k}.webp" alt="${WINES[k].name} ${WINES[k].type}"></div></div><div class="ft"><button class="snd" data-to-who="${to}"><span>${icon('mail', 17)}Send</span><span aria-hidden="true">${icon('check', 17)}Sent</span></button><p role="status">Drafted for you. Nothing goes out until you send it.</p></div></article>`
export const wireMail = (root) =>
  listen(root, 'click', async (e) => {
    const b = e.target.closest('.snd')
    if (!b || b.classList.contains('ok')) return
    const s = $('p', b.parentElement),
      was = s.textContent
    b.classList.add('ok')
    s.textContent = `Off to ${b.dataset.toWho}.`
    await new Promise((r) => setTimeout(r, 3200))
    b.classList.remove('ok')
    s.textContent = was
  })
