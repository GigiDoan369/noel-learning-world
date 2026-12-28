import { englishProgramme as P } from './english-content.js?v=1';
const normal=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'');
export function matches(q,answer){return [q.answer,...(q.alternatives||[])].some(a=>normal(a)===normal(answer));}
const make=(tag,text,parent)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;};
export function mountEnglishProgramme({host='journal',islandNames=[]}={}){
 const root=document.createElement('dialog');root.className='nlw-english-programme';root.setAttribute('aria-labelledby','nlw-english-heading');document.body.append(root);
 const css=document.createElement('style');css.textContent=`
 .nlw-english-programme{box-sizing:border-box;width:min(760px,calc(100vw - 24px));max-width:100%;max-height:calc(100dvh - 24px);overflow:auto;background:#fff7e2;color:#302719;border:3px solid #68462b;border-radius:14px;padding:clamp(12px,4vw,24px);font:16px/1.55 Georgia,serif;box-shadow:5px 6px 0 #68462b;color-scheme:light}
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
 root.addEventListener('close',stop);
 const el=(tag,text,parent=root)=>make(tag,text,parent);
 const btn=(text,fn,parent=root)=>{const b=el('button',text,parent);b.type='button';b.addEventListener('click',fn);return b;};
 const row=()=>{const r=el('div');r.className='ep-row';return r;};
 const head=title=>{stop();root.replaceChildren();const h=el('h2',title);h.id='nlw-english-heading';btn('Close',()=>root.close());};
 const packs=host==='ela'?[P.ela]:P.packs;
 const label=(p,i)=>host==='journal'&&islandNames[i]?islandNames[i]+' · '+p.title:p.title;
 function menu(index){
  head(host==='ela'?'Detective Noel · Phase III':'Traveller’s Journal · PTNK 2030');
  el('p','Starter programme · B1–B2 activities now; B2–C2 expansion planned. New activities do not alter your Explore treasures, quiz, XP or account records.');
  if(index===null){for(const [i,p] of packs.entries())btn(label(p,i),()=>menu(i),row());}
  else {const p=packs[index];el('h3',label(p,index));const r=row();btn('Study',()=>study(p,index),r);btn('Practice',()=>practice(p,index),r);btn('Exam',()=>exam([p],index),r);btn('All skills',()=>menu(null),r);}
  if(host==='journal'){btn('Mixed mini exam',()=>exam(packs,null),row());const a=el('a','ELA · Language Use',row());a.href='../../ela/';}
  else {const a=el('a','Traveller’s Journal · Reading & Writing',row());a.href='../math-rabbit-hole/travellers-journal/';}
  const details=el('details');el('summary','Road to 2030',details);for(const [grade,level,goal] of P.roadmap)el('p',grade+' · '+level+' — '+goal,details);
 }
 function passage(p){const t=el('p',p.context);t.className='ep-passage';}
 function study(p,index){head('Study · '+p.title);el('p',p.study);passage(p);const q=p.items[0];el('h3','Worked example');el('p',q.prompt);el('p','Answer: '+q.answer+'\nWhy: '+q.why);const r=row();btn('Practice',()=>practice(p,index),r);btn('Back',()=>menu(index),r);}
 function field(q,parent){const group=el('fieldset',undefined,parent);el('legend',q.prompt,group);let get;
  if(q.options){for(const option of q.options){const lab=el('label',undefined,group),radio=el('input',undefined,lab);radio.type='radio';radio.name=q.id;radio.value=option;lab.append(document.createTextNode(option));}get=()=>group.querySelector('input:checked')?.value||'';}
  else{const input=el('input',undefined,group);input.type='text';input.className='ep-input';input.autocomplete='off';input.setAttribute('aria-label','Answer');get=()=>input.value;}
  return {get,lock:()=>group.querySelectorAll('input').forEach(n=>n.disabled=true)};
 }
 function result(q,answer,parent){const ok=matches(q,answer);const f=el('p',(ok?'Correct! ':answer?'Review this answer. ':'Not answered. ')+'\nAnswer: '+q.answer+'\n'+q.why,parent);f.className=ok?'ep-good':'ep-bad';f.setAttribute('role','status');return ok;}
 function practice(p,index){let i=0,score=0;function show(){head('Practice · '+p.title);if(i===p.items.length){el('p',score+' / '+p.items.length+' matched the answer key. Alternative valid answers can be reviewed manually.');btn('Back to skills',()=>menu(index));return;}passage(p);el('p',(i+1)+' / '+p.items.length);const q=p.items[i],f=field(q,root),r=row(),check=btn('Check',()=>{if(!f.get().trim())return;f.lock();check.disabled=true;if(result(q,f.get(),root))score++;next.disabled=false;},r),next=btn('Next',()=>{i++;show();},r);next.disabled=true;btn('Back',()=>menu(index),r);}show();}
 function exam(list,index){head('Mini Exam · '+(list.length===1?list[0].title:'Reading & Writing'));const count=list.reduce((n,p)=>n+p.items.length,0),minutes=Math.ceil(count*1.4);el('p',count+' questions · '+minutes+' minutes · practice-bank mini exam, not a full official PTNK paper. Explanations appear only after submission. Exact-key score; alternative written answers need manual review.');const clock=el('p','Time remaining: '+minutes+':00');clock.setAttribute('role','timer');const all=[];for(const p of list){el('h3',p.title);passage(p);for(const q of p.items)all.push({q,field:field(q,root)});}
  const footer=row();let finished=false;const done=btn('Submit exam',()=>{if(finished)return;finished=true;stop();const answers=all.map(x=>({...x,answer:x.field.get()}));head('Exam results');el('p',answers.filter(x=>matches(x.q,x.answer)).length+' / '+count+' · exact-key score');for(const x of answers){el('h3',x.q.prompt);el('p','Your answer: '+(x.answer||'—'));result(x.q,x.answer,root);}btn('Back to skills',()=>menu(index));root.scrollTop=0;},footer);
  const until=Date.now()+minutes*60000;timer=setInterval(()=>{const s=Math.max(0,Math.ceil((until-Date.now())/1000));clock.textContent='Time remaining: '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s)done.click();},250);
 }
 return {open(index=null){if(root.open)return;menu(Number.isInteger(index)&&index>=0&&index<packs.length?index:null);root.showModal();}};
}
