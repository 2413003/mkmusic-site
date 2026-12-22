import {$,$$,ask} from './mk.js';
const form=$('form'),pick=new URLSearchParams(location.search).get('i'),r=pick&&$(`[data-i="${CSS.escape(pick)}"]`,form);if(r)r.checked=true;
const what=get=>{const w=get('what')[0];return w==='other'?get('other')[0]||'music':w},cap=s=>s[0].toUpperCase()+s.slice(1),age=$('[name=age]');
const who=()=>{const w=$('[name=who]:checked')?.value;age.hidden=!w||w==='Me';$('#dbs').hidden=w!=='My child'};form.addEventListener('change',who);who();
ask(form,{done:'We’ll email you with a teacher and a price. Nothing’s booked until you say yes.',skip:['Something else','Instrument'],subject:get=>`${cap(what(get))} lessons, ${get('square')[0]}`,open:get=>{const w=what(get);return `I’d like ${w==='Singing'?'singing':w.toLowerCase()} lessons${get('who')[0]==='Me'?'':get('who')[0]==='My child'?' for my child':' for someone else'}.`}});
