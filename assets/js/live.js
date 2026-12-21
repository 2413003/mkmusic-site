import {city,PADS,index} from './city.js';import {$,$$,mailto} from './mk.js';import {upcoming,VENUES,CHECKED} from './gigs.js';import {inDay} from './rows.js';
const all=upcoming(),q=new URLSearchParams(location.search),SQ=Object.fromEntries(Object.entries(VENUES).map(([k,v])=>[v.sq,k]));let show=['play','free'].includes(q.get('show'))?q.get('show'):'all',venue=VENUES[q.get('at')]?q.get('at'):null;
const day=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).replace(',','');
const c=city($('#city'),{on:Object.keys(SQ),lock:true,label:'Venues on the map',name:i=>{const v=SQ[PADS[i][0]];return v?VENUES[v].n+', '+PADS[i][0]:PADS[i][0]},tap:i=>{const v=SQ[PADS[i][0]];if(v){venue=venue===v?null:v;draw()}}});
let max=40;
function draw(more){if(!more)max=40;const F=all.filter(g=>(show==='all'||(show==='play'?g.join:g.p==='Free'))&&(!venue||g.v===venue)),L=F.filter((g,i)=>i<max||g.d===F[max-1].d),by=new Map();L.forEach(g=>by.has(g.d)?by.get(g.d).push(g):by.set(g.d,[g]));
  $('#list').innerHTML=[...by].map(([d,G])=>`<h2 class="date">${day(d)}</h2><ul class="on">${G.map(inDay).join('')}</ul>`).join('')||'<p class="lead" style="padding-top:30px">Nothing listed like that yet.</p>';
  $('#morerow').hidden=L.length>=F.length;
  const at=$('#venue');at.hidden=!venue;if(venue)at.innerHTML=`Showing ${VENUES[venue].n}. <button class="link" type="button">Show every venue</button>`;const b=$('button',at);if(b)b.onclick=()=>{venue=null;draw()};
  c.all(venue?[VENUES[venue].sq]:Object.keys(SQ));const u=new URLSearchParams();if(show!=='all')u.set('show',show);if(venue)u.set('at',venue);history.replaceState(null,'',location.pathname+(u+''?'?'+u:''))}
$$('[name=show]').forEach(r=>{r.checked=r.value===show;r.onchange=()=>{show=r.value;draw()}});draw();$('#moredates').onclick=()=>{max+=40;draw(true)};
$('#checked').textContent=`Checked ${new Date(CHECKED+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}. Check with the venue before you set off.`;
$('#add').href=mailto('Add a gig','What’s on:\nWhere:\nDate and time:\nPrice:\nLink:');
