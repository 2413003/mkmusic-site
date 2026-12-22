// Bits every page shares: finding things, the contact address, and forms that send themselves.
import {city,PADS,index} from './city.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X='6456505557545457240611070f0d0a030c05094a05074a110f'; // the MK contact address, scrambled to keep it off spam lists
export const address=()=>{const b=X.match(/../g).map(h=>parseInt(h,16));return b.slice(1).map(v=>String.fromCharCode(v^b[0])).join('')};
export const mailto=(subject,body='')=>'mailto:'+address()+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'');
$$('[data-contact]').forEach(a=>a.href='mailto:'+address());

// Requests go straight from the page to the MK contact address through FormSubmit (formsubmit.co), which emails each one on. It is free and has no
// account. The first one from this address makes FormSubmit send an "Activate Form" link, and it holds requests until that is clicked.
export async function deliver(subject,message,email){
  const r=await fetch('https://formsubmit.co/ajax/'+address(),{method:'POST',referrerPolicy:'origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email,message,_subject:subject,_template:'box',_captcha:'false'}),signal:AbortSignal.timeout(30000)});
  if(!r.ok)throw Error(r.status);const j=await r.json();if(String(j.success)!=='true'&&!/activation/i.test(j.message||''))throw Error(j.message)}
export const isEmail=v=>/^\S+@\S+\.\S+$/.test(v);

// If a form can't be sent
function fallback(el,body){el.hidden=false;el.innerHTML=`That didn’t send. Try again, or <button type="button" class="link">copy your message</button> and email it to <a href="mailto:${esc(address())}">${esc(address())}</a>.`;
  $('button',el).onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(body)}catch{const t=document.createElement('textarea');t.value=body;document.body.append(t);t.select();document.execCommand('copy');t.remove()}b.textContent='Copied'}}

// The grid square question: a list and a map that agree with each other
const square=$('[name=square]');
if(square){square.append(...PADS.map(p=>p[0]).sort((a,b)=>a.localeCompare(b)).map(n=>new Option(n)),new Option('Somewhere else'));
  const map=city($('.map'),{single:true,label:'Pick your grid square',tap:i=>{square.value=PADS[i][0];square.dispatchEvent(new Event('change',{bubbles:true}))}});
  square.addEventListener('change',()=>{const i=index(square.value);if(i<0)map.all([]);else if(!map.sel.has(i)){map.all([i]);map.say(i)}})}

/** Checks every question, then sends the answers. subject and open are written from what was picked; done is what the person is told next. */
export function ask(form,{subject,open,done,skip=[]}){
  const get=n=>$$(`[name=${n}]`,form).filter(e=>!/radio|checkbox/.test(e.type)||e.checked).map(e=>e.value.trim()).filter(Boolean),Q=()=>$$('[data-k]',form).filter(q=>!q.hidden);
  const other=$('[name=other]',form),odd=$$('input[value="other"],input[value="Something else"]',form)[0],answer=q=>$$('input,select',q).filter(e=>!e.hidden&&e!==odd&&(/radio|checkbox/.test(e.type)?e.checked:e.value.trim())).map(e=>e.value.trim());
  const show=()=>{if(other)other.hidden=!odd?.checked};form.addEventListener('change',show);show();odd?.addEventListener('change',()=>odd.checked&&other.focus({preventScroll:true}));
  const wrong=(q,t)=>{const e=$('.err',q);if(e){e.textContent=t||'';e.hidden=!t}};
  form.addEventListener('input',e=>{const q=e.target.closest('[data-k]');if(q)wrong(q);if(e.target.name==='what')$$('[data-k]',form).slice(0,2).forEach(x=>wrong(x))});
  const box=document.createElement('div');box.className='f';box.dataset.k='Email';box.innerHTML='<label class="q" for="email">Email address</label><input class="text" id="email" name="email" type="email" autocomplete="email"><p class="err" role="alert" hidden></p>';$('[data-k=Name]',form).after(box);
  form.addEventListener('submit',e=>{e.preventDefault();let first;
    Q().forEach(q=>{const need=q.dataset.need;if(!need)return;const mine=odd&&(q.contains(odd)||q.dataset.k==='Instrument'),blank=mine&&odd.checked&&!get('other').length,ok=!blank&&(mine&&odd.checked||(q.dataset.k==='Instrument'?get('what'):answer(q)).length);
      const at=blank?odd.closest('[data-k]'):q;wrong(q);wrong(at,ok?'':blank?'Tell us which instrument.':need);if(!ok&&!first)first=at});
    if(!isEmail($('#email').value.trim())){wrong(box,'Add your email address, so we can reply.');first=first||box}
    if(first){const t=$('input.text:not([hidden])',first)||$('input:not([hidden]),select',first);first.scrollIntoView({block:'start',behavior:'smooth'});t?.focus({preventScroll:true});return}
    const lines=Q().filter(q=>!skip.includes(q.dataset.k)).map(q=>[q.dataset.k,answer(q)]).filter(([,a])=>a.length).map(([k,a])=>k+': '+a.join(', '));
    const body=['Hello MK Music,','',open(get),'',...lines].join('\n');const b=$('button[type=submit]',form),was=b.textContent;b.disabled=true;b.textContent='Sending';$('#after',form).hidden=true;
    deliver(subject(get),body,get('email')[0]).then(()=>{const p=document.createElement('div');p.setAttribute('role','status');p.innerHTML='<h2 tabindex="-1">Sent.</h2><p class="lead" style="margin-top:12px"></p>';$('p',p).textContent=done;(form.closest('section')||form).scrollIntoView({block:'start'});form.replaceWith(p);$('h2',p).focus({preventScroll:true})},()=>{b.disabled=false;b.textContent=was;fallback($('#after',form),body)})});
  return get}
