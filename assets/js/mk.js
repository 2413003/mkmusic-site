// Bits every page shares: finding things, the contact address, and forms that open the visitor's own email app.
import {city,PADS,index} from './city.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X='6456505557545457240611070f0d0a030c05094a05074a110f'; // the MK contact address, scrambled to keep it off spam lists
export const address=()=>{const b=X.match(/../g).map(h=>parseInt(h,16));return b.slice(1).map(v=>String.fromCharCode(v^b[0])).join('')};
export const mailto=(subject,body='')=>'mailto:'+address()+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'');
$$('[data-contact]').forEach(a=>a.href='mailto:'+address());

// For anyone whose email app doesn't open
function fallback(el,body){el.hidden=false;el.innerHTML=`Email app not opening? <button type="button" class="link">Copy your message</button> and send it to <a href="mailto:${esc(address())}">${esc(address())}</a>.`;
  $('button',el).onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(body)}catch{const t=document.createElement('textarea');t.value=body;document.body.append(t);t.select();document.execCommand('copy');t.remove()}b.textContent='Copied'}}

// The grid square question: a list and a map that agree with each other
const square=$('[name=square]');
if(square){square.append(...PADS.map(p=>p[0]).sort((a,b)=>a.localeCompare(b)).map(n=>new Option(n)),new Option('Somewhere else'));
  const map=city($('.map'),{single:true,label:'Pick your grid square',tap:i=>{square.value=PADS[i][0];square.dispatchEvent(new Event('change',{bubbles:true}))}});
  square.addEventListener('change',()=>{const i=index(square.value);if(i<0)map.all([]);else if(!map.sel.has(i)){map.all([i]);map.say(i)}})}

/** Checks every question, then opens an email with the answers. subject and open are written from what was picked. */
export function ask(form,{subject,open,skip=[]}){
  const get=n=>$$(`[name=${n}]`,form).filter(e=>!/radio|checkbox/.test(e.type)||e.checked).map(e=>e.value.trim()).filter(Boolean),Q=()=>$$('[data-k]',form).filter(q=>!q.hidden);
  const other=$('[name=other]',form),odd=$$('input[value="other"],input[value="Something else"]',form)[0],answer=q=>$$('input,select',q).filter(e=>!e.hidden&&e!==odd&&(/radio|checkbox/.test(e.type)?e.checked:e.value.trim())).map(e=>e.value.trim());
  const show=()=>{if(other)other.hidden=!odd?.checked};form.addEventListener('change',show);show();odd?.addEventListener('change',()=>odd.checked&&other.focus({preventScroll:true}));
  const wrong=(q,t)=>{const e=$('.err',q);if(e){e.textContent=t||'';e.hidden=!t}};
  form.addEventListener('input',e=>{const q=e.target.closest('[data-k]');if(q)wrong(q);if(e.target.name==='what')$$('[data-k]',form).slice(0,2).forEach(x=>wrong(x))});
  form.addEventListener('submit',e=>{e.preventDefault();let first;
    Q().forEach(q=>{const need=q.dataset.need;if(!need)return;const mine=odd&&(q.contains(odd)||q.dataset.k==='Instrument'),blank=mine&&odd.checked&&!get('other').length,ok=!blank&&(mine&&odd.checked||(q.dataset.k==='Instrument'?get('what'):answer(q)).length);
      const at=blank?odd.closest('[data-k]'):q;wrong(q);wrong(at,ok?'':blank?'Tell us which instrument.':need);if(!ok&&!first)first=at});
    if(first){const t=$('input.text:not([hidden])',first)||$('input:not([hidden]),select',first);first.scrollIntoView({block:'start',behavior:'smooth'});t?.focus({preventScroll:true});return}
    const lines=Q().filter(q=>!skip.includes(q.dataset.k)).map(q=>[q.dataset.k,answer(q)]).filter(([,a])=>a.length).map(([k,a])=>k+': '+a.join(', '));
    const body=['Hello MK Music,','',open(get),'',...lines].join('\n');fallback($('#after',form),body);location.href=mailto(subject(get),body)});
  return get}
