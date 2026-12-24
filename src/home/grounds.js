// Nine moving backgrounds in wine colors. All of them are drawn by one shared graphics context and copied to plain canvases,
// so a page can use as many as it likes. Off-screen ones stop.
import { calm, onLeave } from './kit.js'
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS = `#extension GL_OES_standard_derivatives : enable
precision highp float;uniform vec2 v;uniform float t,m,sd,px,fd;uniform vec3 g,a,b,c;uniform vec4 k;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,w=.55;for(int i=0;i<4;i++){s+=w*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;w*=.5;}return s;}
float rg(vec2 p){float s=0.,w=.6;for(int i=0;i<4;i++){s+=w*pow(1.-abs(2.*n(p)-1.),5.);p=mat2(1.5,1.1,-1.1,1.5)*p+3.7;w*=.52;}return s;}
vec3 ramp(float x){x=clamp(x,0.,1.);return x<.5?mix(a,b,smoothstep(0.,.5,x)):mix(b,c,smoothstep(.5,1.,x));}
void main(){vec2 u=gl_FragCoord.xy/v;float as=v.x/v.y;vec2 q=vec2((u.x-k.x)*as,u.y-k.y);float an=k.z,wd=k.w,T=t+sd*37.;mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an));vec2 d=R*q;vec3 o=g;
if(m<.5){ // light: the sun through a glass of wine
 vec2 w=vec2(n(d*vec2(1.1,.5)+T*.035),n(d*vec2(.9,.6)-T*.03+9.))-.5;vec2 e=d+w*.42;float bm=smoothstep(wd,0.,abs(e.x)*(1.-.32*e.y))*smoothstep(-1.15,-.1,e.y)*smoothstep(1.25,.1,e.y);
 float r1=rg(vec2(e.x*4.2,e.y*.62)+T*.02),r2=rg(vec2(e.x*9.,e.y*1.1)-T*.03+5.),r3=rg(vec2(e.x*2.1,e.y*.4)+2.);float kk=e.x/wd;vec3 ti=mix(a,b,smoothstep(-.7,.15,kk));ti=mix(ti,c,smoothstep(.05,.8,kk));
 o=mix(g,mix(g,ti,.92),clamp(bm*(.42+.72*r3),0.,1.));o=mix(o,ti*vec3(.80,.60,.66),clamp(bm*r1*.72,0.,.85));float ho=bm*pow(clamp(r1*.62+r2*.62,0.,1.6),3.2);o+=(vec3(1.,.93,.86)-o)*clamp(ho*.95,0.,.97);
}else if(m<1.5){ // silk: a wide ribbon that folds over itself
 for(int i=0;i<3;i++){float I=float(i);float s=d.x*1.15+I*1.7;float cy=.16*sin(s*1.25+T*.11+I)+.10*sin(s*2.3-T*.07+I*2.)+(I-1.)*wd*.42;float hw=wd*(.62-.10*I)*cos(s*.72+T*.06+I*1.3+.25*sin(s*1.1));float r=(d.y-cy)/max(abs(hw),.004);float e=smoothstep(1.,1.-px*7./max(abs(hw),.03),abs(r));float sg=hw>0.?1.:-1.;
  float st=fb(vec2(r*sg*3.2+I*4.,s*.34+T*.02));float x=.5+.42*r*sg+.42*(st-.5);vec3 cc=ramp(x);cc+=pow(max(0.,1.-abs(r*sg-.35)),7.)*.20;cc=mix(cc,cc*.70,smoothstep(.34,.0,abs(hw)/wd)*.85);cc+=(st-.5)*.10;o=mix(o,cc,e*(.90-.10*I));}
}else if(m<2.5){ // fluted glass: soft color seen through ribbed glass
 float N=17.;float xi=floor(q.x*N),uu=fract(q.x*N);float bend=(uu-.5)*(uu-.5)*(uu-.5)*4.4;vec2 e=vec2((xi+.5)/N+bend*.62,q.y);vec2 f=R*e;float F=fb(f*vec2(1.25,.9)+vec2(T*.035,-T*.025));float z=1.-smoothstep(.12,wd*1.5,length(f*vec2(.82,1.05)+vec2(.10*sin(T*.11),.08*cos(T*.09))));
 float x=z*.95+(F-.5)*.75;x-=.30*smoothstep(-.10,-.62,q.x);o=mix(g,ramp(x*.98+.03),smoothstep(.10,.42,x));o*=1.-.13*pow(abs(uu*2.-1.),7.)*smoothstep(.06,.34,x);o+=.075*exp(-pow((uu-.24)/.07,2.))*smoothstep(.08,.4,x);
}else if(m<3.5){ // blinds: slanted bars of light
 float N=8.5/wd*.5;float s=d.x*N,i=floor(s),f=fract(s);float r=h(vec2(i,3.+sd)),r2=h(vec2(i,9.+sd));float mid=.10*sin(T*.16+i*.9)+(r-.5)*.34;float L=.42+.34*r2;float len=smoothstep(L+.46,L-.10,abs(d.y-mid));float sp=smoothstep(wd*1.12,wd*.35,abs(d.x));float x=.5+d.x/wd*.46+.12*sin(T*.1+i);vec3 cc=ramp(x);cc=mix(cc,vec3(1.),.30*pow(f,2.4));cc*=.96+.06*r;float al=len*sp*(.66+.34*r2);al*=smoothstep(0.,.05,f);o=mix(g,cc,clamp(al,0.,1.));o+=(1.-smoothstep(0.,.06,f))*len*sp*.10;
}else if(m<4.5){ // rings: what a glass leaves in the light
 float r0=length(d);vec2 dv=d/max(r0,.001);float r=r0+.030*(n(dv*1.7+T*.06)-.5)+.010*(n(dv*5.-T*.09)-.5);float R1=wd*.86;float x=r/R1;float ins=smoothstep(1.,.985,x),fall=smoothstep(2.05,.95,x);vec3 ti=ramp(.10+.62*x+.28*(dv.x*.5+.5));float body=ins*(.80-.42*pow(1.-clamp(x,0.,1.),.8))+(1.-ins)*fall*.34*(.35+.65*n(dv*2.3+4.));o=mix(g,ti,clamp(body,0.,1.));
 float ca=pow(1.-abs(2.*n(d*4.6/wd*.5+vec2(T*.05,-T*.04))-1.),6.)+.6*pow(1.-abs(2.*n(d*9./wd*.5-vec2(T*.04,T*.05)+7.)-1.),6.);o+=(vec3(1.,.94,.88)-o)*clamp(ca*(ins*.62+(1.-ins)*fall*.5),0.,.9);
 float li=0.;for(int i=0;i<5;i++){float I=float(i);float q1=x-(.46+.135*I+.02*sin(T*.12+I*2.));li+=exp(-pow(q1/(.006+.004*I),2.))*(.30+.70*smoothstep(-.4,1.,dot(dv,vec2(cos(T*.08+I*1.3),sin(T*.08+I*1.3)))));}o+=(vec3(1.,.97,.94)-o)*clamp(li*.72,0.,.95);o=mix(o,ti*.62,exp(-pow((x-1.)/.010,2.))*.55);o+=(vec3(1.)-o)*exp(-pow((x-1.03)/.012,2.))*.8*smoothstep(-.2,1.,dot(dv,vec2(-.6,.8)));
}else if(m<5.5){ // contours: a vineyard drawn as a map
 vec2 e=d*1.05+vec2(T*.010,sd);mat2 M1=mat2(.8,.6,-.6,.8),M2=mat2(.28,.96,-.96,.28);float H=n(M1*e*1.5)*.56+n(M2*e*.95+4.)*.7+n(M1*M2*e*2.6+8.)*.20+.03*sin(T*.12);float N=30.,F=H*N;float w=max(fwidth(F),.0001);float l=1.-smoothstep(.18*w,1.05*w,abs(fract(F-.5)-.5));float big=1.-smoothstep(.4*w,1.35*w,abs(fract(F/5.-.5)-.5)*5.);float z=smoothstep(wd*1.9,wd*.25,length(q*vec2(.72,1.)));vec3 ti=ramp((H-.45)*1.7);o=mix(g,ti,z*.12*smoothstep(.5,.95,H));o=mix(o,ti,clamp(max(l*.62,big*.95),0.,1.)*z*z);
}else if(m<6.5){ // dots: a printed halftone
 float S=px*10.;vec2 ce=(floor(gl_FragCoord.xy/v.y/S)+.5)*S;vec2 e=vec2(ce.x-k.x*as,ce.y-k.y);vec2 f=R*e;float F=fb(f*1.7+vec2(T*.05,-T*.03));float z=1.-smoothstep(.0,wd*1.42,length(f*vec2(.80,1.15)));float x=clamp(z*1.35-.30+(F-.5)*1.05,0.,1.);float rd=S*.46*sqrt(x);float dd=length(gl_FragCoord.xy/v.y-ce);float cv=smoothstep(rd+px*.7,rd-px*.7,dd);o=mix(g,ramp(x*1.02),cv);
}else if(m<7.5){ // layers: earth under a vineyard
 float s=q.x;for(int i=0;i<7;i++){float I=float(i);float e=wd*.62-I*wd*.255+.085*sin(s*(1.5+.22*I)+T*(.07+.012*I)+I*1.3+sd)+.040*sin(s*(3.4+.3*I)-T*.06+I*2.1)+an*s*.35;float D=e-q.y;float on=smoothstep(-px*.8,px*.8,D);float x=I/6.;vec3 cc=ramp(1.-x);cc=mix(cc,cc*1.07+.018,smoothstep(.16,0.,D));cc+=(fb(vec2(s*2.+I,q.y*7.))-.5)*.030;float sh=exp(-max(-D,0.)*17.)*.20*(1.-on);o*=1.-sh;o=mix(o,cc,on);}
}else{ // glow: first light over a dark cellar
 float r=length(vec2(q.x*.80,q.y+1.30));float ar=r-1.32;float base=exp(-pow(max(ar,0.)*2.6/wd,1.15));float ed=exp(-abs(ar)*46.);float ins=smoothstep(.0,-.55,ar);float ry=rg(vec2(atan(q.x*.8,q.y+1.3)*7.,r*.9-T*.02));o=mix(g,ramp(.06+.78*base),base*.92*(1.-ins*.94)*step(-.0,ar)+0.);o=mix(o,mix(g*.55,a,.40*exp(ar*7.)),step(ar,0.));o+=mix(b,vec3(1.,.92,.84),.70)*ed*.85*smoothstep(1.05,.05,abs(q.x));o+=c*pow(ry,2.)*base*.34*step(0.,ar);
}
if(m<7.5&&fd>.5&&as<.8)o=mix(o,g,.90*smoothstep(.40,.60,u.y));o+=(h(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(clamp(o,0.,1.),1.);}`
export const KINDS = {
  light: 0,
  silk: 1,
  fluted: 2,
  blinds: 3,
  rings: 4,
  contours: 5,
  dots: 6,
  layers: 7,
  glow: 8,
}
export const KIND_NAMES = {
  light: 'Light through a glass',
  silk: 'Silk',
  fluted: 'Fluted glass',
  blinds: 'Blinds',
  rings: 'Glass rings',
  contours: 'Vineyard map',
  dots: 'Halftone',
  layers: 'Soil layers',
  glow: 'First light',
}
// ground, deep, middle, bright
export const PAL = {
  ruby: ['#f6f3f4', '#6d0a2c', '#d32450', '#ff9a5c'],
  rose: ['#fdf6f3', '#e0506a', '#ff9c8c', '#ffd9b0'],
  gold: ['#fbf8f0', '#c2701a', '#f2b63c', '#fff0b8'],
  plum: ['#f5f3f7', '#33104a', '#9a2a6b', '#ff8f7a'],
  dusk: ['#1a0a12', '#7a0f33', '#e0385a', '#ffb072'],
  white: ['#ffffff', '#8b1238', '#e4486a', '#ffc08c'],
  orange: ['#fcf5ee', '#b23a12', '#f5813a', '#ffd38c'],
  sage: ['#f3f6f1', '#2c6b52', '#7fbf9a', '#f0e6a8'],
}
const rgb = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255)
let G = null
const live = new Set()
function boot() {
  const cv = document.createElement('canvas'),
    gl = cv.getContext('webgl', {
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    })
  if (!gl) return null
  gl.getExtension('OES_standard_derivatives')
  const pr = gl.createProgram()
  for (const [ty, s] of [
    [gl.VERTEX_SHADER, VS],
    [gl.FRAGMENT_SHADER, FS],
  ]) {
    const x = gl.createShader(ty)
    gl.shaderSource(x, s)
    gl.compileShader(x)
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x))
    gl.attachShader(pr, x)
  }
  gl.bindAttribLocation(pr, 0, 'p')
  gl.linkProgram(pr)
  gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(
    ['v', 't', 'm', 'sd', 'px', 'fd', 'g', 'a', 'b', 'c', 'k'].map((n) => [n, gl.getUniformLocation(pr, n)]),
  )
  let turn = 0,
    last = 0
  const draw = (s, t) => {
    const w = s.w,
      hh = s.h
    if (cv.width < w || cv.height < hh) {
      cv.width = Math.max(cv.width, w)
      cv.height = Math.max(cv.height, hh)
    }
    gl.viewport(0, 0, w, hh)
    gl.uniform2f(u.v, w, hh)
    gl.uniform1f(u.t, t)
    gl.uniform1f(u.m, KINDS[s.kind])
    gl.uniform1f(u.sd, s.seed)
    gl.uniform1f(u.px, 1 / s.ch)
    gl.uniform1f(u.fd, s.fade ? 1 : 0)
    ;['g', 'a', 'b', 'c'].forEach((n, i) => gl.uniform3fv(u[n], s.now[i]))
    gl.uniform4f(u.k, ...s.at, s.angle, s.width)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    s.x.drawImage(cv, 0, cv.height - hh, w, hh, 0, 0, w, hh)
  }
  const tick = (ms) => {
    requestAnimationFrame(tick)
    if (!live.size || ms - last < 30) return
    last = ms
    turn++
    let n = 0
    for (const s of live) {
      if (!s.on || s.hid) continue
      n++
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s.now[i][j] += (s.aim[i][j] - s.now[i][j]) * 0.1
      if (n > 3 && (turn + n) % 2) continue
      draw(s, ms / 1000)
    }
  }
  if (!calm) requestAnimationFrame(tick)
  return { draw }
}
export function ground(
  canvas,
  { kind = 'light', pal = 'ruby', at, angle, width, seed = 0, scale, fade = true } = {},
) {
  G = G || boot()
  if (!G) return { set() {} }
  const D = {
    light: [[0.74, 0.5], 0.5, 0.55],
    silk: [[0.76, 0.5], 0.62, 0.42],
    fluted: [[0.8, 0.52], 0.4, 0.54],
    blinds: [[0.74, 0.5], -0.36, 0.46],
    rings: [[0.77, 0.48], 0, 0.52],
    contours: [[0.72, 0.5], 0.3, 0.62],
    dots: [[0.8, 0.5], 0.5, 0.6],
    layers: [[0.5, 0.36], 0.12, 0.62],
    glow: [[0.64, 0.29], 0, 1],
  }
  const s = {
      kind,
      seed,
      fade,
      x: canvas.getContext('2d', { alpha: false }),
      on: true,
      w: 1,
      h: 1,
      ch: 1,
      now: PAL[pal].map(rgb),
      aim: PAL[pal].map(rgb),
      at: at || D[kind][0],
      angle: angle ?? D[kind][1],
      width: width ?? D[kind][2],
    },
    auto = !at,
    autoA = angle === undefined,
    autoW = width === undefined
  const crisp = () =>
    ['contours', 'dots', 'layers', 'blinds', 'silk', 'fluted', 'glow'].includes(s.kind)
      ? Math.min(devicePixelRatio || 1, 1.6)
      : 0.62
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    const k = scale || crisp()
    s.ch = h
    s.w = Math.max(2, Math.round(w * k))
    s.h = Math.max(2, Math.round(h * k))
    canvas.width = s.w
    canvas.height = s.h
    G.draw(s, performance.now() / 1000)
  }
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  const io = new IntersectionObserver((e) => (s.on = e[e.length - 1].isIntersecting), { rootMargin: '80px' })
  io.observe(canvas)
  live.add(s)
  onLeave(() => {
    ro.disconnect()
    io.disconnect()
    live.delete(s)
  })
  size()
  return {
    s,
    set: ({ kind: k2, pal: p2 } = {}) => {
      if (k2) {
        s.kind = k2
        if (auto) s.at = D[k2][0]
        if (autoA) s.angle = D[k2][1]
        if (autoW) s.width = D[k2][2]
      }
      if (p2) s.aim = PAL[p2].map(rgb)
      if (calm) s.now = s.aim.map((c) => [...c])
      size()
    },
  }
}
