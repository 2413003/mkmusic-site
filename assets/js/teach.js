import {$,ask} from './mk.js';
const list=get=>get('plays').filter(v=>v!=='Something else').concat(get('other')).join(', ');
ask($('form'),{done:'We’ll email you when someone near you wants lessons.',subject:get=>`Teaching ${list(get).toLowerCase()}`,open:()=>'I’d like to teach with MK Music.'});
