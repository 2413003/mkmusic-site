// Milton Keynes as keys you can press. White keys are quiet, black keys are on.
import {W,H,PADS} from './pads.js';
export {PADS};
export const index=n=>PADS.findIndex(p=>p[0]===n);
// corners -> a path with small round corners
const path=v=>{const n=v.length/2,P=i=>[v[((i+n)%n)*2],v[((i+n)%n)*2+1]],f=x=>+x.toFixed(1),to=(b,a,r)=>{const l=Math.hypot(a[0]-b[0],a[1]-b[1])||1,t=Math.min(.5,r/l);return f(b[0]+(a[0]-b[0])*t)+' '+f(b[1]+(a[1]-b[1])*t)};let d='';
  for(let i=0;i<n;i++){const b=P(i);d+=(i?'L':'M')+to(b,P(i-1),7)+'Q'+b.join(' ')+' '+to(b,P(i+1),7)}return d+'Z'};
let SHAPES;const shapes=()=>SHAPES||=PADS.map(p=>path(p[5]));

/** Draws the city in `el`. on: names that start black · single: one square at a time · lock: presses don't change the colours · name(i): what a square is called · tap(i,on): after a press. */
export function city(el,{on=[],single=false,label='The grid squares of Milton Keynes',tap,name=i=>PADS[i][0],lock=false}={}){
  const D=shapes(),sel=new Set(on.map(index).filter(i=>i>=0)),first=sel.size?[...sel][0]:index('Central Milton Keynes');
  el.classList.add('city');
  el.innerHTML=`<svg viewBox="-4 -14 1008 ${H+30}" role="group" aria-label="${label}"><path class="sh" d="${D.join('')}"/>${PADS.map((p,i)=>`<g class="pad" data-i="${i}" role="button" tabindex="${i===first?0:-1}" aria-label="${name(i)}" aria-pressed="false"><path class="s" d="${D[i]}"/><path class="t" d="${D[i]}"/></g>`).join('')}</svg><b class="tag" hidden></b>`;
  const svg=el.firstElementChild,G=[...svg.querySelectorAll('.pad')],tag=el.lastElementChild;let hide,last=[];
  const paint=i=>{const o=sel.has(i);G[i].classList.toggle('on',o);G[i].setAttribute('aria-pressed',o)};sel.forEach(paint);
  const say=i=>{const p=PADS[i];tag.textContent=name(i);tag.hidden=false;const W=el.clientWidth,w=tag.offsetWidth/2;tag.style.left=Math.min(W-w,Math.max(w,(p[1]+4)/1008*W))+'px';tag.style.top=(p[2]-4)/(H+30)*100+'%';clearTimeout(hide);hide=setTimeout(()=>tag.hidden=true,1700)};
  const api={sel,G,
    set(i,o){if(single)[...sel].forEach(k=>{sel.delete(k);paint(k)});o?sel.add(i):sel.delete(i);paint(i)},
    all(names){[...sel].forEach(k=>{sel.delete(k);paint(k)});names.forEach(n=>{const i=typeof n==='number'?n:index(n);if(i>=0){sel.add(i);paint(i)}})},
    names:()=>[...sel].map(i=>PADS[i][0]),say,
    hit(i,ms=130){const g=G[i];g.classList.add('hit');setTimeout(()=>g.classList.remove('hit'),ms)},
    // the wave: every key on this beat dips as it passes
    dip(c){last.forEach(g=>g.classList.remove('dip'));last=c<0?[]:G.filter((g,i)=>PADS[i][3]===c);last.forEach(g=>g.classList.add('dip'))}};
  const press=i=>{const o=single?true:!sel.has(i);if(!lock)api.set(i,o);api.hit(i);say(i);tap?.(i,o)};
  svg.addEventListener('click',e=>{const g=e.target.closest('.pad');if(g)return press(+g.dataset.i);
    // small squares are easy to miss, so a near miss counts
    const m=svg.getScreenCTM().inverse(),x=e.clientX*m.a+m.e,y=e.clientY*m.d+m.f;let b=1e9,k=-1;PADS.forEach((p,i)=>{const d=Math.hypot(p[1]-x,p[2]-4-y);if(d<b){b=d;k=i}});if(b<34)press(k)});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.pad');if(!g)return;const i=+g.dataset.i,v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(e.key==='Enter'||e.key===' '){e.preventDefault();return press(i)}if(!v)return;e.preventDefault();
    let b=1e9,k=-1;PADS.forEach((p,j)=>{const dx=p[1]-PADS[i][1],dy=p[2]-PADS[i][2],a=dx*v[0]+dy*v[1],o=Math.abs(dx*v[1]+dy*v[0]);if(j!==i&&a>2&&o<a*1.3){const d=a+o*2;if(d<b){b=d;k=j}}});
    if(k>=0){G[i].tabIndex=-1;G[k].tabIndex=0;G[k].focus();say(k)}});
  return api}
