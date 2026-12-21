// Plays the city. Real recordings, a few notes per instrument, stretched to the ones in between.
// Each file holds its notes one after another, d seconds apart. n: the notes, as MIDI numbers. up: where the tune sits. hold: how long a held note lasts.
const SET={
  piano:{d:2.4,n:[36,43,48,55,60,67,72,79,84],up:0},guitar:{d:1.9,n:[48,52,55,60,64,69,74],up:-12},ukulele:{d:1.4,n:[60,64,69,74,79,84],up:0},bass:{d:1.6,n:[36,41,45,50,55,60],up:-24},
  violin:{d:1.35,n:[60,64,67,72,76,79,84],up:0,hold:.5},sax:{d:1.25,n:[48,53,57,62,67,72],up:-12,hold:.44},voice:{d:1.35,n:[55,60,64,69,74,79],up:-12,hold:.52},
  drums:{d:1.5,n:['kick','snare','hat','open','htom','ltom','crash','cowbell'],up:0}};
const SCALE=[60,62,64,67,69,72,74,76,79,81,84,86];                       // the city's twelve notes, south to north
const CHORDS=[[36,43,[55,60,64]],[45,52,[57,60,64]],[41,48,[57,60,65]],[43,50,[55,59,62]]]; // C, Am, F, G: root, fifth, chord
const STEP=60/104/2,GAIN={piano:1.1,guitar:1.2,ukulele:1.15,bass:1.2,violin:1.3,sax:1.4,voice:1.35,drums:.85};
let ctx,out,verb,rest;const files={},ready={},sounding=new Set();
const file=n=>files[n]||=fetch(new URL(`../audio/${n}.mp3`,import.meta.url)).then(r=>{if(!r.ok)throw new Error(n);return r.arrayBuffer()}).catch(e=>{delete files[n];throw e});
export const warm=n=>file(n).catch(()=>{});
function wake(){
  if(!ctx){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // so it can be heard with an iPhone on silent
    ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=.9;const c=ctx.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=3;out.connect(c);c.connect(ctx.destination);
    // a small room
    const L=ctx.sampleRate*1.5|0,b=ctx.createBuffer(2,L,ctx.sampleRate);for(let k=0;k<2;k++){const x=b.getChannelData(k);let y=0;for(let i=0;i<L;i++){y+=((Math.random()*2-1)-y)*.35;x[i]=y*(1-i/L)**3.2}}
    verb=ctx.createConvolver();verb.buffer=b;const w=ctx.createGain();w.gain.value=.22;verb.connect(w);w.connect(out)}
  clearTimeout(rest);if(ctx.state!=='running')ctx.resume();out.gain.cancelScheduledValues(0);out.gain.value=.9;return ctx}
async function load(n){if(ready[n])return ready[n];const a=await file(n),b=await new Promise((ok,no)=>ctx.decodeAudioData(a.slice(0),ok,no)),x=b.getChannelData(0),r=b.sampleRate,s=SET[n];
  // the exact start of each note, whatever the decoder adds in front
  const at=s.n.map((_,i)=>{const f=Math.max(0,(i*s.d-.01)*r|0),t=Math.min(x.length,f+.3*r|0);let p=0;for(let k=f;k<Math.min(x.length,f+.5*r);k++)p=Math.max(p,Math.abs(x[k]));for(let k=f;k<t;k++)if(Math.abs(x[k])>p*.05)return Math.max(0,k/r-.004);return i*s.d+.08});
  return ready[n]={b,at}}
function note(n,m,when,vel,len){const s=SET[n],B=ready[n];if(!B)return;let k=0;if(typeof m==='string')k=s.n.indexOf(m);else s.n.forEach((v,i)=>{if(Math.abs(v-m)<Math.abs(s.n[k]-m))k=i});
  const q=ctx.createBufferSource(),g=ctx.createGain(),rate=typeof m==='string'?1:2**((m-s.n[k])/12),max=(s.d-.12)/rate,t=Math.min(len||s.hold||max,max);
  q.buffer=B.b;q.playbackRate.value=rate;g.gain.setValueAtTime(vel*(GAIN[n]||1),when);g.gain.setValueAtTime(vel*(GAIN[n]||1),when+Math.max(.01,t-.14));g.gain.linearRampToValueAtTime(0,when+t);q.connect(g);g.connect(out);if(n!=='drums')g.connect(verb);q.start(when,B.at[k],s.d-.1);q.stop(when+t+.02);sounding.add(q);q.onended=()=>sounding.delete(q)}

export const player={inst:'piano',next:null,on:false,step:0,cols:()=>[],show:()=>{},change:()=>{}};
let next=0,timer,queue=[],raf;
function tick(){while(next<ctx.currentTime+.13){beat(player.step,next);queue.push([player.step%16,next]);next+=STEP;player.step=(player.step+1)%32}}
function beat(s,t){const n=player.inst,c=s%16,q=s%8,[root,fifth,tri]=CHORDS[s/8|0],hits=player.cols(c),lift=q%4?0:.05;
  if(n==='drums'){note(n,q%2?'hat':'hat',t,q%2?.34:.6);if(q===0||q===5&&s%16>7||q===3&&s%16<8)note(n,'kick',t,.95);if(q===4)note(n,'snare',t,.85);if(s===0)note(n,'crash',t,.5);if(q!==4)hits.slice(0,1).forEach(r=>note(n,r>6?'htom':'ltom',t,.55));return}
  hits.forEach((r,i)=>note(n,SCALE[r]+SET[n].up,t,(.62+lift)*(i?.7:1)/Math.sqrt(Math.max(1,hits.length/3))));
  if(q===0){if(n!=='bass')note('piano',root,t,.42);tri.forEach(m=>note('piano',m,t,.15))}if(q===4&&n!=='bass')note('piano',fifth,t,.24);if(q===6)tri.slice(1).forEach(m=>note('piano',m,t,.1))}
function look(){const now=ctx.currentTime-(ctx.outputLatency||0);while(queue.length&&queue[0][1]<=now)player.show(queue.shift()[0]);raf=requestAnimationFrame(look)}
/** Starts the city on an instrument, or swaps to it mid-tune. Call from a tap. */
export async function play(inst=player.inst){wake();player.next=inst;player.change();try{await Promise.all([load('piano'),load(inst)])}catch(e){player.next=null;player.change();return false}if(player.next!==inst)return;
  player.next=null;player.inst=inst;if(player.on)return player.change();player.on=true;player.step=0;next=ctx.currentTime+.08;queue=[];tick();timer=setInterval(tick,25);look();player.change()}
export function stop(){clearInterval(timer);cancelAnimationFrame(raf);queue=[];if(player.on&&out){const t=ctx.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(0,t+.18);sounding.forEach(q=>q.stop(t+.2));rest=setTimeout(()=>ctx.suspend(),260)}player.on=false;player.next=null;player.show(-1);player.change()}
/** One key on its own, straight away. */
export async function tapNote(row){wake();await Promise.all([load('piano'),load(player.inst)]);const n=player.inst;note(n,n==='drums'?(row>6?'htom':'ltom'):SCALE[row]+SET[n].up,ctx.currentTime,.7)}
/** The logo's cowbell. */
export async function bell(){wake();const b=ready.bell||=await new Promise(async(ok,no)=>ctx.decodeAudioData((await file('cowbell')).slice(0),ok,no)),q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=b;g.gain.value=.7;q.connect(g);g.connect(out);q.start()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&player.on)stop()});
