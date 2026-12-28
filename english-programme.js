import { englishProgramme as P } from './english-content.js?v=2';
const normal=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'');
export function matches(q,answer){return [q.answer,...(q.alternatives||[])].some(a=>normal(a)===normal(answer));}

/* Local, identity-scoped adaptive assessment. No Firestore/Studio writes. */
export function adaptivePlan(sets,history){
 const rows=Array.isArray(history)?history:[];
 const existing=rows.filter(r=>r&&sets.some(p=>p.id===r.setId)&&Number.isFinite(r.score)&&r.score>=0&&r.score<=100);
 const first=new Map();for(const r of existing)if(r.independent===true&&!first.has(r.setId))first.set(r.setId,r);
 const b1=sets.filter(p=>p.level==='B1');
 const passed=b1.filter(p=>(first.get(p.id)?.score??-1)>=80).length;
 const level=passed>=2?'B2':'B1';
 const eligible=sets.filter(p=>p.level===level);
 const next=eligible.find(p=>!first.has(p.id))||null;
 const last=existing.at(-1)||null;
 const action=last?(last.score<60?'foundation':last.score<80?'new-context':passed>=2?'advance':'confirm'):'start';
 return {level,passed,next,last,action,exhausted:!next};
}
function localAdaptiveIdentity(){
 let auth=null,ready=false;
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import('./firebase-config.js'),import('./shared-site-auth.js')]).then(async([a,f,_,{verifiedGoogleUser}])=>{
  const app=a.getApps().find(x=>x.name==='[DEFAULT]')||a.initializeApp(globalThis.MK_FIREBASE_CONFIG);
  auth=f.getAuth(app);await auth.authStateReady();ready=true;
  identity.verified=verifiedGoogleUser;
 }).catch(()=>{});
 const identity={verified:()=>false,scope(){if(!ready||!auth)return null;const u=auth.currentUser;if(!u||u.isAnonymous)return 'guest';return identity.verified(u)?'uid:'+u.uid:null;}};
 return identity;
}
function adaptiveSession(identity){
 const scope=identity.scope(),key=scope?'nlw:traveller-adaptive:v1:'+scope:null;
 let data={};let durable=!!key;
 try{if(key){const raw=JSON.parse(localStorage.getItem(key)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))data=raw;}}catch{durable=false;}
 const rows=skill=>Array.isArray(data[skill])?data[skill]:[];
 const label=()=>durable?(scope==='guest'?'Guest · saved on this device':'Google account · saved on this device'):'Session only · no cross-device sync';
 return {rows,label,record(skill,set,marks,independent){
  if(scope!==identity.scope())return {saved:false,changed:true};
  const score=Math.round(100*marks.filter(m=>m.ok).length/marks.length);
  const prior=rows(skill).some(r=>r.setId===set.id&&r.independent===true);
  const entry={setId:set.id,score,independent:independent&&!prior,at:new Date().toISOString(),missed:marks.filter(m=>!m.ok).map(m=>m.id)};
  // Never drop the first independent result when appending ordinary retries.
  const old=rows(skill);
  data={...data,[skill]:[...old,entry]};
  if(key&&durable){try{localStorage.setItem(key,JSON.stringify(data));}catch{durable=false;}}
  return {saved:durable,entry};
 }};
}

const make=(tag,text,parent)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;};
export function mountEnglishProgramme({host='journal',islandNames=[],inline=false,onExit=()=>{},onEnter=()=>{}}={}){
 const root=document.createElement(inline?'main':'dialog');root.className='nlw-english-programme';root.setAttribute('aria-labelledby','nlw-english-heading');document.body.append(root);if(inline){root.hidden=true;root.classList.add('ep-inline');}
 const css=document.createElement('style');css.textContent=`
 .nlw-english-programme{box-sizing:border-box;width:min(760px,calc(100vw - 24px));max-width:100%;max-height:calc(100dvh - 24px);overflow:auto;background:#fff7e2;color:#302719;border:3px solid #68462b;border-radius:14px;padding:clamp(12px,4vw,24px);font:16px/1.55 Georgia,serif;box-shadow:5px 6px 0 #68462b;color-scheme:light}
 .nlw-english-programme.ep-inline[hidden]{display:none!important}
 .nlw-english-programme.ep-inline{width:min(880px,100%);max-height:none;min-height:100dvh;margin:auto;overflow:visible;border:0;border-radius:0;padding:clamp(12px,4vw,26px) clamp(12px,4vw,26px) 100px;box-shadow:none;background:#f4e7c9}
 .ep-inline .ep-header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:2px solid #795329;padding:0 0 12px}
 .ep-inline .ep-header h2{flex:1;font-size:clamp(22px,5vw,32px)}
 .ep-inline .ep-passage{border:2px solid #795329;background:#fff9ea;border-radius:12px;box-shadow:3px 4px 0 #795329;padding:clamp(14px,4vw,24px);line-height:1.7;margin:16px 0}
 .ep-inline fieldset{border:2px solid #795329;background:#fff9ea;border-radius:12px;box-shadow:3px 4px 0 #795329;padding:16px;margin:18px 0}
 .ep-inline legend{font-size:clamp(17px,4.5vw,22px);padding:4px 6px;max-width:100%;overflow-wrap:anywhere}
 .ep-inline label{border:2px solid #795329;border-radius:9px;background:#fffdf5;padding:9px 12px;margin:8px 0;min-height:50px;cursor:pointer;font-weight:600}
 .ep-inline label:has(input:checked){background:#f3d996;outline:2px solid #795329}
 .ep-inline label:has(input:disabled):has(input:checked){cursor:default}
 .ep-inline button{box-shadow:2px 3px 0 #795329;font-weight:700}
 .ep-inline .ep-progress{width:100%;height:10px;accent-color:#9e6b31}
 .ep-inline .ep-good,.ep-inline .ep-bad{border:1px solid currentColor;border-radius:9px;padding:12px;background:#fffdf5}
 .nlw-english-programme::backdrop{background:#1b140f99}
 .nlw-english-programme h2,.nlw-english-programme h3{color:#302719;margin:8px 0;line-height:1.25;font-family:Georgia,serif}
 .nlw-english-programme p{margin:10px 0;white-space:pre-wrap}
 .nlw-english-programme button,.nlw-english-programme input,.nlw-english-programme select{box-sizing:border-box;font:inherit;color:#302719!important;background:#fffdf5!important;min-height:44px;border:2px solid #68462b;border-radius:9px;padding:8px 12px;max-width:100%;white-space:normal}
 .nlw-english-programme button{cursor:pointer}
 .nlw-english-programme button:focus-visible,.nlw-english-programme input:focus-visible{outline:3px solid #1764a0}
 .nlw-english-programme button:disabled{opacity:.55;cursor:default}
 .nlw-english-programme .ep-row{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
 .nlw-english-programme .ep-passage{background:#f3e6c9;padding:14px;border:1px solid #c5a977;border-radius:9px;white-space:pre-wrap}
 .nlw-english-programme .ep-input{display:block;width:100%;margin:8px 0}
 .nlw-english-programme fieldset{min-width:0;border:1px solid #c5a977;border-radius:9px;margin:12px 0;padding:12px}
 .nlw-english-programme legend{font-weight:bold;white-space:pre-wrap}
 .nlw-english-programme label{display:flex;gap:9px;align-items:center;min-height:44px}
 .nlw-english-programme input[type=radio]{min-height:auto;accent-color:#68462b}
 .nlw-english-programme .ep-good{color:#24612b}.nlw-english-programme .ep-bad{color:#943c24}
 `;document.head.append(css);
 let timer=null;
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;};
 root.addEventListener('close',stop); const close=()=>{stop();if(inline){root.hidden=true;onExit();}else root.close();};
 const el=(tag,text,parent=root)=>make(tag,text,parent);
 const btn=(text,fn,parent=root)=>{const b=el('button',text,parent);b.type='button';b.addEventListener('click',fn);return b;};
 const row=()=>{const r=el('div');r.className='ep-row';return r;};
 const head=title=>{stop();root.replaceChildren();const header=el('header');header.className='ep-header';btn(inline?'← Explore':'Close',close,header);const h=el('h2',title,header);h.id='nlw-english-heading';if(inline)window.scrollTo(0,0);};
 const packs=host==='ela'?[P.ela]:P.packs;
 const identity=host==='journal'?localAdaptiveIdentity():null;let adaptive=null;
 const plan=i=>adaptive&&P.adaptive?.[packs[i].id]?adaptivePlan(P.adaptive[packs[i].id],adaptive.rows(packs[i].id)):null;
 function pathway(i){const p=plan(i);if(!p)return;el('p',adaptive.label()+' · '+p.level+' · '+p.passed+'/2 distinct B1 assessments at 80% or above.');if(p.last)el('p','Last assessment: '+p.last.score+'% · '+({foundation:'Review foundational skills and missed questions.', 'new-context':'Practise in a different context.',advance:'B1 checkpoint reached; B2 is open.',confirm:'Confirm with another independent assessment.',start:'Start here.'}[p.action]||''));if(p.exhausted)el('p','No unseen assessment remains at this level. Review is available; more original sets are needed to continue independent mastery checks.');}
 function practiceFor(i){const p=plan(i),base=packs[i];if(!p?.last?.missed?.length)return base;const set=P.adaptive[base.id].find(x=>x.id===p.last.setId);const items=set?.items.filter(q=>p.last.missed.includes(q.id));return items?.length?{...set,items}:base;}
 function assessment(i){const p=plan(i);if(!p)return exam([packs[i]],i);if(!p.next){head('Assessment · '+packs[i].title);pathway(i);btn('Review mistakes',()=>practice(practiceFor(i),i));btn('Back to skills',()=>menu(i));return;}exam([p.next],i,true);}
 const label=(p,i)=>host==='journal'&&islandNames[i]?islandNames[i]+' · '+p.title:p.title;
 function menu(index){
  head(host==='ela'?'Detective Noel · Phase III':'Traveller’s Journal · PTNK 2030');
  el('p',host==='journal'?'Adaptive pilot · B1 to B2. Two distinct first assessments at 80% unlock the next level. Results stay on this device; no cloud sync yet.':'Starter programme · B1–B2 activities now; B2–C2 expansion planned.');
  if(index===null){for(const [i,p] of packs.entries())btn(label(p,i),()=>menu(i),row());}
  else {const p=packs[index];el('h3',label(p,index));pathway(index);const r=row();btn('Study',()=>study(p,index),r);btn('Practice',()=>practice(practiceFor(index),index),r);btn('Exam',()=>assessment(index),r);btn('All skills',()=>menu(null),r);}
  if(host==='journal'){btn('Mixed mini exam',()=>exam(packs,null),row());const a=el('a','ELA · Language Use',row());a.href='../../ela/';}
  else {const a=el('a','Traveller’s Journal · Reading & Writing',row());a.href='../math-rabbit-hole/travellers-journal/';}
  const details=el('details');el('summary','Road to 2030',details);for(const [grade,level,goal] of P.roadmap)el('p',grade+' · '+level+' — '+goal,details);
 }
 function passage(p){const t=el('p',p.context);t.className='ep-passage';}
 function study(p,index){head('Study · '+p.title);el('p',p.study);passage(p);const q=p.items[0];el('h3','Worked example');el('p',q.prompt);el('p','Answer: '+q.answer+'\nWhy: '+q.why);const r=row();btn('Practice',()=>practice(practiceFor(index),index),r);btn('Back',()=>menu(index),r);}
 function field(q,parent){const group=el('fieldset',undefined,parent);el('legend',q.prompt,group);let get;
  if(q.options){for(const option of q.options){const lab=el('label',undefined,group),radio=el('input',undefined,lab);radio.type='radio';radio.name=q.id;radio.value=option;lab.append(document.createTextNode(option));}get=()=>group.querySelector('input:checked')?.value||'';}
  else{const input=el('input',undefined,group);input.type='text';input.className='ep-input';input.autocomplete='off';input.setAttribute('aria-label','Answer');get=()=>input.value;}
  return {get,lock:()=>group.querySelectorAll('input').forEach(n=>n.disabled=true)};
 }
 function result(q,answer,parent){const ok=matches(q,answer);const f=el('p',(ok?'Correct! ':answer?'Review this answer. ':'Not answered. ')+'\nAnswer: '+q.answer+'\n'+q.why,parent);f.className=ok?'ep-good':'ep-bad';f.setAttribute('role','status');return ok;}
 function practice(p,index){let i=0,score=0;function show(){head('Practice · '+p.title);if(i===p.items.length){el('p',score+' / '+p.items.length+' matched the answer key. Alternative valid answers can be reviewed manually.');btn('Back to skills',()=>menu(index));return;}const meter=el('progress');meter.className='ep-progress';meter.max=p.items.length;meter.value=i;meter.setAttribute('aria-label','Practice progress');el('p','Question '+(i+1)+' / '+p.items.length+' · '+score+' correct');passage(p);const q=p.items[i],f=field(q,root),r=row(),check=btn('Check',()=>{if(!f.get().trim())return;f.lock();check.disabled=true;if(result(q,f.get(),root))score++;meter.value=i+1;next.disabled=false;},r),next=btn('Next',()=>{i++;show();},r);next.disabled=true;btn('Back',()=>menu(index),r);}show();}
 function exam(list,index,independent=false){head('Mini Exam · '+(list.length===1?list[0].title:'Reading & Writing'));const count=list.reduce((n,p)=>n+p.items.length,0),minutes=Math.ceil(count*1.4);el('p',count+' questions · '+minutes+' minutes · practice-bank mini exam, not a full official PTNK paper. Explanations appear only after submission. Exact-key score; alternative written answers need manual review.');const clock=el('p','Time remaining: '+minutes+':00');clock.setAttribute('role','timer');const all=[];for(const p of list){el('h3',p.title);passage(p);for(const q of p.items)all.push({q,field:field(q,root)});}
  const footer=row();let finished=false;const done=btn('Submit exam',()=>{if(finished)return;finished=true;stop();const answers=all.map(x=>({...x,answer:x.field.get()}));const recorded=independent&&adaptive?adaptive.record(packs[index].id,list[0],answers.map(x=>({id:x.q.id,ok:matches(x.q,x.answer)})),true):null;head('Exam results');if(recorded){if(recorded.changed)el('p','Account changed during this assessment; no result was saved.');else{el('p',recorded.saved?'Assessment saved on this device.':'Assessment kept in this session only.');pathway(index);}}el('p',answers.filter(x=>matches(x.q,x.answer)).length+' / '+count+' · exact-key score');for(const x of answers){el('h3',x.q.prompt);el('p','Your answer: '+(x.answer||'—'));result(x.q,x.answer,root);}btn('Back to skills',()=>menu(index));root.scrollTop=0;},footer);
  const until=Date.now()+minutes*60000;timer=setInterval(()=>{const s=Math.max(0,Math.ceil((until-Date.now())/1000));clock.textContent='Time remaining: '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s)done.click();},250);
 }
 return {open(index=null,mode=null){if(inline?!root.hidden:root.open)return;const valid=Number.isInteger(index)&&index>=0&&index<packs.length?index:null;if(identity)adaptive=adaptiveSession(identity);if(inline){root.hidden=false;onEnter();}if(valid!==null&&mode==='study')study(packs[valid],valid);else if(valid!==null&&mode==='practice')practice(practiceFor(valid),valid);else if(valid!==null&&mode==='exam')assessment(valid);else menu(valid);if(!inline)root.showModal();else{window.scrollTo(0,0);root.querySelector('h2')?.setAttribute('tabindex','-1');root.querySelector('h2')?.focus({preventScroll:true});}}};
}
