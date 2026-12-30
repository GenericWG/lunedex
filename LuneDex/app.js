'use strict'
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), sheet=$('#sheet')
const icons={
dex:'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 11h18M8 11v10 M7 7h1m8 0h1',
hunts:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5 M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
collection:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0 M2.5 12H9m6 0h6.5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
wishlist:'M12 2 15 8.5 22 9.5 17 14.5 18.2 22 12 18.5 5.8 22 7 14.5 2 9.5 9 8.5Z',
badges:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 14 5 22l7-3 7 3-2-8M12 6v6M9 9h6',
close:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',down:'M6 9l6 6 6-6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
check:'M4 12l5 5L20 6',star:'M10 3Q11 12 19 13Q11 14 10 22Q9 14 2 13Q9 12 10 3ZM19 2v6m-3-3h6',play:'M6 3l14 9-14 9Z',pause:'M8 4v16m8-16v16',edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',load:'M12 15V3M7 8l5-5 5 5M4 16v5h16v-5',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',share:'M12 15V2m-4 4 4-4 4 4M7 10H4v11h16V10h-3',pin:'M5 3h14M7 3v8l-3 4h16l-3-4V3M12 15v7'}
const I=(id,c='')=>id?'<svg class="'+c+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[id]+'"/></svg>':''
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const B=(a,label,icon,c='btn',title='')=>'<button type="button" data-a="'+esc(a)+'" class="'+c+'" '+(title?'aria-label="'+esc(title)+'" title="'+esc(title)+'"':'')+'>'+I(icon)+label+'</button>'
const palette={Grass:'e2f7eb bfead1 246747',Fire:'ffebe2 ffd0b7 98442c',Water:'e4f2ff bddfff 255e96',Bug:'eff7d9 dcedab 4e6723',Poison:'f4e7fc e5ccf7 78409c',Flying:'e9edff d9ddff 514c9a',Normal:'f5efe9 e9dfd6 68584d',Electric:'fff6ce ffeb97 795614',Fairy:'ffe8f5 ffcce7 963965',Ghost:'eee7ff d9c6f3 5b3987',Fighting:'ffe5eb ffc6cc 963344',Ice:'ddfaf9 b2f0ed 206672',Steel:'e8f0f6 cbdbe8 475c6f',Ground:'ffefdc f8dbb3 784919',Rock:'f4eedf e5d7af 675321',Dark:'e9e5ef d6cfe2 51485f',Psychic:'ffe6f1 ffc9e2 953460',Dragon:'e7e6ff c5c1ff 4d469a'}
const types=Object.keys(palette).sort(),regions=['Kanto','Johto','Hoenn','Sinnoh','Unova','Kalos','Alola','Galar','Hisui','Paldea'],region=n=>regions[[151,251,386,493,649,721,809,898,905,1025].findIndex(k=>n<=k)],all=Object.keys(dex).slice(1).map(Number)
const colour=t=>{let [a,b,c]=palette[t].split(' ');return 'style="--tint:#'+a+';--tag:#'+b+';--tc:#'+c+'"'}
const tags=t=>'<div class="tags">'+t.map(x=>'<span class="tag" '+colour(x)+'>'+x+'</span>').join('')+'</div>'
const formOf=r=>variants[r.n]?.find(f=>f[1]===r.form), typing=r=>formOf(r)?.[2]||dex[r.n][1],nm=r=>dex[r.n][0]+(r.form?' · '+esc(r.form):''),fmt=n=>n.toLocaleString('en-GB'),num=n=>'#'+String(n).padStart(4,'0')
const base='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/',local=n=>n<=25||[133,151,196,197,700].includes(n)
function imageUrl(n){return local(n)?n+([13,25,151,196,197].includes(n)?'.png':'.jpg'):base+'other/official-artwork/shiny/'+n+'.png'}
function art(r){const n=formOf(r)?.[0]||r.n;return '<div class="art"><img loading="lazy" alt="Shiny '+esc(dex[r.n][0])+'" data-n="'+n+'" src="'+imageUrl(n)+'"></div>'}
document.addEventListener('error',e=>{let i=e.target;if(i.tagName!=='IMG'||!i.dataset.n)return;if(!i.dataset.tried){i.dataset.tried=1;i.src=base+'shiny/'+i.dataset.n+'.png'}else i.outerHTML=I('collection')},true)
const today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9), guestKey='lunedex-v1', zero={v:1,user:'Trainer',bio:'',avatar:133,dark:false,forms:false,hunts:[],caught:[],wish:[],dates:{},pins:[]}
let key=guestKey
let state=structuredClone(zero),raw=null,unsafe=false

let page='dex',q='',statusFilter='All',filters={},limit=60,group='All',restore,toastTimer
const elapsed=r=>(r.ms||0)+(r.start?Math.max(0,Date.now()-r.start):0),clock=ms=>[Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60].map(n=>String(n).padStart(2,'0')).join(':')
function toast(s){let t=$('#toast');(dialog.open?sheet:document.body).append(t);t.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.textContent='',3600)}
function modal(title,body){document.body.append($('#toast'));$('#toast').textContent='';sheet.innerHTML='<div class="row between" style="margin-bottom:16px"><h2>'+title+'</h2>'+B('close','','close','close','Close')+'</div>'+body;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
dialog.addEventListener('close',()=>{document.body.append($('#toast'))})
function track(v,n){return '<div class="track"><i style="width:'+Math.min(100,100*v/n)+'%"></i></div>'}
const evolvesFrom=[null,0,1,2,0,4,5,0,7,8,0,10,11,0,13,14,0,16,17,0,19,0,21,0,23,172,25,0,27,0,29,30,0,32,33,173,35,0,37,174,39,0,41,0,43,44,0,46,0,48,0,50,0,52,0,54,0,56,0,58,0,60,61,0,63,64,0,66,67,0,69,70,0,72,0,74,75,0,77,0,79,0,81,0,0,84,0,86,0,88,0,90,0,92,93,0,0,96,0,98,0,100,0,102,0,104,236,236,0,0,109,0,111,440,0,0,0,116,0,118,0,120,439,0,238,239,240,0,0,0,129,0,0,0,133,133,133,0,0,138,0,140,0,446,0,0,0,0,147,148,0,0,0,152,153,0,155,156,0,158,159,0,161,0,163,0,165,0,167,42,0,170,0,0,0,0,175,0,177,0,179,180,44,298,183,438,61,0,187,188,0,0,191,0,0,194,133,133,0,79,0,0,360,0,0,204,0,0,95,0,209,0,123,0,0,0,0,216,0,218,0,220,0,0,223,0,458,0,0,228,117,0,231,137,0,0,0,236,0,0,0,0,113,0,0,0,0,246,247,0,0,0,0,252,253,0,255,256,0,258,259,0,261,0,263,0,265,266,265,268,0,270,271,0,273,274,0,276,0,278,0,280,281,0,283,0,285,0,287,288,0,290,290,0,293,294,0,296,0,0,0,300,0,0,0,304,305,0,307,0,309,0,0,0,0,406,0,316,0,318,0,320,0,322,0,0,325,0,0,328,329,0,331,0,333,0,0,0,0,0,339,0,341,0,343,0,345,0,347,0,349,0,0,0,353,0,355,0,433,0,0,0,361,0,363,364,0,366,366,0,0,0,371,372,0,374,375,0,0,0,0,0,0,0,0,0,0,0,387,388,0,390,391,0,393,394,0,396,397,0,399,0,401,0,403,404,0,315,0,408,0,410,0,412,412,0,415,0,0,418,0,420,0,422,190,0,425,0,427,200,198,0,431,0,0,434,0,436,0,0,0,0,0,0,443,444,0,0,447,0,449,0,451,0,453,0,0,456,0,0,459,215,82,108,112,114,125,126,176,193,133,133,207,221,233,281,299,356,361,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,495,496,0,498,499,0,501,502,0,504,0,506,507,0,509,0,511,0,513,0,515,0,517,0,519,520,0,522,0,524,525,0,527,0,529,0,0,532,533,0,535,536,0,0,0,540,541,0,543,544,0,546,0,548,0,0,551,552,0,554,0,0,557,0,559,0,0,562,0,564,0,566,0,568,0,570,0,572,0,574,575,0,577,578,0,580,0,582,583,0,585,0,0,588,0,590,0,592,0,0,595,0,597,0,599,600,0,602,603,0,605,0,607,608,0,610,611,0,613,0,0,616,0,0,619,0,0,622,0,624,0,0,627,0,629,0,0,0,633,634,0,636,0,0,0,0,0,0,0,0,0,0,0,0,0,650,651,0,653,654,0,656,657,0,659,0,661,662,0,664,665,0,667,0,669,670,0,672,0,674,0,0,677,0,679,680,0,682,0,684,0,686,0,688,0,690,0,692,0,694,0,696,0,698,133,0,0,0,0,704,705,0,0,708,0,710,0,712,0,714,0,0,0,0,0,0,0,722,723,0,725,726,0,728,729,0,731,732,0,734,0,736,737,0,739,0,0,742,0,744,0,0,747,0,749,0,751,0,753,0,755,0,757,0,759,0,761,762,0,0,0,0,767,0,769,0,0,772,0,0,0,0,0,0,0,0,0,782,783,0,0,0,0,0,789,790,790,0,0,0,0,0,0,0,0,0,0,0,803,0,0,0,0,808,0,810,811,0,813,814,0,816,817,0,819,0,821,822,0,824,825,0,827,0,829,0,831,0,833,0,835,0,837,838,0,840,840,0,843,0,0,846,0,848,0,850,0,852,0,854,0,856,857,0,859,860,264,52,222,83,122,562,0,868,0,0,0,872,0,0,0,0,0,878,0,0,0,0,0,0,885,886,0,0,0,0,891,0,0,0,0,0,0,234,123,217,550,215,211,0,0,906,907,0,909,910,0,912,913,0,915,0,917,0,919,0,921,922,0,924,0,926,0,928,929,0,0,932,933,0,935,935,0,938,0,940,0,942,0,944,0,946,0,948,0,0,951,0,953,0,955,0,957,958,0,960,0,0,963,0,965,0,0,0,969,0,971,0,0,974,0,0,0,57,194,203,206,625,0,0,0,0,0,0,0,0,0,0,0,0,0,996,997,0,999,0,0,0,0,0,0,0,0,0,0,840,0,1012,0,0,0,0,884,1011,0,0,0,0,0,0]
const families=new Map()
for(const n of all){
 let root=n
 while(evolvesFrom[root])root=evolvesFrom[root]
 if(!families.has(root))families.set(root,[])
 families.get(root).push(n)
}
const namedTitles={
 'Lucky star':'Lucky Star',meteor:'Stargazer',effort10000:'The Patient',moonlight:'Moonstruck',party:'Party Planner',portrait:'Family Keeper',rainbow:'Rainbow Chaser',triple:'The Devoted',traveller:'World Wanderer',balls:'Treasure Keeper',nick:'Name Giver',grown:'Growing Together',twins:'Double Trouble',
 'Kanto starters':'Pallet Prodigy','Eeveelutions':'Eevee Whisperer','Legendary birds':'Sky Guardian',game:'Game Hopper',method:'Master of Methods',
 'Out of orbit':'Orbit Breaker','Moon marathon':'Night Owl','Nest egg':'Egg Whisperer','Home away from home':'Globetrotter','Back for seconds':'Encore Hunter',
 effort100:'The Determined',effort1000:'The Relentless'
}
function reward(id,title){
 if(regions.includes(id))return id+' Champion'
 if(id.startsWith('unique'))return 'Archivist · '+fmt(+id.slice(6))
 return namedTitles[id]||title.replace(/\b[a-z]/g,x=>x.toUpperCase())
}
function addChallenges(add,c,seen){
 const by=(field)=>{let groups=new Map()
 for(let r of c){let key=String(r[field]??'').trim().toLowerCase()
 if(key)groups.set(key,[...(groups.get(key)||[]),r])}return [...groups.values()]}
 const distinct=a=>new Set(a.map(r=>r.n)).size
 const best=(a,score=x=>x.length)=>a.sort((a,b)=>score(b)-score(a))[0]||[]
 const night=c.filter(r=>r.caughtAt&&(r.caughtAt>='20:00'||r.caughtAt<'06:00'))
 const team=best(by('game'),distinct),trip=best(by('n')),twins=best(by('date'))
 const names=c.filter(x=>x.nickname?.trim()),balls=c.filter(x=>x.ball?.trim())
 add('moonlight','Moonstruck','Hunting','Catch five shinies between 20:00 and 05:59 local time',night.length,5,'Ghost',night)
 add('party','Full house','Species','Collect six different species in one game',distinct(team),6,'Electric',team)
 const family=[...families.values()].filter(a=>a.length>1&&a.some(n=>seen.has(n))).map(a=>({a,k:a.filter(n=>seen.has(n)).length})).sort((a,b)=>b.k/b.a.length-a.k/a.a.length||b.k-a.k)[0]
 const members=family?.a||[]
 add('portrait','Family portrait','Species','Collect one complete evolution family, including every branch. Shows your closest family.',family?.k||0,members.length||2,'Grass',c.filter(r=>members.includes(r.n)),members.filter(n=>!seen.has(n)))
 const kids=[...seen].filter(n=>seen.has(evolvesFrom[n])),pairs=new Set(kids.flatMap(n=>[n,evolvesFrom[n]]))
 add('grown','Little and large','Species','Collect a Pokémon and its direct evolution',pairs.size?1:0,1,'Bug',c.filter(r=>pairs.has(r.n)))
 add('rainbow','Rainbow connection','Types','Collect eight different types',new Set(c.flatMap(typing)).size,8,'Fairy',c)
 add('triple','A familiar face','Catches','Catch three of the same species',trip.length,3,'Psychic',trip)
 add('traveller','Across the ages','Regions','Collect species from three different regions',new Set(c.map(r=>region(r.n))).size,3,'Flying',c)
 add('balls','Treasure trove','Catches','Use five different kinds of Poké Ball',by('ball').length,5,'Water',balls)
 add('nick','What’s in a name?','Catches','Give ten shinies a nickname',names.length,10,'Normal',names)
 add('twins','Twinning','Hunting','Catch two shinies on the same date',twins.length,2,'Dragon',twins)
}
function reconcile(s){
 const won=[]
 for(const b of achievements(s)){
 if(!b.done){delete s.dates[b.id];s.pins=s.pins.filter(x=>x!==b.id)}
 else if(!s.dates[b.id]){s.dates[b.id]=today();won.push(b.title)}
 }
 if(s.titleId&&!achievements(s).some(b=>b.done&&b.id===s.titleId))s.titleId=''
 return won
}
function currentTitle(){
 return (state.titleId&&achievements().find(b=>b.done&&b.id===state.titleId)?.reward)||'Trainer'
}
function titlePicker(){
 const earned=achievements().filter(b=>b.done)
 modal('Choose a title','<div class="stack"><small>Every badge unlocks a title. View locked titles in Badges.</small>'+B('equip','Trainer',!state.titleId?'check':'','btn')+earned.map(b=>B('equip '+encodeURIComponent(b.id),esc(b.reward),state.titleId===b.id?'check':'','btn')).join('')+'</div>')
}
function celebrate(){
 if(state.quiet||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const stars=document.createElement('div')
 stars.className='celebration'
 stars.setAttribute('aria-hidden','true')
 stars.innerHTML=Array.from({length:14},(_,i)=>'<i style="--i:'+i+'">✦</i>').join('')
 document.body.append(stars)
 setTimeout(()=>stars.remove(),1150)
}
function achievements(s=state){
let out=[],c=s.caught,unique=new Set(c.map(x=>x.n))
function add(id,title,cat,desc,v,max,t,records,missing=[]){if(id==="Kanto")title="Kanto by moonlight";if(id==="effort10000")title="The long game";out.push({id,reward:reward(id,title),title,cat,desc,v,max,t,records,missing,done:v>=max})}
;[1,5,10,25,50,100,250,500,1000].forEach((k,i)=>add('total'+k,['First sparkle','Star seeker','Double digits','Star cluster','Moon collector','Century club','Stardust','Supernova','A thousand stars'][i],'Catches','Catch '+fmt(k)+' shin'+(k===1?'y':'ies'),c.length,k,'Psychic',c))
const titles=['Leaf','Ember','Tide','Cocoon','Venom','Sky','Meadow','Thunder','Charm','Phantom','Brawler','Frost','Alloy','Dune','Crystal','Midnight','Dream','Dragon']
for(let [i,t] of Object.keys(palette).entries()){let a=c.filter(r=>typing(r).includes(t)),ns=all.filter(n=>dex[n][1].includes(t)),seen=new Set(a.map(r=>r.n)),miss=ns.filter(n=>!seen.has(n))
for(let [j,k] of [3,8,15].entries())add(t+k,titles[i]+[' Spark',' Keeper',' Crown'][j],'Types','Collect '+k+' different '+t+'-type species',seen.size,k,t,a,miss)}
for(let [name,fn,goal,desc,shade] of [
['Lucky star',r=>r.count===1,1,'Find a shiny on the first encounter','Electric'],
['Out of orbit',r=>r.odds&&r.count>=r.odds*2,1,'Finish a hunt at twice the odds or more','Ghost'],
['Moon marathon',r=>r.ms>=3600000,3,'Complete three hunts lasting at least an hour each','Dragon'],
['Nest egg',r=>/egg|masuda|hatch/i.test(r.method),5,'Hatch five shinies','Normal'],
['Home away from home',r=>/Alolan|Hisuian|Galarian|Paldean/.test(r.form),5,'Collect five regional variants','Ice'],
['Back for seconds',r=>c.some(x=>x.id!==r.id&&r.n===x.n),2,'Collect a second shiny of the same species','Fairy']]){let a=c.filter(fn);add(name,name,'Hunting',desc,a.length,goal,shade,a)}
let groups=new Map();for(let r of c)if(r.date)groups.set(r.date,[...(groups.get(r.date)||[]),r]);let best=[...groups.values()].sort((a,b)=>b.length-a.length)[0]||[]
add('meteor','Meteor shower','Hunting','Catch three shinies on the same day',best.length,3,'Psychic',best)
regions.forEach((s,i)=>{let ns=all.filter(n=>region(n)===s),missing=ns.filter(n=>!unique.has(n));add(s,s+' complete','Regions','Collect every '+s+' species',ns.length-missing.length,ns.length,types[i],c.filter(r=>region(r.n)===s),missing)})
for(let k of [25,100,250,500,750,1025])add('unique'+k,'Dex '+fmt(k),'Species','Collect '+fmt(k)+' different species',unique.size,k,'Water',c,all.filter(n=>!unique.has(n)))
for(let k of [100,1000,10000]){let a=c.filter(r=>r.count>=k);add('effort'+k,'Persistence '+fmt(k),'Hunting','Find a shiny after at least '+fmt(k)+' encounters',a.length,1,'Electric',a)}
for(let field of ['game','method']){let a=c.filter(r=>r[field]);add(field,field==='game'?'World traveller':'Versatile hunter','Hunting','Catch shinies '+(field==='game'?'in 3 games':'using 3 methods'),new Set(a.map(r=>r[field].toLowerCase())).size,3,'Grass',a)}
for(let [id,list] of [['Kanto starters',[1,4,7]],['Eeveelutions',[134,135,136,196,197,470,471,700]],['Legendary birds',[144,145,146]]]){let m=list.filter(n=>!unique.has(n));add(id,id,'Species','Complete the shiny set',list.length-m.length,list.length,'Fairy',c.filter(r=>list.includes(r.n)),m)}
addChallenges(add,c,unique);return out}
function save(message='',badges=false,importing=false){
let won=badges?reconcile(state):[]

try{if(unsafe&&!importing)throw Error();if(currentRaw()!==raw){location.reload();return false}let next=JSON.stringify(state);persist(next);raw=next;unsafe=false}
catch{state=raw&&!unsafe?validate(JSON.parse(raw)):structuredClone(zero);alert('Could not save. Check browser storage and free space. No changes were saved.');render();return false}
if(won.length&&!importing)message='✨ Badge unlocked · '+won[0]+(won.length>1?' + '+(won.length-1)+' more':'')
if(message)toast(message);return true}
window.addEventListener('storage',e=>{if(e.key===key||e.key===loginKey||!e.key)location.reload()})
const pages={dex:'Pokédex',hunts:'Hunts',collection:'Collection',wishlist:'Wishlist',badges:'Badges'}
const avatar=()=>'<span class="avatar"><img src="'+imageUrl(state.avatar)+'" alt="" data-n="'+state.avatar+'"></span>'
const hero=(title,info,btn='')=>'<section class="hero"><div class="moon"></div><img class="mew" src="151.png" alt="Shiny Mew">'+I('star','spark')+I('star','spark two')+'<h1>'+title+'</h1>'+info+'<div class="actions">'+btn+'</div></section>'
const log=B('pick caught','Log shiny','plus','btn primary'),start=B('pick hunts','New hunt','hunts','btn'),wish=B('pick wish','Add to wishlist','plus','btn primary')
const tabs=(arr,s,a)=>'<div class="tabs">'+arr.map(x=>B(a+' '+x,x,'',x===s?'on':'')).join('')+'</div>'
function go(p){page=p;q='';limit=60;filters={};group='All';statusFilter='All';dialog.close();render();window.scrollTo(0,0)}
function render(){
document.body.classList.toggle('dark',state.dark)
$('nav').innerHTML=Object.entries(pages).map(([p,n])=>B('go '+p,n,p,page===p?'on':'')).join('')
$('#user').innerHTML=avatar()+'<span class="identity"><b>'+esc(state.user)+'</b><small>'+esc(currentTitle())+'</small></span>'+I('down')
const set=new Set(state.caught.map(r=>r.n)),got=state.forms?new Set(state.caught.filter(x=>!x.form||formOf(x)).map(x=>x.n+'-'+x.form)).size:set.size,total=1025+(state.forms?Object.values(variants).flat().length:0)
let html=''
if(page==='profile')html=profile()
else if(page==='badges'){
let bs=achievements(),un=bs.filter(b=>b.done).length
html=hero('Badge case','<p>'+un+' of '+bs.length+' badges earned</p>')+'<div class="actions spaced">'+['All','Earned','Catches','Types','Regions','Hunting','Species'].map(s=>B('group '+s,s,'','chip '+(s===group?'on':''))).join('')+'</div><div class="cols">'+(bs.filter(b=>group==='All'||b.cat===group||group==='Earned'&&b.done).map(badge).join('')||empty('Your first badge awaits','Log a shiny to earn First sparkle.',log))+'</div>'
}else if(page==='hunts'){
html=hero('Shiny hunts','<p>'+state.hunts.length+' open hunts · '+fmt(state.hunts.reduce((s,r)=>s+r.count,0))+' encounters</p>',B('pick hunts','New hunt','plus','btn primary')+B('go wishlist','Wishlist','wishlist'))+'<div class="cols spaced">'+(state.hunts.map(hunt).join('')||empty('Choose your first target','Start counting encounters or pick a Pokémon from your wishlist.',start))+'</div>'+guides()
}else{
if(page==='dex')html=hero('Shiny Pokédex','<div class="progress"><div class="row between"><span><b>'+fmt(got)+'</b> / '+fmt(total)+' <span class="extra">'+(state.forms?'entries':'species')+' </span>caught</span><b>'+(got/total*100).toFixed(got&&got!==total?1:0)+'%</b></div>'+track(got,total)+'</div>',log+start)
if(page==='collection')html=hero('My collection','<p>'+fmt(state.caught.length)+' shinies · '+set.size+' species</p>',log+B('stats','Stats','star'))
if(page==='wishlist')html=hero('Wishlist','<p>'+state.wish.length+' saved targets</p>',wish)
html+='<div class="tools"><label class="search">'+I('search')+'<input id="query" type="search" placeholder="Search by name or number" aria-label="Search Pokémon" value="'+esc(q)+'"></label>'+(page==='dex'?tabs(['All','Caught','Missing'],statusFilter,'status'):'')+B('filter','<span>Filters</span>','filter','btn '+(Object.keys(filters).length?'on':''),'Filters')+'</div><div class="actions filters">'+Object.entries(filters).map(([k,v])=>B('clear '+k,esc(v)+' ×','','chip on')).join('')+'</div><section id="list"></section>'
}
main.innerHTML=syncStrip()+(unsafe?'<div class="panel red">Storage unavailable or save unreadable. Use Profile to restore a backup.</div>':'')+html
if($('#list'))results()
}
function empty(t,s,b){return '<div class="panel empty"><img alt="" src="133.jpg"><h2>'+t+'</h2><p class="muted">'+s+'</p>'+b+'</div>'}
function matches(n,query){let a=query.toLowerCase().trim().replace(/^#/,'');return !a||dex[n][0].toLowerCase().includes(a)||String(n)===String(+a)}
function results(){
let isDex=page==='dex',caught=new Set(state.caught.map(x=>x.n)),a=isDex?all.map(n=>({n,form:''})):page==='collection'?[...state.caught]:[...state.wish]
if(isDex&&state.forms)a=a.flatMap(r=>[r,...(variants[r.n]||[]).map(x=>({n:r.n,form:x[1]}))])
const has=r=>state.forms?state.caught.some(x=>x.n===r.n&&x.form===r.form):caught.has(r.n)
a=a.filter(r=>(matches(r.n,q)||[r.nickname,r.form].some(x=>x&&x.toLowerCase().includes(q.toLowerCase())))&&(!filters.region||region(r.n)===filters.region)&&(!filters.type||typing(r).includes(filters.type))&&(!filters.game||r.game===filters.game)&&(!filters.method||r.method===filters.method)&&(statusFilter==='All'||has(r)===(statusFilter==='Caught')))
if(filters.sort==='Name')a.sort((x,y)=>dex[x.n][0].localeCompare(dex[y.n][0]))
if(filters.sort==='Dex number')a.sort((x,y)=>x.n-y.n)
if(filters.sort==='Date caught')a.sort((x,y)=>y.date.localeCompare(x.date))
if(filters.sort==='Encounters')a.sort((x,y)=>y.count-x.count)
let html=a.slice(0,limit).map(r=>{let n=r.n,flag=state.wish.find(x=>x.n===n&&x.form===r.form),action=isDex?'detail '+n+' '+encodeURIComponent(r.form):page==='collection'?'record '+r.id:'target '+r.id
const hits=state.caught.filter(x=>x.n===n&&(!state.forms||x.form===r.form)).length
const owned=isDex&&hits>0
const label=owned?'<span class="caughtMark">'+I('check')+'Caught'+(hits>1?' ×'+hits:'')+'</span>':''
return '<article class="tile '+(owned?'owned':isDex?'missing':'')+'" '+colour(typing(r)[0])+'>'+B(action,'<span class="number">'+num(n)+'</span>'+art(r)+label+'<span class="name">'+(r.nickname?esc(r.nickname):nm(r))+'</span>'+(r.nickname?'<small class="species">'+nm(r)+'</small>':'')+(isDex?tags(typing(r)):'<small class="wraptext">'+esc(r.game||r.date||dex[n][0])+'</small>'),'','entry')+B('star '+n+' '+encodeURIComponent(r.form),'','wishlist','wish '+(flag?'on':''),(flag?'Remove from':'Add to')+' wishlist · '+dex[n][0])+'</article>'}).join('')
$('#list').innerHTML=html?'<div class="grid">'+html+'</div>'+(a.length>limit?B('more','Show more · '+fmt(a.length-limit)+' left','','btn more'):''):q||Object.keys(filters).length||statusFilter!=='All'?empty('No matches','Try another search or filter.',B('go '+page,'Clear filters')):page==='collection'?empty('Your collection starts here','Log a shiny or finish a hunt to add your first catch.',log):empty('Make a wish','Tap a star in the Pokédex to save a target.',B('go dex','Browse Pokédex','dex'))
}
function badge(b){return B('badge '+encodeURIComponent(b.id),'<span class="medal" '+colour(b.t)+'>'+I(b.done?'badges':({Types:'star',Regions:'dex',Catches:'collection',Hunting:'hunts'}[b.cat]||'wishlist'))+'</span><div><h3>'+b.title+'</h3><small>'+b.desc+'</small><small class="reward">✦ '+esc(b.reward)+'</small>'+track(b.v,b.max)+'<small>'+(b.done?'Earned · '+esc(state.dates[b.id]):fmt(b.v)+' / '+fmt(b.max))+'</small></div>','','badge '+(b.done?'earned':''))}
function profile(){let pins=achievements().filter(b=>state.pins.includes(b.id)),a=state.caught
return '<section class="panel profile">'+avatar()+'<div><h1>'+esc(state.user)+'</h1>'+B('titles',esc(currentTitle()),'badges','plain titleChoice','Choose a title')+'<p class="muted">'+esc(state.bio)+'</p></div>'+B('profile','Edit profile','edit')+'</section><div class="row panel center">'+[[a.length,'Shinies'],[new Set(a.map(r=>r.n)).size,'Species'],[Object.keys(state.dates).length,'Badges']].map(([v,s])=>'<div class="stat"><strong>'+v+'</strong><small>'+s+'</small></div>').join('')+'</div>'+(pins.length?'<div class="cols">'+pins.map(badge).join('')+'</div>':'')+accountPanel()+'<section class="panel stack"><h2>Save data</h2><p>'+ (session?'Imports replace this account’s save on all synced devices.':'Saved automatically in this browser. Export before clearing site data or switching devices.')+'</p><div class="actions">'+B('export','Export save','save','btn primary')+B('import','Import save','load')+B('csv','Export catches CSV')+'</div><small>Use the JSON save to restore your full profile, badges, collection, wishlist and hunts. Timers pause in the exported copy.</small></section><section class="panel stack"><h2>Preferences</h2>'+['Dark mode','Count listed forms separately in the Pokédex','Disable catch celebrations'].map((s,i)=>'<label class="check"><input type="checkbox" id="'+['dark','forms','quiet'][i]+'" '+(state[['dark','forms','quiet'][i]]?'checked':'')+'>'+s+'</label>').join('')+'<small>Regional badges always count unique species. Form totals include listed alternate and battle forms, even when unavailable as a shiny.</small></section><small>Unofficial fan tracker. Pokémon © Nintendo / Creatures / GAME FREAK. Data from Pokémon Database and PokéAPI. Shiny artwork via PokéAPI sprites, including DevMike123, JoseBaGra and Pokétwo. Artwork is cached as you browse.</small>'}
const games='Gold|Silver|Crystal|Ruby|Sapphire|Emerald|FireRed|LeafGreen|Diamond|Pearl|Platinum|HeartGold|SoulSilver|Black|White|Black 2|White 2|X|Y|Omega Ruby|Alpha Sapphire|Sun|Moon|Ultra Sun|Ultra Moon|Let’s Go Pikachu|Let’s Go Eevee|Sword|Shield|Brilliant Diamond|Shining Pearl|Legends Arceus|Scarlet|Violet|Legends Z-A|Pokémon GO|Pokémon HOME'.split('|')
const methods=['Wild encounters','Soft resets','Masuda eggs','Egg hatching','Outbreak','Poké Radar','Sandwich','SOS chain','Catch combo','Dynamax Adventures','Raid','Fishing','Trade','Event','Custom']
const balls='Poké Ball|Great Ball|Ultra Ball|Master Ball|Premier Ball|Luxury Ball|Dive Ball|Net Ball|Moon Ball|Dream Ball|Love Ball|Friend Ball|Beast Ball|Quick Ball|Dusk Ball|Safari Ball|Heavy Ball|Timer Ball|Repeat Ball|Cherish Ball'.split('|')
const field=(k,l,v='',t='text',extra='')=>'<label>'+l+'<input name="'+k+'" type="'+t+'" value="'+esc(v)+'" '+extra+'></label>'
function select(k,l,v,list,empty='Any'){return '<label>'+l+'<select name="'+k+'">'+(empty?'<option value="">'+empty+'</option>':'')+list.map(x=>'<option '+(x===v?'selected':'')+' value="'+esc(x)+'">'+esc(x)+'</option>').join('')+'</select></label>'}
function suggest(k,l,v,a){return field(k,l,v,'text','maxlength="90" list="'+k+'List"')+'<datalist id="'+k+'List">'+a.map(x=>'<option value="'+esc(x)+'"></option>').join('')+'</datalist>'}
const submit=(label)=>'<button class="btn primary wide">'+label+'</button>'
const pair=(a,b)=>'<div class="pair">'+a+b+'</div>'
function showForm(title,body,label,fn){modal(title,'<form class="stack">'+body+submit(label)+'</form>');$('dialog form').onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)))}}
function filter(){let a=page==='collection'?state.caught:state.wish
showForm('Filters',pair(select('region','Region',filters.region,regions),select('type','Type',filters.type,types))+(page==='dex'?'':pair(...['game','method'].map(k=>select(k,k==='game'?'Game':'Method',filters[k],[...new Set(a.map(r=>r[k]).filter(Boolean))]))))+select('sort','Sort by',filters.sort,['Name','Dex number',...(page==='collection'?['Date caught','Encounters']:[])],page==='dex'?'Dex number':'Recently added')+B('clearAll','Reset filters','','plain'),'Apply filters',data=>{filters=Object.fromEntries(Object.entries(data).filter(([k,v])=>v));limit=60;dialog.close();render()})}
function picker(k){
modal(k==='avatar'?'Choose an avatar':k==='caught'?'Log a shiny':k==='wish'?'Add to wishlist':'New hunt','<label class="search">'+I('search')+'<input id="find" type="search" placeholder="Search Pokémon" aria-label="Find a Pokémon"></label><div id="choices"></div>')
function choose(){let a=all.filter(n=>matches(n,$('#find').value));$('#choices').innerHTML=a.slice(0,30).map(n=>B('choose '+k+' '+n,art({n})+num(n)+' '+esc(dex[n][0]),'','pick')).join('')||'<p class="meta">No results</p>'}$('#find').oninput=choose;choose();$('#find').focus()}
function preset(g,m,charm){
let i=games.indexOf(g),base=i>=0&&i<19?8192:4096
if(i<0||i>=34)return ''
if(m==='Dynamax Adventures'&&[26,27].includes(i))return charm?100:300
if(!['Wild encounters','Soft resets','Egg hatching','Masuda eggs'].includes(m))return ''
let rolls=1
if(m==='Masuda eggs'){if(i<8||[24,25,30,33].includes(i))return '';rolls=i<15?5:6}
if(charm&&i>=17)rolls+=2
return Math.round(1/(1-(1-1/base)**rolls))}
function edit(k,r,source){
let h=k==='hunts',c=k==='caught',isNew=!r.id||source,fs=variants[r.n]||[],count=r.count??(h?0:''),ms=elapsed(r)
let form=fs.length?select('form','Form',r.form,fs.map(v=>v[1]),'Standard'):''
let body='<div class="row"><div style="width:88px">'+art(r)+'</div><h2>'+dex[r.n][0]+'</h2></div>'+(c?field('nickname','Nickname (optional)',r.nickname,'text','maxlength="60" placeholder="Give your shiny a name"'):'')+form+
pair(suggest('game','Game',r.game,games),suggest('method','Method',r.method,methods))+
(h||c?pair(field('count','Encounters',count,'number','min="0" max="999999999" inputmode="numeric" '+(h?'required':'')),field('odds','Odds · 1 in',r.odds??'','number','min="1" max="100000000" step="any" placeholder="Unknown"'))+
'<label class="check"><input type="checkbox" name="charm" '+(r.charm?'checked':'')+'>Shiny Charm</label><small id="hint"></small>'+field('time','Time spent · HH:MM:SS',clock(ms),'text','required pattern="[0-9]+:[0-5][0-9]:[0-5][0-9]"'):'')+
(c?pair(field('date','Date caught',r.date??today(),'date'),field('caughtAt','Time caught (optional)',r.caughtAt||'','time'))+suggest('ball','Ball',r.ball,balls):'')+
'<label>Notes<textarea name="notes" rows="2" maxlength="3000">'+esc(r.notes)+'</textarea></label>'
showForm(isNew?(h?'New hunt':c?'Log shiny':'Wishlist'):'Edit details',body,h?'Save hunt':c?'Save shiny':'Save target',data=>{
let duration=data.time?data.time.split(':').reduce((a,b)=>a*60+Number(b),0)*1000:0
if(!Number.isSafeInteger(duration))return toast('Check the time entered')
let o={id:isNew?uid():r.id,n:r.n,form:data.form||'',game:data.game.trim(),method:data.method.trim(),notes:data.notes,ms:duration,start:0,count:data.count?Number(data.count):null,odds:Number(data.odds)||null,charm:!!data.charm}
if(c)Object.assign(o,{nickname:data.nickname.trim(),caughtAt:data.caughtAt,date:data.date,ball:data.ball})
if(h&&r.start){o.start=Date.now();if(data.time===clock(ms))o.ms=elapsed(r)}
if(k==='wish'&&state.wish.some(x=>x.n===o.n&&x.form===o.form&&x.id!==o.id))return toast('Already on your wishlist')
if(isNew)state[k].unshift(o);else Object.assign(r,o)
if(source)state[source]=state[source].filter(x=>x.id!==r.id)
dialog.close();if(save(h?'Hunt saved':c?'Shiny logged':'Wishlist updated',c)){if(isNew&&c)celebrate();if(isNew)go(h?'hunts':c?'collection':'wishlist');else render()}})
if(h||c){let els=$('dialog form').elements;function update(initial){let value=preset(els.game.value,els.method.value,els.charm.checked);if(!initial||!els.odds.value)els.odds.value=value;$('#hint').textContent=value?'Estimated base rate for this setup. Override it for bonuses or exceptions.':'Enter custom odds for this setup if known.'}
for(let name of ['game','method','charm'])els[name].onchange=()=>update(false);update(true)}}
function hunt(r){let id=r.id,chance=r.odds?100*(1-Math.pow(1-1/r.odds,r.count)):0
return '<article class="panel hunt center" '+colour(typing(r)[0])+'><div class="row between"><small>'+num(r.n)+'</small>'+B('edit hunts '+id,'','edit','square','Edit hunt')+'</div>'+art(r)+'<h2>'+nm(r)+'</h2><div class="meta muted">'+esc([r.game,r.method].filter(Boolean).join(' · ')||'Custom hunt')+'</div>'+B('timer '+id,'<span id="t'+id+'">'+clock(elapsed(r))+'</span>',r.start?'pause':'play','timer btn',r.start?'Pause timer':'Start timer')+B('edit hunts '+id,fmt(r.count),'','counter','Edit encounters')+'<div class="actions center">'+B('count '+id+' -1','','minus','square','Subtract one')+B('count '+id+' 1','+1','','btn primary')+B('count '+id+' 10','+10')+'</div><div class="meta">'+(r.odds?'1 in '+fmt(r.odds)+' · '+(chance>=99.995?'≥99.99':chance.toFixed(2))+'% by now':'Odds unknown')+'</div>'+B('finish '+id,'Found shiny','star','btn wide purple')+B('remove hunts '+id,'Abandon hunt','','plain red')+'</article>'}
setInterval(()=>{for(let r of state.hunts){let t=$('#t'+r.id);if(t&&r.start)t.textContent=clock(elapsed(r))}},500)
function guides(){return '<details class="panel"><summary>Hunting guide & odds</summary><div class="stack spaced"><p>Pick a target, game and method. Tap play to start timing. Pause before taking a break, as a running timer includes time with the screen locked. Use the pencil to correct totals or set custom odds.</p><p>For eggs, count each hatch. For resets, count each new eligible Pokémon. For an outbreak or a chain, keep track of the current bonus in Notes. The tracker estimates basic wild, reset and egg rates, plus Dynamax Adventures. Enter specific odds for other methods.</p><p>The percentage estimates the chance of seeing at least one shiny across the recorded attempts at a constant rate. It cannot predict the next encounter, model changing bonuses or detect shiny locks.</p></div></details>'}
function validate(s){
const validN=n=>Number.isInteger(n)&&n>0&&n<=1025,str=x=>typeof x==='string'&&x.length<=4000,ok=x=>{if(!x)throw Error('Invalid LuneDex save')},date=x=>str(x)&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))
ok(s?.v===1&&validN(s.avatar)&&str(s.user)&&s.user.trim()&&s.user.length<=24&&str(s.bio)&&typeof s.forms==='boolean'&&typeof s.dark==='boolean')
ok(Array.isArray(s.pins)&&s.pins.every(str)&&s.dates&&typeof s.dates==='object'&&!Array.isArray(s.dates)&&Object.values(s.dates).every(date))
let seen=new Set()
for(let k of ['caught','hunts','wish']){ok(Array.isArray(s[k]));for(let r of s[k]){
ok(str(r.id)&&/^[a-z0-9]+$/.test(r.id)&&!seen.has(r.id)&&validN(r.n)&&[r.form,r.game,r.method,r.notes].every(str));seen.add(r.id)
ok(!r.form||variants[r.n]?.some(f=>f[1]===r.form))
ok([r.start,r.ms].every(x=>Number.isSafeInteger(x)&&x>=0)&&(r.odds===null||Number.isFinite(r.odds)&&r.odds>=1)&&(r.count===null&&k!=='hunts'||Number.isSafeInteger(r.count)&&r.count>=0))
if(k==='caught')ok((r.caughtAt==null||typeof r.caughtAt==='string'&&(!r.caughtAt||/^([01]\d|2[0-3]):[0-5]\d$/.test(r.caughtAt)))&&str(r.ball)&&str(r.nickname)&&(r.date===''||date(r.date)))
}}ok(s.titleId==null||str(s.titleId));return s}
function download(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function backup(){let copy=structuredClone(state);for(let h of copy.hunts){h.ms=elapsed(h);h.start=0}download('LuneDex-'+today()+'-'+Date.now()+'.json',new Blob([unsafe&&raw?raw:JSON.stringify(copy,null,2)],{type:'application/json'}))}
$('#file').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value=''
try{if(f.size>10000000)throw Error();restore=validate(JSON.parse(await f.text()));reconcile(restore);modal('Import save?','<div class="stack"><h3>'+esc(restore.user)+'</h3><p>'+restore.caught.length+' catches · '+restore.hunts.length+' hunts · '+restore.wish.length+' wishes</p><p>This replaces the current save, including the synced copy when signed in. Your login stays the same. Save a copy first if you want to keep it.</p>'+B('export','Back up current save','save')+B('replace','Replace current save','load','btn primary')+B('close','Cancel')+'</div>')}catch{restore=null;toast('Invalid LuneDex save. Your data is unchanged.')}}
function csv(){const a=[['Species','Form','Game','Method','Date','Caught at','Encounters','Time','Ball','Nickname','Notes'],...state.caught.map(r=>[dex[r.n][0],r.form,r.game,r.method,r.date,r.caughtAt,r.count,clock(r.ms),r.ball,r.nickname,r.notes])];download('LuneDex-catches.csv',new Blob(['\ufeff'+a.map(row=>row.map(x=>'"'+String(x??'').replace(/^[\s]*[=+@-]/,m=>"'"+m).replace(/"/g,'""')+'"').join(',')).join('\r\n')],{type:'text/csv'}))}
function details(r,k){
let c=k==='caught',w=k==='wish',items=state.caught.filter(x=>x.n===r.n&&(!state.forms||x.form===r.form)),extra=c||w?'<div class="stack wraptext">'+[['Game',r.game],['Method',r.method],['Date',r.date],['Caught at',r.caughtAt],['Nickname',r.nickname],['Ball',r.ball],['Encounters',r.count],['Time',r.ms?clock(r.ms):''],['Notes',r.notes]].filter(x=>x[1]||x[1]===0).map(([a,b])=>'<div class="row between"><small>'+a+'</small><b>'+esc(b)+'</b></div>').join('')+'</div>':''
modal(nm(r),'<div class="stack"><div class="detail center" '+colour(typing(r)[0])+'><small>'+num(r.n)+' · '+region(r.n)+'</small>'+art(r)+tags(typing(r))+'</div>'+extra+(c?B('rename '+r.id,r.nickname?'Change nickname':'Add nickname','edit'):'')+(c?B('share '+r.id,'Share catch','share','btn primary'):B('begin '+(w?r.id:r.n+' '+encodeURIComponent(r.form)),'Start hunt','hunts','btn primary'))+(k?pair(B('edit '+k+' '+r.id,'Edit','edit'),B('remove '+k+' '+r.id,'Delete','','btn red')):B('log '+r.n+' '+encodeURIComponent(r.form),'Log shiny','plus')+(items.length?'<h3>In your collection</h3>'+items.map(x=>B('record '+x.id,esc(x.nickname||x.game||dex[x.n][0])+' · '+esc(x.date||'Undated'))).join(''):''))+'</div>')}
async function share(r){
let c=document.createElement('canvas');c.width=1000;c.height=1120;let ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,1120);g.addColorStop(0,'#dbceff');g.addColorStop(1,'#ffe0ed');ctx.fillStyle=g;ctx.fillRect(0,0,1000,1120);ctx.fillStyle='#382c61';ctx.textAlign='center'
function line(s,y,z){ctx.font='bold '+z+'px system-ui';ctx.fillText(s,500,y,920)}
line('✦  LuneDex  ✦',105,46);line('Shiny '+dex[r.n][0]+' '+r.form,700,70);line([r.game,r.method].filter(Boolean).join(' · '),790,38);line([r.count!=null?fmt(r.count)+' encounters':'',r.ms?clock(r.ms):'',r.date].filter(Boolean).join(' · '),880,36);line('@'+state.user,1010,42)
let img=new Image();img.crossOrigin='anonymous';img.src=imageUrl(formOf(r)?.[0]||r.n)
try{await img.decode();ctx.globalCompositeOperation='multiply';ctx.drawImage(img,265,150,470,470)}catch{line('✦',475,240)}
c.toBlob(blob=>{let f=new File([blob],'LuneDex-'+r.n+'.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')download(f.name,f)});else download(f.name,f)})}
function stats(){let c=state.caught
function breakdown(fn){let map=new Map;for(let r of c)for(let x of fn(r))map.set(x,(map.get(x)||0)+1);return Array.from(map).sort((a,b)=>b[1]-a[1]).map(([x,y])=>'<div class="row between wraptext"><span>'+esc(x||'Unspecified')+'</span><b>'+fmt(y)+'</b></div>').join('')}
modal('Collection stats','<div class="stack"><p>'+fmt(c.reduce((s,r)=>s+(r.count||0),0))+' recorded encounters · '+clock(c.reduce((s,r)=>s+r.ms,0))+'</p><h3>Games</h3>'+breakdown(r=>[r.game])+'<h3>Types</h3>'+breakdown(typing)+'<h3>Regions</h3>'+regions.map(name=>{let ns=all.filter(n=>region(n)===name);return '<div class="row between">'+name+'<b>'+new Set(c.filter(r=>ns.includes(r.n)).map(r=>r.n)).size+' / '+ns.length+'</b></div>'}).join('')+'</div>')}
function showBadge(id){let b=achievements().find(x=>x.id===id)
modal(b.title,'<div class="stack"><p>'+b.desc+'</p><strong class="reward">✦ '+esc(b.reward)+'</strong>'+(b.done?B('equip '+encodeURIComponent(id),state.titleId===id?'Title equipped':'Equip title','badges','btn primary'):'')+''+track(b.v,b.max)+'<b>'+fmt(b.v)+' / '+fmt(b.max)+'</b>'+(b.done?B('pin '+encodeURIComponent(id),state.pins.includes(id)?'Unpin from profile':'Pin to profile','pin'):'')+(b.missing.length?'<h3>Missing species</h3><div class="smallList">'+b.missing.map(n=>B('detail '+n,num(n)+' '+esc(dex[n][0]),'','pick')).join('')+'</div>':'')+(b.records.length?'<h3>Contributing catches</h3><div class="smallList">'+b.records.map(r=>B('record '+r.id,nm(r)+' · '+esc(r.date||'Undated'),'','pick')).join('')+'</div>':'')+'</div>')}
let draft
function editProfile(){showForm('Edit profile','<div class="row"><span class="avatar"><img src="'+imageUrl(draft.avatar)+'" alt=""></span>'+B('pick avatar','Choose Pokémon')+'</div>'+field('user','Display name',draft.user,'text','required maxlength="24" autocomplete="off"')+'<label>Bio<textarea name="bio" maxlength="180" rows="3">'+esc(draft.bio)+'</textarea></label><small>Your display name can be different from your sign-in username.</small>','Save profile',data=>{if(!data.user.trim())return toast('Enter a username');Object.assign(state,{user:data.user.trim(),bio:data.bio,avatar:draft.avatar});dialog.close();save('Profile saved');render()})}
document.addEventListener('click',e=>{
const btn=e.target.closest('[data-a]');if(!btn)return
const [a,x,y,z]=btn.dataset.a.split(' '),r={n:+x,form:decodeURIComponent(y||'')},get=(k,id=x)=>state[k].find(v=>v.id===id),h=get('hunts')
switch(a){
case 'titles':titlePicker();break
case 'equip':state.titleId=decodeURIComponent(x||'');dialog.close();save('Title updated');render();break
case 'rename':{const item=get('caught');showForm('Nickname · '+esc(dex[item.n][0]),field('nickname','Nickname',item.nickname,'text','maxlength="60"'),'Save nickname',d=>{item.nickname=d.nickname.trim();dialog.close();save('Nickname saved',true);render()});break}
case 'server':configure();break
case 'signup':signIn(true);break
case 'signin':signIn();break
case 'logout':logout();break
case 'disconnect':disconnect();break
case 'sync':if(conflict)resolveSave();else if(expired)signIn();else sync();break
case 'resolve':resolveSave();break
case 'keepLocal':chooseSave(true);break
case 'keepCloud':chooseSave(false);break
case 'remoteFile':if(conflict)download('LuneDex-account-'+today()+'.json',new Blob([JSON.stringify(conflict.data,null,2)],{type:'application/json'}));break
case 'go':go(x);break
case 'close':dialog.close();break
case 'status':statusFilter=x;limit=60;render();break
case 'filter':filter();break
case 'clearAll':filters={};dialog.close();render();break
case 'clear':delete filters[x];render();break
case 'more':limit+=60;results();break
case 'group':group=x;render();break
case 'badge':showBadge(decodeURIComponent(x));break
case 'pin':{let id=decodeURIComponent(x);state.pins=state.pins.includes(id)?state.pins.filter(v=>v!==id):[...state.pins,id];dialog.close();save('Profile updated');render();break}
case 'star':{let f=state.wish.find(v=>v.n===r.n&&v.form===r.form)
if(f){if(f.notes||f.game||f.method){details(f,'wish');break}state.wish=state.wish.filter(v=>v!==f)}else state.wish.unshift({...r,id:uid(),game:'',method:'',notes:'',count:null,odds:null,start:0,ms:0})
save(f?'Removed from wishlist':'Added to wishlist');results();break}
case 'pick':if(x==='avatar')Object.assign(draft,Object.fromEntries(new FormData($('dialog form'))));picker(x);break
case 'choose':if(x==='avatar'){draft.avatar=+y;editProfile()}else edit(x,{n:+y,form:''});break
case 'detail':details(r);break
case 'record':details(get('caught'),'caught');break
case 'target':details(get('wish'),'wish');break
case 'begin':if(get('wish'))edit('hunts',get('wish'),'wish');else edit('hunts',r);break
case 'log':edit('caught',r);break
case 'edit':edit(x,get(x,y));break
case 'timer':h.ms=elapsed(h);h.start=h.start?0:Date.now();save();render();break
case 'count':h.count=Math.min(999999999,Math.max(0,h.count+Number(y)));save();render();break
case 'finish':edit('caught',h,'hunts');break
case 'remove':modal('Remove '+dex[get(x,y).n][0]+'?','<div class="stack"><p>This will remove this '+({hunts:'hunt and its progress',caught:'catch and update badge progress',wish:'wishlist entry'}[x])+'.</p>'+B('delete '+x+' '+y,'Remove','','btn red')+B('close','Cancel')+'</div>');break
case 'delete':state[x]=state[x].filter(v=>v.id!==y);dialog.close();save('Removed',x==='caught');render();break
case 'share':share(get('caught'));break
case 'stats':stats();break
case 'profile':draft={user:state.user,bio:state.bio,avatar:state.avatar};editProfile();break
case 'export':backup();break
case 'csv':csv();break
case 'import':$('#file').click();break
case 'replace':if(restore){state=restore;restore=null;dialog.close();save('Save imported',true,true);go('profile')}break
}})
document.addEventListener('input',e=>{if(e.target.id==='query'){q=e.target.value;limit=60;results()}})
document.addEventListener('change',e=>{if(['dark','forms','quiet'].includes(e.target.id)){state[e.target.id]=e.target.checked;save();render()}})
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
// Browser-only saves and account saves have separate keys. Never put a session in a backup.
const loginKey='lunedex.session.1',serverKey='lunedex.server.1',defaultServer=''
const validServer=s=>/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(s)
let session=null,server=defaultServer,revision=0,dirty=false,conflict=null,expired=false,syncMessage='',busy=false,retryTimer,popup,linking=false
function loadState(){
 try{
 server=localStorage.getItem(serverKey)||defaultServer
 if(!validServer(server))server=''
 const s=JSON.parse(localStorage.getItem(loginKey)||'null')
 if(server&&s?.server===server&&/^[a-f0-9]{64}$/.test(s.token)&&/^[a-z0-9_]{3,24}$/.test(s.user)){
 session=s;key=loginKey+'.cache'
 const cache=JSON.parse(localStorage.getItem(key))
 if(cache?.user!==s.user||cache.server!==server)throw Error()
 revision=cache.rev;dirty=cache.dirty;raw=JSON.stringify(cache.data)
 }else raw=localStorage.getItem(key)
 if(raw)state=validate(JSON.parse(raw))
 reconcile(state)
 }catch{unsafe=true}
}
function currentRaw(){
 const saved=localStorage.getItem(key)
 return session&&saved?JSON.stringify(JSON.parse(saved).data):saved
}
function cacheSave(s,data,rev,pending){
 localStorage.setItem(loginKey+'.cache',JSON.stringify({server:s.server,user:s.user,data,rev,dirty:pending}))
}
function persist(next){
 if(!session){localStorage.setItem(key,next);return}
 cacheSave(session,state,revision,true);dirty=true
 if(!conflict&&!expired){status('Waiting to sync');scheduleSync()}
}
function status(text){
 syncMessage=text
 const strip=$('#syncState')
 if(strip)strip.innerHTML=syncText()
}
function syncText(){
 if(!session)return ''
 if(conflict)return B('resolve','Choose which save to keep','load','btn')
 if(expired)return B('signin','Sign in again to sync','load','btn')
 return esc(syncMessage||(dirty?'Waiting to sync':'Checking account…'))
}
function syncStrip(){return session?'<div id="syncState" role="status">'+syncText()+'</div>':''}
function accountPanel(){
 return '<section class="panel stack account"><h2>'+(session?'@'+esc(session.user):'Account')+'</h2>'+
 (session?'<p>Changes sync across devices. You can keep tracking while offline.</p><div class="actions">'+B('sync','Sync now','load','btn primary')+B('logout','Sign out')+'</div>':
 '<p>Use your collection on another device with a username and password. Your browser save stays separate.</p><div class="actions">'+
 (server?B('signin','Sign in','','btn primary')+B('signup','Create account'):'')+B('server',server?'Change server':'Connect account server','load')+'</div>')+'</section>'
}
function configure(){
 showForm('Connect account server','<p>Paste the address of your own LuneDex Worker. Use the same address on every device.</p>'+field('server','Worker URL',server,'url','required placeholder="https://lunedex-sync.example.workers.dev"')+'<small>Use only a server you trust. It handles sign-in and stores your saves.</small>','Connect',data=>{
 const url=data.server.trim().toLowerCase().replace(/\/$/,'')
 if(!validServer(url))return toast('Enter the HTTPS workers.dev address.')
 localStorage.setItem(serverKey,url);server=url;dialog.close();render();toast('Server saved. Choose Sign in or Create account.')
 })
}
async function call(path,auth,method='GET',body){
 const res=await fetch((auth?.server||server)+path,{method,cache:'no-store',redirect:'error',credentials:'omit',headers:{...(auth?{Authorization:'Bearer '+auth.token}:{}),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(18000)})
 const value=await res.json()
 if(!res.ok)throw Object.assign(Error(value.error||'Unable to sync'),{status:res.status})
 return value
}
function signIn(register=false){
 if(!server)return configure()
 if(unsafe)return toast('Restore or export your browser save first.')
 showForm('Connect to LuneDex','<p>Complete sign-in in the new tab. If it stays open, copy the one-time code back here.</p>'+field('code','One-time code','','text','required maxlength="64" autocomplete="off"')+B(register?'signup':'signin','Reopen sign-in','','plain'),'Use code',d=>link(d.code.trim()))
 popup=window.open(server+(register?'/?register':'/'),'_blank')
}
window.addEventListener('message',e=>{
 if(popup&&e.source===popup&&e.origin===server&&dialog.open&&e.data?.lunedex)link(e.data.lunedex)
})
async function link(code){
 if(linking||typeof code!=='string'||!/^[a-f0-9]{64}$/.test(code))return
 linking=true
 try{
 const s={...await call('/exchange',null,'POST',{code}),server}
 if(!/^[a-z0-9_]{3,24}$/.test(s.user)||!/^[a-f0-9]{64}$/.test(s.token))throw Error('Invalid server response.')
 if(session&&session.user!==s.user)throw Error('Sign in as '+session.user+' to sync pending changes.')
 const remote=await call('/save',s)
 if(remote.data)validate(remote.data)
 if(!dialog.open)return
 popup?.postMessage('linked',server);popup=null
 if(session){
 localStorage.setItem(loginKey,JSON.stringify(s));session=s;expired=false;dialog.close();go('profile');sync();return
 }
 if(remote.data){
 attach(s,remote.data,remote.rev,false)
 if(raw&&localStorage.getItem(guestKey))toast('Your separate browser save is available when signed out.')
 }else{
 modal('Set up @'+esc(s.user),'<div class="stack"><p>This browser has '+state.caught.length+' catches, '+state.hunts.length+' hunts and '+state.wish.length+' wishes. Your original save will stay here when you sign out.</p><button class="btn primary" id="migrate">Copy my browser save</button><button class="btn" id="blank">Start fresh</button></div>')
 $('#migrate').onclick=()=>attach(s,{...structuredClone(state),user:state.user==='Trainer'?s.user:state.user},0,true)
 $('#blank').onclick=()=>attach(s,{...structuredClone(zero),user:s.user},0,true)
 }
 }catch(e){toast(e.status?e.message:'Could not connect. Check the server and sign in again.')}
 finally{linking=false}
}
function attach(s,data,rev,pending){
 try{
 validate(data);reconcile(data)
 cacheSave(s,data,rev,pending)
 localStorage.setItem(loginKey,JSON.stringify(s))
 session=s;key=loginKey+'.cache';state=data;raw=JSON.stringify(data);revision=rev;dirty=pending
 dialog.close();go('profile');status(pending?'Waiting to sync':'Synced');if(pending)sync()
 }catch{toast('Could not save this profile. Check browser storage.')}
}
function scheduleSync(ms=1200){clearTimeout(retryTimer);retryTimer=setTimeout(sync,ms)}
async function sync(){
 if(!session||unsafe||busy||conflict||expired)return
 if(navigator.onLine===false){status(dirty?'Offline · changes saved on device':'Offline · using saved copy');return}
 const s=session,sent=raw,upload=dirty
 busy=true;status('Syncing…')
 try{
 const remote=upload?await call('/save',s,'PUT',{rev:revision,data:JSON.parse(sent)}):await call('/save',s)
 if(s!==session||currentRaw()!==raw)return
 if(upload){
 const changed=sent!==raw
 cacheSave(s,state,remote.rev,changed);revision=remote.rev;dirty=changed
 }else if(remote.rev!==revision){
 validate(remote.data)
 if(dirty){conflict=remote;status('');return}
 if(dialog.open){status('New save available · finish editing to sync');scheduleSync(4000);return}
 reconcile(remote.data);cacheSave(s,remote.data,remote.rev,false);revision=remote.rev;state=remote.data;raw=JSON.stringify(state);render()
 }
 status(dirty?'Waiting to sync':'Synced')
 if(dirty)scheduleSync()
 }catch(e){
 if(s!==session)return
 if(e.status===401){expired=true;status('');return}
 if(e.status===409){
 try{const newer=await call('/save',s);validate(newer.data);if(session===s){conflict=newer;status('');return}}catch{}
 }
 status(e.status===413?e.message:'Sync pending · saved on this device')
 if(e.status!==413)scheduleSync(30000)
 }finally{busy=false}
}
function resolveSave(){
 if(!conflict)return
 const summary=x=>x.caught.length+' catches, '+x.hunts.length+' hunts, '+x.wish.length+' wishes'
 modal('Two saves changed','<div class="stack"><p>Choose one copy for all your devices. Export either version first to keep both.</p><h3>This device</h3><p>'+summary(state)+'</p>'+B('export','Export device copy','save')+B('keepLocal','Use device copy everywhere')+'<hr><h3>Account</h3><p>'+summary(conflict.data)+'</p>'+B('remoteFile','Export account copy','save')+B('keepCloud','Use account copy everywhere')+'</div>')
}
function chooseSave(local){
 if(!conflict)return
 const newer=conflict
 const chosen=local?state:newer.data
 reconcile(chosen);cacheSave(session,chosen,newer.rev,local)
 conflict=null;state=chosen;raw=JSON.stringify(chosen);revision=newer.rev;dirty=local
 dialog.close();render();status(local?'Waiting to sync':'Synced');if(local)sync()
}
function logout(){
 if(busy)return toast('Finish syncing first.')
 modal('Sign out?','<div class="stack"><p>'+(dirty?'This device has unsynced changes. Export them before signing out. Signing out removes the unsynced account copy.':'Your separate browser profile will be restored.')+'</p>'+B('export','Export save','save')+B('disconnect',dirty?'Discard unsynced copy and sign out':'Sign out','','btn red')+'</div>')
}
function disconnect(){
 if(!session||busy)return
 const s=session
 clearTimeout(retryTimer);session=null;localStorage.removeItem(loginKey);localStorage.removeItem(loginKey+'.cache')
 fetch(s.server+'/logout',{method:'POST',keepalive:true,headers:{Authorization:'Bearer '+s.token,'Content-Type':'application/json'}}).catch(()=>{})
 location.reload()
}
window.addEventListener('online',()=>sync())
window.addEventListener('offline',()=>{if(session)status('Offline · saved on device')})
window.addEventListener('focus',()=>{if(session)scheduleSync(300)})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.addEventListener('visibilitychange',()=>{if(session&&(dirty||!document.hidden))sync()})
setInterval(()=>{if(session&&!document.hidden&&!dialog.open)sync()},60000)

loadState()
render()
if(session)sync()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})

