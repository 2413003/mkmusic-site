import {city,PADS,index} from './city.js';import {player,play,stop,tapNote,warm} from './sound.js';import {$,$$} from './mk.js';import {upcoming} from './gigs.js';import {withDay} from './rows.js';
// The tune the page opens with. Any grid square names will do.
const TUNE=['Stony Stratford','Kiln Farm','Two Mile Ash','Shenley Church End','Westcroft','Bradwell Common','Linford Wood','Campbell Park','Coffee Hall','Old Bletchley','Willen','Pineham','Caldecotte','Broughton','Kents Hill','Kingston','Woburn Sands'];
const pack=s=>{let o='';for(let i=0;i<PADS.length;i+=4){let v=0;for(let k=0;k<4;k++)if(s.has(i+k))v|=1<<k;o+=v.toString(16)}return o},unpack=t=>[...t].flatMap((c,i)=>[0,1,2,3].filter(k=>parseInt(c,16)>>k&1).map(k=>i*4+k)).filter(i=>i<PADS.length);
const sent=(location.hash.match(/^#t=([0-9a-f]{32})$/)||[])[1];
const c=city($('#city'),{on:sent?[]:TUNE,label:'Milton Keynes as a keyboard. Black squares play.',tap:i=>{$('#more').hidden=false;tapNote(PADS[i][4])}});
if(sent){c.all(unpack(sent));$('#more').hidden=false}

const go=$('#go'),tiles=$$('.tile'),hint=$('#hint'),face=(svg,on)=>{$('.x',svg).toggleAttribute('hidden',!on);$('.p',svg).setAttribute('transform',on?'':'rotate(-90 32 32)')};
player.cols=n=>[...new Set([...c.sel].filter(i=>PADS[i][3]===n).map(i=>PADS[i][4]))].sort((a,b)=>b-a);
player.show=n=>{c.dip(n);const t=tiles.find(t=>t.dataset.play===player.inst);if(t&&n>=0&&n%4===0){t.classList.add('beat');setTimeout(()=>t.classList.remove('beat'),90)}};
player.change=()=>{const now=player.next||(player.on?player.inst:null);face(go,!!now);$('span',go).textContent=now?'Stop':'Play Milton Keynes';tiles.forEach(t=>{const b=$('.hear',t),on=t.dataset.play===now;face(b,on);b.dataset.say||=b.getAttribute('aria-label');b.setAttribute('aria-label',on?'Stop':b.dataset.say)})};
const start=async n=>{if(await play(n)===false)hint.textContent='The sound didn’t load. Check your connection and try again.'};
go.onclick=()=>player.on||player.next?stop():start(player.inst);
tiles.forEach(t=>$('.hear',t).onclick=()=>(player.on||player.next)&&(player.next||player.inst)===t.dataset.play?stop():start(t.dataset.play));
$('#clear').onclick=()=>{c.all([]);history.replaceState(null,'',location.pathname)};
$('#share').onclick=async e=>{const b=e.currentTarget,url=location.origin+location.pathname+'#t='+pack(c.sel);history.replaceState(null,'',url);try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)return await navigator.share({title:'My Milton Keynes tune',url});await navigator.clipboard.writeText(url);b.textContent='Link copied';setTimeout(()=>b.textContent='Share your tune',1800)}catch{}};

$('#soon').innerHTML=upcoming().slice(0,6).map(withDay).join('');
// One quiet wave across the city, so it's clear the keys move. Then fetch the piano while nothing else is happening.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let n=0;setTimeout(function step(){if(player.on)return;c.dip(n<16?n:-1);if(n++<16)setTimeout(step,62)},700)}
(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>navigator.connection?.saveData||warm('piano'));
