// The cleanup, shown plainly: a line runs up both sides of the bottle, clean light opens out from behind it until the back room is gone,
// and the bottle swings into an upright outline and settles on its own shadow.
// Every layer is the same 900 by 1200 picture, so the cut-out, the line and the finished photo line up exactly.
import { EDGE, WALL } from './outlines.js'
import { clamp, span } from './kit.js'
export const liftCss = `
.lift{position:absolute;inset:0;overflow:hidden;background:#cbb79c;--z:1.2}.lift .ly{position:absolute;inset:0;width:100%;height:100%}.lift .ly img,.lift .ly svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.lift .mv{transform:translate(var(--dx,0%),var(--dy,0%)) rotate(var(--ln,0deg)) scale(var(--z));will-change:transform}.lift .up{transform:scale(var(--z))}
.lift .pp{background:linear-gradient(${WALL.join(',')});opacity:var(--pp,0);-webkit-mask-image:radial-gradient(ellipse var(--rx,0%) var(--ry,0%) at 50% 50%,#000 58%,transparent 100%);mask-image:radial-gradient(ellipse var(--rx,0%) var(--ry,0%) at 50% 50%,#000 58%,transparent 100%)}
.lift .ct{opacity:var(--co,0)}.lift .dn{opacity:var(--ok,0)}
.lift .ed path{fill:none;stroke:#fff;stroke-width:5.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--tr,0));opacity:var(--eo,0)}.lift .ed path.sd{stroke:rgba(20,8,14,.34);stroke-width:12;opacity:calc(var(--eo,0)*.7)}
.lift .aim path{fill:none;stroke:var(--accent,#8b1238);stroke-width:2.6;stroke-dasharray:9 9;stroke-linecap:round;opacity:var(--po,0)}
`
const both = (k, c = '', len = '') =>
  ['l', 'r'].map((h) => `<path${c ? ` class="${c}"` : ''}${len} d="${EDGE[k][h]}"/>`).join('')
export const lift = (k, alt = '') =>
  `<div class="lift" data-k="${k}"><div class="ly"><div class="ly mv"><img decoding="sync" src="/art/feed-${k}.webp" alt="${alt}"></div></div><div class="ly pp"></div><div class="ly aim"><div class="ly up"><svg viewBox="0 0 900 1200" aria-hidden="true">${both(k)}</svg></div></div><div class="ly ct"><div class="ly mv"><img decoding="sync" src="/art/cut-${k}.webp" alt=""></div></div><div class="ly dn"><div class="ly up"><img decoding="sync" src="/art/done-${k}.webp" alt=""></div></div><div class="ly ed"><div class="ly mv"><svg viewBox="0 0 900 1200" aria-hidden="true">${both(k, 'sd', ' pathLength="1"')}${both(k, '', ' pathLength="1"')}</svg></div></div></div>`
// t runs 0..1 through the whole cleanup. lean/x/y are how crooked the photo was.
export const setLift = (el, t, { lean = -5, x = 0, y = 0 } = {}) => {
  const s = (k, v) => el.style.setProperty(k, v),
    open = clamp((t - 0.24) / 0.36),
    o = open * open * (3 - 2 * open),
    left = 1 - span(t, 0.62, 0.84)
  s('--tr', span(t, 0, 0.24).toFixed(4))
  s('--eo', t <= 0.001 ? 0 : (1 - span(t, 0.44, 0.58)).toFixed(3))
  s('--co', span(t, 0.16, 0.26).toFixed(3))
  s('--pp', t > 0.24 ? 1 : 0)
  s('--rx', (10 + o * 190).toFixed(1) + '%')
  s('--ry', (44 + o * 150).toFixed(1) + '%')
  s('--po', (0.75 * span(t, 0.54, 0.62) * (1 - span(t, 0.82, 0.9))).toFixed(3))
  s('--ok', span(t, 0.86, 1).toFixed(3))
  s('--ln', (lean * left).toFixed(3) + 'deg')
  s('--dx', (x * left).toFixed(3) + '%')
  s('--dy', (y * left).toFixed(3) + '%')
}
export { EDGE }
