import {$,ask} from './mk.js';
const list=get=>get('plays').filter(v=>v!=='Something else').concat(get('other')).join(', ');
ask($('form'),{subject:get=>`Teaching ${list(get).toLowerCase()}`,open:()=>'I’d like to teach with MK Music.'});
