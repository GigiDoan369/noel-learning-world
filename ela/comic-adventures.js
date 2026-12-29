(()=>{'use strict';
const $=id=>document.getElementById(id),M=window.MK,dlg=$('worldDialog'),body=$('worldDialogContent');
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const cases=window.NLW_ELA_DATA.cases;
const sceneIndex={door:0,witness:1,gate:2,lantern:3,press:4,book:5,report:6,clock:7};
function scene(data,solved){const i=sceneIndex[data.icon];return '<div class="cartoon-frame cartoon-'+i+'" role="img" aria-label="Noel and Professor Pencil investigate '+data.prop.toLowerCase()+'"></div>'+(solved?'<span class="cartoon-fixed">FIXED!</span>':'');}
const norm=s=>s.toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
const shuffled=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let generation=0;
function open(i){
 if(window.MKBusy)return;const data=cases[i],zone=M.zones[i],id=zone[0];if(!data)return;
 const run=++generation;body.replaceChildren();dlg.classList.add('comic-mission');let opening=true;
 const wrap=e('div',undefined,'cm-shell');body.append(wrap);let step=0;const missed=new Set();body.scrollTop=0;
 function turn(change,reverse=false){const update=()=>{if(run!==generation||!dlg.open)return;change();draw();body.scrollTop=0};if(window.ELAPageTurn)window.ELAPageTurn(wrap,update,{reverse});else update()}
 function draw(){
 if(run!==generation||(!dlg.open&&!opening))return;wrap.replaceChildren();
 const header=e('div',undefined,'row');header.append(e('h2',data.title),e('span','Mission '+(Math.min(step+1,data.steps.length))+' / '+data.steps.length,'cm-step'));wrap.append(header);
 const strip=e('div',undefined,'cm-strip'),pic=e('div',undefined,'cm-scene'+(step===data.steps.length?' cm-unlocked':'')),bubble=e('div',undefined,'cm-dialogue');pic.innerHTML=scene(data,step===data.steps.length);bubble.append(e('b',step===data.steps.length?'Noel: CASE CLOSED!':'Case '+(i+1)),e('p',step===data.steps.length?'We fixed it!':data.steps[step].say));strip.append(pic,bubble);wrap.append(strip);
 const task=e('div',undefined,'cm-task');wrap.append(task);
 if(step===data.steps.length){
 const saved=M.saveComicCase(id);task.classList.add('cm-solved');task.append(e('h3',saved?'Adventure solved!':'Adventure solved on this screen'),e('p','Adventure completion is separate from exam marks.'));
 window.NLWReview?.mount(task,[...missed].map(j=>{const q=data.steps[j];return {question:q.task,context:q.source,answer:q.kind==='evidence'?q.correct.map(i=>q.lines[i]).join('\n'):q.kind==='build'?q.parts.join(' '):q.answer?.join(' / '),why:q.after};}),{mode:'ela'});const row=e('div',undefined,'row'),back=e('button','Back to the trail','primary'),again=e('button','Play again'),review=e('button','Exam practice');back.onclick=()=>dlg.close();again.onclick=()=>turn(()=>{step=0;missed.clear()},true);review.onclick=()=>{dlg.close();M.openQuest(i)};row.append(back,again,review);task.append(row);return;
 }
 if(step===0)task.append(e('p',data.intro,'cm-caption'));
 const q=data.steps[step];task.append(e('h3',q.task));const status=e('p','','cm-status');status.setAttribute('aria-live','polite');const check=e('button','Check clue','primary'),next=e('button','Use clue →','primary'),hint=e('button','Ask Professor Pencil');next.hidden=true;check.disabled=true;let solved=false;
 const actions=e('div',undefined,'row');actions.append(check,hint,next);
 const success=()=>{if(solved)return;solved=true;task.classList.add('cm-solved');pic.classList.add('cm-unlocked');status.textContent='BAM! '+q.after;check.hidden=true;hint.hidden=true;next.hidden=false;task.querySelectorAll('input,button.cm-chip,button.cm-line,button.cm-placed').forEach(b=>b.disabled=true)};
 const fail=()=>{missed.add(step);status.textContent='Not yet! '+q.hint};hint.onclick=()=>{missed.add(step);status.textContent=q.hint};next.onclick=()=>{if(solved)turn(()=>{step++})};
 if(q.kind==='type'){const input=e('input');input.placeholder='Type the missing word';input.setAttribute('aria-label',q.task);input.autocomplete='off';input.oninput=()=>{check.disabled=!input.value.trim()};input.onkeydown=ev=>{if(ev.key==='Enter'&&!check.disabled&&!solved)check.click()};task.append(input);check.onclick=()=>q.answer.includes(norm(input.value))?success():fail()}
 if(q.kind==='evidence'){
 const article=e('div',undefined,'cm-text cm-markable'),picked=new Set();
 const segments=q.lines.map((line,j)=>({line,j,at:q.source.indexOf(line)})).sort((a,b)=>a.at-b.at);let cursor=0;
 function mark(line,j){const b=e('button',line,'cm-line');b.setAttribute('aria-pressed','false');b.onclick=()=>{if(solved)return;if(picked.has(j))picked.delete(j);else picked.add(j);b.setAttribute('aria-pressed',String(picked.has(j)));check.disabled=picked.size!==q.correct.length};return b}
 if(segments.some(x=>x.at<0)){article.textContent=q.source;const list=e('div',undefined,'cm-evidence');q.lines.forEach((line,j)=>list.append(mark(line,j)));task.append(article,list)}
 else{task.append(e('small','Tap the evidence directly in the passage.','cm-caption'));for(const item of segments){article.append(document.createTextNode(q.source.slice(cursor,item.at)),mark(item.line,item.j));cursor=item.at+item.line.length}article.append(document.createTextNode(q.source.slice(cursor)));task.append(article)}
 check.onclick=()=>picked.size===q.correct.length&&q.correct.every(j=>picked.has(j))?success():fail();
 }
 if(q.kind==='build'){
 const bank=e('div',undefined,'cm-chips'),slot=e('div',undefined,'cm-slot'),placed=[];slot.setAttribute('aria-label','Sentence construction area');let ghost=null,drag=null;const chips=shuffled(q.parts.map((t,j)=>({t,j})));
 function clean(){ghost?.remove();ghost=null;drag=null;slot.classList.remove('cm-over')}
 function add(j){if(solved||placed.includes(j))return;placed.push(j);refresh()}
 function refresh(){slot.replaceChildren();if(!placed.length)slot.append(e('span','Drop or tap words here…','muted'));placed.forEach((j,k)=>{const b=e('button',q.parts[j],'cm-placed');b.onclick=()=>{placed.splice(k,1);refresh()};slot.append(b)});bank.querySelectorAll('button').forEach(b=>b.disabled=placed.includes(+b.dataset.j));check.disabled=placed.length!==q.parts.length}
 chips.forEach(({t,j})=>{const b=e('button',t,'cm-chip');b.dataset.j=j;b.onclick=ev=>{if(ev.detail===0)add(j)};b.onpointerdown=ev=>{if(solved||b.disabled||!ev.isPrimary||ev.button!==0)return;ev.preventDefault();b.setPointerCapture(ev.pointerId);drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,moved:false}};
 b.onpointermove=ev=>{if(drag?.id!==ev.pointerId)return;if(!drag.moved&&Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>6){drag.moved=true;ghost=e('div',t,'cm-ghost');dlg.append(ghost)}if(ghost){ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';const r=slot.getBoundingClientRect();slot.classList.toggle('cm-over',ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)}};
 b.onpointerup=ev=>{if(drag?.id!==ev.pointerId)return;const moved=drag.moved,r=slot.getBoundingClientRect(),hit=ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom;clean();if(!moved||hit)add(j)};b.onpointercancel=clean;b.onlostpointercapture=clean;bank.append(b)});
 const clear=e('button','Clear sentence');clear.onclick=()=>{if(!solved){placed.length=0;refresh()}};task.append(bank,slot,clear);refresh();check.onclick=()=>placed.every((j,k)=>j===k)?success():fail();
 }
 task.append(status,actions);
 const row=e('div',undefined,'row'),review=e('button','Exam practice instead');review.onclick=()=>{if(confirm('Leave this adventure and open exam practice?')){dlg.close();M.openQuest(i)}};row.append(review);wrap.append(row);
 }
 draw();const heading=wrap.querySelector('h2');if(window.ELAOpenDialog)window.ELAOpenDialog(dlg,heading);else if(!dlg.open)dlg.showModal();opening=false;body.scrollTop=0;
}
dlg.addEventListener('close',()=>{if(!dlg.classList.contains('comic-mission')||dlg.open)return;generation++;dlg.classList.remove('comic-mission');dlg.querySelectorAll('.cm-ghost').forEach(n=>n.remove());if(!$('home').classList.contains('hidden'))M.refreshMap()});
window.ELAComic={open};
})();