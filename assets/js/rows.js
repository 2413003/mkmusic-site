// One line in a what's-on list
import {VENUES,clock,dayName} from './gigs.js';import {esc} from './mk.js';
const out='target="_blank" rel="noopener"',at=g=>VENUES[g.v].n+', '+VENUES[g.v].a,times=g=>g.time.map(clock).join(' and ');
export const withDay=g=>`<li><a href="${esc(g.u)}" ${out}><span class="day">${dayName(g.d)}${g.time.length?', '+times(g):''}</span><b>${esc(g.t)}</b><span class="at">${esc(at(g))}</span><span class="cost">${esc(g.p)}</span></a></li>`;
export const inDay=g=>`<li><a href="${esc(g.u)}" ${out}><span class="at t">${times(g)||'Check time'}</span><b>${esc(g.t)}</b><span class="at">${esc(at(g))}</span><span class="cost">${esc(g.p)}</span></a></li>`;
export const night=n=>`<li><a href="${esc(n.u)}" ${out}><span class="day">${esc(n.when)}</span><b>${esc(n.t)}</b><span class="at">${esc(n.n+', '+n.a)}. ${esc(n.say)}</span></a></li>`;
