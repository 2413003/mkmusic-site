// Live music in Milton Keynes. This is the only file to edit to change what's on.
// Dates that have passed hide themselves. Every line comes from the venue's own listing or its ticket page.
export const CHECKED='2026-12-21';

// n: name · a: area · sq: grid square on the map · u: its own what's-on page
export const VENUES={
  crauf:{n:'The Craufurd Arms',a:'Wolverton',sq:'Wolverton',u:'https://www.thecraufurdarms.com/gigs'},
  mk11:{n:'MK11',a:'Kiln Farm',sq:'Kiln Farm',u:'https://www.mk11kilnfarm.com/events'},
  stables:{n:'The Stables',a:'Wavendon',sq:'Wavendon',u:'https://stables.org/whats-on/'},
  nine:{n:'Unit Nine',a:'Old Wolverton',sq:'Old Wolverton',u:'https://www.skiddle.com/whats-on/Milton-Keynes/Unit-Nine/'},
  york:{n:'York House',a:'Stony Stratford',sq:'Stony Stratford',u:'https://www.ents24.com/stony-stratford-events/york-house'}
};
// where each venue's links start
const AT={crauf:'https://www.thecraufurdarms.com/events/',mk11:'https://fixr.co/event/',stables:'https://stables.org/',nine:'https://www.skiddle.com/whats-on/Milton-Keynes/Unit-Nine/',york:'https://www.ents24.com/stony-stratford-events/york-house/'};

// Nights that repeat. day: 0 Sunday to 6 Saturday · nth: only that one of the month · weeks: how far ahead to show
export const REGULAR=[
  {v:'crauf',t:'Open mic',time:'20:00',p:'Free',day:3,weeks:6,u:'https://www.thecraufurdarms.com/gigs',when:'Wednesdays, 8pm',say:'Free. Sign up on the night.'},
  {v:'mk11',t:'Band-e-oke: sing with a live band',time:'20:00',p:'Free',day:5,nth:1,weeks:14,u:'https://fixr.co/event/band-e-oke-get-up-sing-with-a-live-band-free-entry-tickets-837053126',when:'First Friday of the month, 8pm',say:'Free. Over-18s.'}
];
// Regular nights to list without dates, because the time isn't published
export const ALSO=[
  {t:'Open mic',n:'The Old George',a:'Stony Stratford',when:'Sundays',say:'Ring the pub for times.',u:'https://camra.org.uk/pubs/old-george-milton-keynes-130715'},
  {t:'MK Chorale',n:'Cornerstone',a:'Central Milton Keynes',when:'Tuesdays in term time, 7:30pm',say:'Auditioned choir.',u:'https://mkchorale.org.uk/'}
];

// date · time (or two, or none) · what · venue · price · 1 if you can join in · link
const G=`
2026-12-22|19:00|The Jam Before Christmas: open jam night|mk11|Free|1|the-jam-before-christmas-tickets-650011440
2026-12-22||Simply Floyd (Pink Floyd tribute)|mk11|||simply-floyd-pink-floyd-tribute-tickets-609706005
2026-12-23||Freddie & Queen Experience|mk11|||freddie-queen-experience-tickets-56109491
2026-12-26|17:00|Boxing Day open mic: Hot Trash & Friends|crauf|Free|1|2026-12-26-craufurd-open-mic-special-hot-trash-and-friends-the-craufurd-arms
2026-12-26|21:00|Mozey: Boxing Day special|nine|||Mozey---Boxing-Day-Special/43120253/
2026-12-27|19:30|Motörheadache (Motörhead tribute)|crauf|£15||2026-12-27-motorheadache-the-craufurd-arms
2026-12-27||The Killaz UK (Killers tribute)|mk11|||the-killaz-uk-tickets-195271038
2026-12-27|21:00|A Very Reggae Christmas|mk11|Free||a-very-reggae-christmas-free-entry-tickets-363265918
2026-12-29||The Dekkertones|mk11|||the-dekkertones-tickets-816187835
2026-12-31|13:00,16:00|Raver Tots New Year’s Eve (families)|nine|||Raver-Tots-NYEMilton-KeynesEarlier-Timeslot/43019803/
2026-12-31|19:30|New Year’s Eve at the Craufurd|crauf|||2026-12-31-nye-the-craufurd-arms
2026-12-31||New Year’s Eve at MK11|mk11|||mk11s-new-years-eve-party-2026-tickets-491049230
2026-12-31|21:00|Voltage, Disrupta, Skepsis and T-Lex|nine|||Voltage-Disrupta-Skepsis-T-Lex---New-Years-Eve/42735696/
2027-01-02|19:00|The 2tones Ska Band|crauf|£13||2027-01-02-the-2tones-ska-band-the-craufurd-arms
2027-01-08|19:30|My Chemical Hoemance (My Chemical Romance tribute)|crauf|£12.50||2027-01-08-my-chemical-hoemance-the-craufurd-arms
2027-01-08||Ion Maiden + Pneuma|mk11|||ion-maiden-mk11-milton-keynes-080127-tickets-813493571
2027-01-08||2-Tone Takeover|mk11|||2-tone-takeover-tickets-298136474
2027-01-09|10:00|Harmonica for beginners|stables|£40|1|workshops-courses/harmonica-beginners-pt-1-2/
2027-01-10|10:00|Latin percussion for beginners|stables|£60|1|workshops-courses/latin-percussion-for-beginners-course-2/
2027-01-10|14:00|Cajon for beginners|stables|£32|1|workshops-courses/cajon-beginners-workshop-2/
2027-01-15|20:00|Boss & The Hogs (country)|mk11|||boss-the-hogs-tickets-336862899
2027-01-15||90s Throwbacks Night|mk11|Free||90s-throwbacks-night-free-entry-tickets-209354681
2027-01-15|20:30|Alt Disco: Telly Spesh + TV Party Tonight|crauf|£8||2027-01-15-alt-disco-telly-spesh-w-slash-tv-party-tonight-the-craufurd-arms
2027-01-16|14:30,20:00|Dire Streets (Dire Straits tribute)|stables|£33||events/dire-streets-3/
2027-01-16|19:30|Moretallica (Metallica tribute)|crauf|£16||2027-01-16-moretallica-the-craufurd-arms
2027-01-16||George Michael by Steve Mitchell|mk11|||george-michael-by-steve-mitchell-tickets-440115721
2027-01-16|20:45|Virgil & the Accelerators|stables|£16.50||events/virgil-the-accelerators/
2027-01-17|10:00|Ukulele for beginners|stables|£40|1|workshops-courses/ukulele-beginners-pt-1-2/
2027-01-17|12:00|Milton Keynes Record Fair|crauf|Free||2027-01-17-milton-keynes-record-fair-at-the-craufurd-arms-the-craufurd-arms
2027-01-17|20:00|Russ Ballard & his All Star Band|stables|£24||events/russ-ballard-his-all-star-band/
2027-01-20|20:00|Arts 1: An Evening With|stables|From £22.50||events/arts-1-an-evening-with/
2027-01-21|20:00|T-Rextasy (T. Rex tribute)|stables|From £32||events/t-rextasy-3/
2027-01-22|19:30|Beatallica|crauf|£15||2027-01-22-beatallica-the-craufurd-arms
2027-01-22|19:30|Kerrank: The Golden Era|mk11|||kerrank-the-golden-era-live-tickets-483634034
2027-01-22|19:30|Troubadours of the Folk Revival|york|£13.20||song-loft-presents-troubadours-of-the-folk-revival/7554712
2027-01-22|20:45|Rose Cousins|stables|£16.50||events/rose-cousins/
2027-01-22|21:00|Sean Harvey: garage, house and drum & bass|nine|||Sean-Harvey-SH4---Garage-House--DnB-Through-The-Years/42834815/
2027-01-23|12:30|My Modrophenia: Milton Keynes’ 60th birthday|stables|£11||events/lee-scriven-my-modrophenia-celebrating-milton-keynes-60th-birthday/
2027-01-23||Tasha Leaper as Madonna|mk11|||tasha-leaper-as-madonna-tickets-112905095
2027-01-23||Polska Noc: Polish pop rock night|mk11|Free||polish-night-polska-noc-pop-rock-free-entry-tickets-205356156
2027-01-23|20:00|Sound of the Lioness (Amy Winehouse tribute)|stables|£27||events/sound-of-the-lioness-tribute-to-amy-winehouse-1/
2027-01-24|10:00|Ceilidh Experience workshop|stables|£105|1|workshops-courses/ceilidh-experience/
2027-01-24|11:30|Joanna Eden: Embraceable Ella|stables|£19||events/sunday-sessions-joanna-eden-embrace-ella/
2027-01-24|20:00|Martyn Joseph|stables|£27.50||events/martyn-joseph-3/
2027-01-26|20:00|La Déferlance|stables|£21.50||events/la-deferlance/
2027-01-28|20:00|Pasadena Roof Orchestra|stables|£29.50||events/pasadena-roof-orchestra/
2027-01-29|19:00|Nightmare Of You|crauf|£15||2027-01-29-nightmare-of-you-the-craufurd-arms
2027-01-29||Flint Fire, Pretendulum and Chase vs Status|mk11|||flint-fire-prodigy-pretendulum-pendulum-the-chase-tickets-886177776
2027-01-29|20:00|80s Mania|stables|£35||events/80s-mania-3/
2027-01-29|21:00|Sanctuary Reunion: Ratpack and Shades of Rhythm|nine|||Sanctuary-Reunion---Ratpack-Shades-of-Rhythm--More/42839926/
2027-01-30|09:30|Saxophone for beginners|stables|£60|1|workshops-courses/saxophone-begs-course-2/
2027-01-30|10:00|Blues guitar for beginners|stables|£40|1|workshops-courses/blues-guitar-begs-pt-1/
2027-01-30|10:00|Music recording and production|stables|£52|1|workshops-courses/intro-to-music-rec-prod-pt-1-3/
2027-01-30|15:00|90s Day Party|nine|||90s-Day-Party-Milton-Keynes/42640544/
2027-01-30|19:30|Rammlied (Rammstein tribute)|crauf|£15||2027-01-30-rammlied-the-uks-number-one-rammstein-tribute-act-the-craufurd-arms
2027-01-30||U2 Baby|mk11|||u2-baby-tickets-776890644
2027-01-30|20:00|The Ultimate Classic Rock Show|stables|£34.50||events/the-ultimate-classic-rock-show-2/
2027-01-30|20:45|Steve Warner & Julie Simpson|stables|£13.50||events/steve-warner-julie-simpson/
2027-01-30|21:00|Broadway Rave|crauf|£10||2027-01-30-broadway-rave-the-craufurd-arms
2027-01-30|21:00|Andy C|nine|||Andy-C---Milton-Keynes/43181612/
2027-01-31|14:30,20:00|The Ultimate Classic Rock Show|stables|£34.50||events/the-ultimate-classic-rock-show-2/
2027-01-31|20:45|Anemara|stables|£15.50||events/anemara/
2027-02-01|20:00|Bywater Call|stables|£29.50||events/bywater-call/
2027-02-02|20:00|Gabriele Baldocci: Faded Gardens|stables|£20||events/gabriele-baldocci-faded-gardens/
2027-02-05|19:30|Knotslip (Slipknot tribute)|crauf|||2027-02-05-knotslip-the-craufurd-arms
2027-02-05|19:30|The King Blues|mk11|||the-king-blues-a-monkey-could-do-that-tour-tickets-658414167
2027-02-05|20:00|Beth Nielsen Chapman|stables|£38.50||events/beth-nielsen-chapman-celebrating-30-years-of-sand-water/
2027-02-05|22:00|Dubtendo Allstars|nine|||Dubtendo-Allstars----Milton-Keynes/43122817/
2027-02-06|19:30|Nirvana UK|crauf|£15||2027-02-06-nirvana-uk-the-craufurd-arms
2027-02-06||King Awesome: Ultimate 80s|mk11|||king-awesome-ultimate-80s-tickets-238487914
2027-02-06||Spanish Night|mk11|Free||spanish-night-mk-free-entry-tickets-67064632
2027-02-06||Soul & Funk Disco|york|||soul-and-funk-disco/7569149
2027-02-06|20:45|Belle Roscoe|stables|£20||events/belle-roscoe/
2027-02-06|21:30|H.A.S 13th birthday|nine|||HAS-13th-Birthday---Good-Bye-For-Now/43032211/
2027-02-07||Rock Through Space Band (families)|mk11|||gigs-4-kids-rock-through-space-band-tickets-8765291
2027-02-07|14:30,20:00|ELO Again|stables|£35||events/elo-again-3/
2027-02-07|20:45|OCULAR|stables|£11||events/ocular/
2027-02-09|20:00|Jan Akkerman|stables|£30||events/jan-akkerman/
2027-02-10|20:00|Red Priest: Baroque Carnival|stables|£24||events/red-priest-baroque-carnival/
2027-02-11|19:30|The Black Charade + Fell Out Boy|mk11|||the-black-charade-fell-out-boy-tickets-571288130
2027-02-11|20:00|Paul Jones & Dave Kelly|stables|£34.50||events/paul-jones-dave-kelly-2/
2027-02-12|20:00|Steve Jinski|york|£5||song-loft-presents-steve-jinski/7565958
2027-02-12|20:00|The Counterfeit Stones|stables|From £32.50||events/counterfeit-stones-1/
2027-02-12|20:45|James Kirby|stables|£19||events/james-kirby/
2027-02-13|15:00|Metalheadz Blue Note: Doc Scott and J Majik|nine|||https://skiddle.com/e/43184812
2027-02-13|19:30|The Amy Experience|mk11|||the-amy-experience-tickets-405048450
2027-02-13|20:45|Anna Pancaldi|stables|£14.50||events/anna-pancaldi/
2027-02-14|20:00|The Pocket Ellington|stables|£20||events/the-pocket-ellington-featuring-tony-kofi-alan-barnes/
2027-02-14|20:45|Arthur & Kerran: Controlled Burn|stables|£18.50||events/arthur-kerran-controlled-burn/
2027-02-18|20:00|Freddie & Queen Experience|stables|£32.50||events/freddie-queen-experience-1-1/
2027-02-19|19:30|Sliverchair (Silverchair tribute)|crauf|£8||2027-02-19-sliverchair-silverchair-tribute-the-craufurd-arms
2027-02-19||Morgan Wallen UK + Ross Connor as Zach Bryan|mk11|||morgan-wallen-uk-ross-connor-as-zach-bryan-tickets-854146078
2027-02-19|20:45|Amy Speace|stables|£21||events/amy-speace/
2027-02-20|19:30|Popestars (Ghost tribute)|crauf|£14||2027-02-20-popestars-a-tribute-to-ghost-the-craufurd-arms
2027-02-20|19:30|Alina Orchestra: Romantic Landscapes|stables|From £27.50||events/alina-orchestra-romantic-landscapes/
2027-02-20||Metallica Reloaded|mk11|||metallica-reloaded-tickets-940459189
2027-02-20||The Jake Leg Jug Band|york|||the-jake-leg-jug-band/7558247
2027-02-21|09:30,13:00|Saxophone from Scratch|stables|£32|1|workshops-courses/saxophone-from-scratch-3/
2027-02-23|20:00|Fairport Convention: 60th anniversary|stables|From £38.50||events/fairport-convention-60th-anniversary-with-support-from-anna-mcluckie/
2027-02-25|19:00|As December Falls|mk11|||as-december-falls-tickets-107051540
2027-02-25|20:00|The Cinelli Brothers|stables|£24.50||events/the-cinelli-brothers-1/
2027-02-26|19:30|Dansaul|york|£13.20||dansaul/7555091
2027-02-26||Cydonia Knights|mk11|||cydonia-knights-tickets-314207983
2027-02-26|20:00|The Kast Off Kinks|stables|£30.50||events/kast-off-kinks-2/
2027-02-26||Daria Kulesh & Dariush Kanani|stables|||events/daria-kulesh/
2027-02-27|19:00|Antarctic Monkeys (Arctic Monkeys tribute)|crauf|£18||2027-02-27-antarctic-monkeys-the-craufurd-arms
2027-02-27|19:30|Sounds of Seattle|mk11|||sounds-of-seattle-tickets-553361624
2027-02-27||Andy Fairweather Low & the Low Riders|stables|||events/andy-fairweather-low-the-lowriders-1/
2027-02-28||Singing lead vocals and mic technique|stables||1|workshops-courses/singing-lead-vocals-microphone-techniques-2/
2027-02-28||Maddy Prior & Peter Knight|stables|||events/maddy-prior-peter-knight/
2027-03-04|20:45|Moscow Drug Club|stables|£26.50||events/moscow-drug-club/
2027-03-05|19:30|Cam Cole|crauf|||2027-03-05-cam-cole-the-craufurd-arms
2027-03-06|10:00|Live sound engineering for beginners|stables|£46|1|workshops-courses/introduction-to-live-sound-engineering/
2027-03-06||Owaysis|mk11|||owaysis-tickets-677892845
2027-03-06|20:00|The Gerry Rafferty Songbook|stables|£31.50||events/right-down-the-line-the-gerry-rafferty-songbook/
2027-03-06|20:45|Josienne Clarke|stables|£20||events/josienne-clarke/
2027-03-07||Molly Stewart: a tribute to Adele|mk11|||molly-stewart-a-tribute-to-adele-mothers-day-speci-tickets-584888663
2027-03-07|14:30|Kate Garner’s Vintage Songbook|stables|£20||events/kate-garners-vintage-songbook/
2027-03-07|20:00|Soft Machine|stables|£21||events/soft-machine/
2027-03-09|20:00|Anda Union|stables|£22.50||events/anda-union/
2027-03-10|20:45|Iago Banet|stables|£16.50||events/iago-banet/
2027-03-11|20:00|Voice of the Heart (Carpenters tribute)|stables|£29.50||events/voice-of-the-heart-tribute-to-the-carpenters/
2027-03-12|20:00|Benny Goodman’s 1938 Carnegie Hall Concert|stables|£30||events/benny-goodmans-famous-1938-carnegie-hall-concert/
2027-03-12|20:45|Gary Hopkins|stables|£16.50||events/gary-hopkins/
2027-03-13||Nic-Cage Against The Machine|mk11|||nic-cage-against-the-machine-tickets-220782947
2027-03-13||Canal history and music evening|york|||horse-that-jumped-at-the-moon-and-river-mouse-an-evening-of-canal-history-and-music/7565345
2027-03-13|20:45|Brooke Law|stables|£16.50||events/brooke-law/
2027-03-14|13:30|Ceilidh Experience concert and dance|stables|£8||events/ceilidh-experience-concert-dance/
2027-03-14|20:00|Will Wilde Band|stables|£21.50||events/will-wilde-band-1/
2027-03-17|20:00|Consone Quartet: Beethoven & Friends|stables|From £22.50||events/consone-quartet-beethoven-friends/
2027-03-18|19:00|Battle of the Bands 2027|stables|From £7.50||events/blmks-battle-of-the-bands-2027/
2027-03-19|20:00|Cats in Space|stables|£31.50||events/cats-in-space-1/
2027-03-19|20:45|My Darling Clementine|stables|£22.50||events/my-darling-clementine/
2027-03-20||Ultimate R&B|mk11|||ultimate-rb-tickets-181981451
2027-03-26||Faux Fest 2027 (until 29 March)|mk11|||faux-fest-2027-tickets-598205234
2027-04-08||One Night In Nashville|mk11|||one-night-in-nashville-tickets-287214501
2027-04-09||DURAN|mk11|||duran-tickets-979400593
2027-04-10||Special Kinda Madness|mk11|||special-kinda-madness-tickets-387084083
2027-04-16||Ultimate Coldplay|mk11|||ultimate-coldplay-mk11-milton-keynes-tickets-976975987
2027-04-23|19:30|John Tams|york|£17.60||song-loft-presents-john-tams/7558479
2027-04-23||Bare Jams|mk11|||bare-jams-tickets-527005483
2027-04-24||Undercover Hippy, Forest of Fools and Project Noise|mk11|||undercover-hippy-forest-of-fools-project-noise-tickets-517384690
2027-05-01||Guns 2 Roses|mk11|||guns-2-roses-tickets-216404865
`;

const iso=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
const add=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const day=s=>new Date(s+'T12:00:00Z').getUTCDay();
/** Everything still to come, soonest first. A night counts until 4am the next morning. */
export function upcoming(now=new Date()){
  const today=iso(new Date(now.getTime()-4*36e5)),L=G.trim().split('\n').map(l=>{const [d,time,t,v,p,j,u]=l.split('|');return {d,time:time.split(',').filter(Boolean),t,v,p,join:j==='1',u:u.startsWith('http')?u:AT[v]+u}});
  for(const r of REGULAR)for(let i=0;i<r.weeks*7;i++){const d=add(today,i);if(day(d)===r.day&&(!r.nth||Math.ceil(+d.slice(8)/7)===r.nth)&&!(r.skip||[]).includes(d))L.push({d,time:[r.time],t:r.t,v:r.v,p:r.p,join:true,u:r.u})}
  return L.filter(g=>g.d>=today).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.time[0]||'19:59')<(b.time[0]||'19:59')?-1:1)}
export const clock=t=>{const [h,m]=t.split(':').map(Number);return (h%12||12)+(m?':'+String(m).padStart(2,'0'):'')+(h<12?'am':'pm')};
export function dayName(d,now=new Date()){const today=iso(new Date(now.getTime()-4*36e5));if(d===today)return 'Today';if(d===add(today,1))return 'Tomorrow';return new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).replace(',','')}
