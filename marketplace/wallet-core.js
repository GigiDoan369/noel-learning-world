/* Shared economy: one UID wallet; existing claim keys and legacy assets preserved. */
(function(g){
const worlds=[
{id:'math',name:'Math Kingdom',collection:'players',ids:['market','river','shop','mine','peak','tower','ice','boss']},
{id:'history',name:'Ancient Worlds',collection:'players_hg',ids:['time','egypt','asia','med','sea','orbit','core','boss']},
{id:'literature',name:'Language Legends',collection:'players_lit',ids:['story','compare','grammar','words','poem','image','outline','boss']},
{id:'science',name:'Atlantis',collection:'players_science',ids:['lab','density','matter','particles','thermal','materials','energy','boss']},
{id:'ela',name:'Story Detective',collection:'players_ela',ids:['words','inference','craft','fiction','nonfiction','novels','essay','boss','episode-2','episode-3']},
{id:'mutts',name:'Math Mutts',collection:'players_mutts',ids:['tournament','divisibility','money',...['en','vi'].flatMap(lang=>Array.from({length:10},(_,i)=>'drill-'+lang+'-'+String(i+1).padStart(2,'0')))]},
{id:'cell',name:'Cell Quest',collection:'cq_players',ids:['scope','cell','division','body','forest','chem','boss']},
{id:'battle',name:'Mathcraft',collection:'players_vn_battle',ids:['0','1','2','3']},
{id:'food',name:'Food Empire',collection:'players_food_empire',ids:['Decimals · total cost','Ratio · recipe scaling','Percentages · discount','Unit rate · best buy','Geometry · area']}
];
worlds.push({id:'bomb',name:'Bomb Arena',collection:'players_bomb',ids:['math','science','ela','history','geography','toan','khtn','van','boss'].flatMap(x=>['classic:'+x,'relay:'+x])});
worlds.push(...[
 {id:'journal',name:'Traveller’s Journal',game:'travellers-journal',ids:['reading','gapped','evidence','forms','transform','treasure-island-1','treasure-island-2','treasure-island-3','treasure-island-4','treasure-island-5']},
 {id:'noelionaire',name:'Noelionaire',game:'noelionaire',ids:['challenge']},
 {id:'noel-ba-khi',name:'Noel Bá Khí',game:'noel-ba-khi',ids:['challenge']}
].map(w=>({...w,collection:'learning_results',result:true})));
const catalog=[
{id:'explorer',icon:'🧭',name:'Explorer',cost:0,currency:'gems'},
{id:'wizard',icon:'🧙',name:'Wizard',cost:10,currency:'gems'},
{id:'elf',icon:'🧝',name:'Elf',cost:15,currency:'gems'},
{id:'ninja',icon:'🥷',name:'Ninja',cost:30,currency:'gems'},
{id:'robot',icon:'🤖',name:'Robot',cost:40,currency:'gems'},
{id:'fox',icon:'🦊',name:'Fox',cost:50,currency:'gems'},
{id:'dragon',icon:'🐲',name:'Dragon',cost:90,currency:'gems'},
{id:'detective',icon:'🕵️',name:'Detective',cost:100,currency:'coins'},
{id:'diver',icon:'🤿',name:'Diver',cost:100,currency:'coins'},
{id:'hero',icon:'🦸',name:'Superhero',cost:60,currency:'gems'}
];
const blank=()=>({version:1,gems:0,coins:0,xp:0,claims:{},owned:['explorer'],equipped:'explorer',rev:0});
function milestones(w,s){
 const out=[];if(!s||typeof s!=='object')return out;
 function add(id,level,boss=false){out.push({key:w.id+':'+id+':'+level,gems:(level===100?5:10)*(boss?2:1),coins:(level===100?25:50)*(boss?2:1),xp:(level===100?25:50)*(boss?2:1)})}
 for(const id of w.ids){
  if(w.result){const rows=Array.isArray(s.results)?s.results.filter(r=>r.game===w.game&&r.skill===id&&Number.isInteger(r.correct)&&Number.isInteger(r.total)&&typeof r.setId==='string'&&r.total>=1&&r.total<=60&&r.correct>=0&&r.correct<=r.total&&(w.id==='journal'?(id.startsWith('treasure-island-')?r.setId==='treasure-quiz-v1':!r.setId.startsWith('treasure-')):(r.total===15&&r.setId==='round-v1'))&&Number.isInteger(r.assisted)&&r.assisted===0&&Number.isSafeInteger(r.finishedAt)):[];for(const level of [80,100]){const earned=rows.filter(r=>r.correct*100>=r.total*level).sort((a,b)=>a.finishedAt-b.finishedAt)[0];if(earned){add(id,level);out[out.length-1].at=earned.finishedAt;}}continue;}
  if(w.id==='ela'&&s.comicCases?.[id]===true){add(id,80,id==='boss');const n=s.best?.[id];if(n===100)add(id,100,id==='boss');continue;}
  if(w.id==='cell'){if(Array.isArray(s.crystals)&&s.crystals.includes(id))add(id,80,id==='boss');continue;}
  if(w.id==='battle'){const logs=[...(Array.isArray(s.battleRecords)?s.battleRecords:[]),...(Array.isArray(s.recentBattles)?s.recentBattles:[])];if(logs.some(r=>String(r.stage)===id&&r.won===true&&r.completed>=3&&r.firstTotal>=3))add(id,80);continue;}
  if(w.id==='food'){const seen=new Set((Array.isArray(s.math)?s.math:[]).filter(r=>r.topic===id&&r.ok===true&&typeof r.prompt==='string').map(r=>r.prompt));if(seen.size>=3)add(id,80);continue;}
  const n=s.best?.[id];if(typeof n==='number'&&n>=80&&n<=100)add(id,80,id==='boss'||(w.id==='bomb'&&id.endsWith(':boss')));if(n===100)add(id,100,id==='boss'||(w.id==='bomb'&&id.endsWith(':boss')));
 }
 return out;
}
function apply(wallet,sources){const n=JSON.parse(JSON.stringify(wallet));for(const {world,state} of sources){for(const m of milestones(world,state)){if(n.claims[m.key]===true)continue;n.claims[m.key]=true;const marker=m.key.slice(world.id.length+1),at=m.at??state?.ny2027Rewards?.[marker],mult=g.NLWNewYearRewards?.active(at)&&Number.isFinite(at)?2:1;n.gems+=m.gems*mult;n.coins+=m.coins*mult;n.xp+=m.xp;}if(['math','history','literature','science','ela'].includes(world.id)&&Array.isArray(state?.owned)){for(const it of catalog){if(state.owned.includes(it.icon)&&!n.owned.includes(it.id))n.owned.push(it.id)}}}return n;}
function buy(wallet,id){const it=catalog.find(x=>x.id===id);if(!it)throw Error('Vật phẩm không tồn tại');const n=JSON.parse(JSON.stringify(wallet));if(!n.owned.includes(id)){if(n[it.currency]<it.cost)throw Error('Chưa đủ '+it.currency);n[it.currency]-=it.cost;n.owned.push(id)}n.equipped=id;return n;}
g.NLWMarketCore={worlds,catalog,blank,milestones,apply,buy};
})(globalThis);
