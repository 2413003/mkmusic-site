import {$,ask} from './mk.js';import {upcoming,REGULAR,ALSO,VENUES} from './gigs.js';import {withDay,night} from './rows.js';
ask($('form'),{subject:()=>'Join the first jam',done:'We’ll email you when the first jam has a date.',open:()=>'I’d like to join the first jam. Please email me when there’s a date.'});
$('#regular').innerHTML=[...REGULAR.map(r=>({...r,n:VENUES[r.v].n,a:VENUES[r.v].a})),...ALSO].map(night).join('');
$('#joinin').innerHTML=upcoming().filter(g=>g.join&&!REGULAR.some(r=>r.t===g.t)).slice(0,6).map(withDay).join('');
