(()=>{'use strict';
const $=id=>document.getElementById(id),M=window.MK,dlg=$('worldDialog'),body=$('worldDialogContent');
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const passage=(z,i)=>M.zones[z][4][i][0].split('\n\n').slice(0,-1).join('\n\n');
const type=(say,task,answer,hint,after)=>({kind:'type',say,task,answer,hint,after});
const evidence=(say,task,source,lines,correct,hint,after)=>({kind:'evidence',say,task,source,lines,correct,hint,after});
const build=(say,task,parts,hint,after)=>({kind:'build',say,task,parts,hint,after});
const cases=[
 {title:'Word Laboratory',prop:'DOOR',icon:'door',intro:'The Evil Typo jammed the lab door. Repair the meaning locks!',steps:[
 type('Professor Pencil: Look! The door is ajar. A narrow strip of light escapes.','Type the word from the dialogue that means slightly open.',['ajar'],'The word starts with A.','CLICK! The first lock opens.'),
 evidence('Noel: The harbour is deserted. I need proof.','Tap the exact clue that shows the harbour is deserted.','The harbour was deserted: not a single boat or person could be seen.',['The harbour was deserted','not a single boat or person could be seen'],[1],'Find the part that explains what deserted looks like.','The clue scanner lights up.'),
 build('Professor Pencil: Our message was shredded!','Rebuild the sentence that describes a tired walk.',['She','trudged','home.'],'Start with the person, then the action.','BAM! The lab door is open!')]},
 {title:'Reading Alley',prop:'WITNESS FILE',icon:'witness',intro:'Two witnesses need help. Gather evidence before writing the case report.',steps:[
 evidence('Ivo: I have to speak in front of everyone!','Tap TWO actions that most clearly suggest nervousness.','Ivo checked the clock three times, rubbed his palms and rehearsed his first sentence.',['checked the clock three times','rubbed his palms','rehearsed his first sentence'],[0,1],'Repeated clock-checking and rubbing palms suggest anxiety most directly.','Noel adds two clues to his notebook.'),
 type('Noel: Ivo keeps checking the time and rubbing his palms.','Complete the inference: Ivo feels ___.',['nervous','anxious','worried','uneasy'],'Name a feeling supported by the clues.','The witness file is updated.'),
 build('Lina: I can do it myself… although I secretly hope someone will help.','Rebuild the detective’s note.',['Her words','hide','her wish','for support.'],'Start with what she says; finish with what she wants.','CASE FILE COMPLETE!')]},
 {title:'Symbol Tower',prop:'GATE',icon:'gate',intro:'A locked gate appears whenever a character feels excluded. Repair the story symbols.',steps:[
 type('Professor Pencil: The wind whispered through the trees.','Name the technique that gives the wind a human action.',['personification'],'It starts with person-.','The tower’s wind-powered wheel spins!'),
 build('Noel: The gate opens when the group welcomes her.','Rebuild the meaning of the gate.',['The gate','symbolizes','barriers','to belonging.'],'The gate stands for something beyond itself.','The gate lifts.'),
 build('Professor Pencil: A story begins with the ending, then returns to the previous morning.','Reassemble the note explaining the effect.',['The time shift','creates curiosity','about how','the ending happened.'],'Begin with the technique, then its effect.','The tower bell rings!')]},
 {title:'Fiction Archive',prop:'LANTERN',icon:'lantern',intro:'Mira’s missing lantern is the next case. Read the original story and collect real evidence.',steps:[
 evidence('Noel: Mira accused Theo. Find the clue that changes the case.','Tap the detail that reveals who actually had the screw.',passage(3,0),['Yesterday, she had blamed Theo for losing a brass screw','Now she found the screw in her coat.','A faint trail of wet footprints led towards the pier.'],[1],'Find where the missing screw was discovered.','The notebook records the contradiction.'),
 evidence('Professor Pencil: Theo might be a hero, not a thief.','Tap the detail that demonstrates Theo helping someone.',passage(3,0),['On the bench lay a folded note','Theo was holding the lantern above a broken step, guiding a fisherman safely ashore.','Together, they carried the lantern home.'],[1],'Find the action that directly helps the fisherman.','The lantern is found!'),
 build('Noel: Mira admits her mistake and the friends carry the lantern home.','Rebuild a claim about her development.',['Mira grows','by accepting','responsibility','for her mistake.'],'A claim explains how a character changes.','The lantern shines again!')]},
 {title:'Harbour Gazette',prop:'PRINTING PRESS',icon:'press',intro:'The newspaper is missing its evidence. Repair the report before publication.',steps:[
 evidence('Editor: We need proof that interest in the repair corner increased.','Tap the sentence containing the two visit counts.',passage(4,0),['Visitors can bring broken toys, torn bags and simple household objects.','The staff recorded 80 visits in the first month and 128 in the second.','The room will need better lighting and two sturdy tables.'],[1],'Find the numbers for both months.','The evidence goes into the newspaper.'),
 evidence('Noel: The editor cannot claim that everyone agrees.','Tap the exact sentence that acknowledges the survey limitation.',passage(4,0),['The figures are promising, but a survey of 50 people cannot represent every resident.','The library should test the new location for one month before making a permanent decision.','Last term, the harbour library opened a free repair corner.'],[0],'Look for the sentence that says the sample cannot represent everyone.','The headline is corrected.'),
 build('Professor Pencil: Print a balanced recommendation!','Put the headline back in order.',['The library','should test','the new location','before deciding permanently.'],'A recommendation says what should happen.','EXTRA! The newspaper is printed.')]},
 {title:'Secret Library',prop:'BOOK VAULT',icon:'book',intro:'Recover the missing annotation labels. Use the actual novels for your evidence.',steps:[
 build('Librarian: In Holes, Chapter 11, Stanley likes being called Caveman because he feels accepted.','Restore the theme label.',['The nickname','reveals','the need','for belonging.'],'Connect acceptance with belonging.','The first book is filed.'),
 build('Professor Pencil: An annotation needs more than a page number.','Build an annotation checklist.',['Character action','+ accurate evidence','+ interpretation'],'Start with the action, then evidence, then explain.','The second book is filed.'),
 type('Noel: I need to connect an extract to a specific event elsewhere in the novel.','Type the literary term for a broader recurring idea.',['theme'],'It starts with T.','The library vault opens!')]},
 {title:'Writing HQ',prop:'REPORT',icon:'report',intro:'The Evil Typo tore up the detective’s report. Rebuild it in the right order.',steps:[
 build('Professor Pencil: An academic essay has four main parts in this exercise.','Assemble the report outline.',['Introduction','Body paragraph 1','Body paragraph 2','Conclusion'],'Introduce, develop twice, then conclude.','The report’s outline is restored.'),
 build('Noel: My report about Mira needs CER.','Put the three sentence cards into CER order.',['Mira becomes more responsible.','She admits she was wrong and returns the screw.','Her apology shows she accepts the consequences of her accusation.'],'Claim, Evidence, Reasoning.','The argument is repaired.'),
 type('Professor Pencil: Claim and Evidence are ready. What does the R stand for?','Type the missing part of CER.',['reasoning'],'It explains why the evidence supports the claim.','The report is stamped CASE CLOSED!')]},
 {title:'Evil Typo’s Hideout',prop:'CLOCK',icon:'clock',intro:'The final mystery! Restore the clock and recover the missing garden report.',steps:[
 evidence('Noel: Eli hid the key. Find the line showing he takes responsibility.', 'Tap the admission that explains the mistake.',passage(7,0),['When the clock tower fell silent, everyone blamed the storm.','“I forgot to lock the mechanism,” he admitted.','By noon, the bell rang.'],[1],'Find Eli’s own admission.','The clock mechanism starts moving.'),
 evidence('Professor Pencil: The garden plan needs measurable evidence.','Tap the sentence with BOTH temperature readings.',passage(7,2),['The open courtyard was 36 °C, while the area beneath a tree was 29 °C.','Some teachers worry that watering and maintenance will require time.','The measurements were taken on only one day'],[0],'Find the two measured temperatures.','The garden report is recovered.'),
 build('Noel: We must not overstate what a single day of data proves.','Rebuild the final recommendation.',['A small trial','is worth considering,','but more readings','are needed.'],'Support the trial while acknowledging uncertainty.','BAM! The Evil Typo has been foiled!')]}
];
const art={
 door:'<path d="M180 110V24H260V110Z" fill="#69bde5"/><path d="M193 110V34H248V110" fill="#f4d642"/><circle cx="239" cy="73" r="4"/>',
 witness:'<circle cx="218" cy="41" r="24" fill="#f2c58c"/><path d="M190 110V83q28-30 56 0v27" fill="#69bde5"/><path d="M207 39h2m18 0h2m-20 14q10-7 19 0" fill="none"/>',
 gate:'<path d="M174 108V25h15v83m62 0V25h15v83M189 46h62m-62 48h62m-49-48v48m18-48v48m18-48v48" fill="none" stroke-width="7"/>',
 lantern:'<path d="M190 37h58l-8 68h-42Z" fill="#f4d642"/><path d="M185 37h68l-12-16h-44Z" fill="#e95145"/><path d="M203 39q18-40 33 0" fill="none"/>',
 press:'<rect x="172" y="48" width="96" height="62" rx="4" fill="#69bde5"/><path d="M190 20h58v63h-58z" fill="#fff"/><path d="M199 34h39m-39 12h39m-39 12h26"/>',
 book:'<path d="M171 30q25-9 49 12 24-21 49-12v65q-25-10-49 8-24-18-49-8Z" fill="#fff"/><path d="M220 42v61m-37-47 25 6m-25 12 25 6m24-18 25-6m-25 24 25-6"/>',
 report:'<path d="M189 18h62v94h-62Z" fill="#fff"/><path d="M201 34h37m-37 15h37m-37 15h37m-37 15h25"/><path d="M250 79l22-40 8 4-22 40-10 5Z" fill="#f4d642"/>',
 clock:'<circle cx="220" cy="65" r="46" fill="#fff"/><path d="M220 28v37l27 14" fill="none" stroke-width="6"/><circle cx="220" cy="65" r="5" fill="#e95145"/>'
};
function scene(data,solved){return '<svg viewBox="0 0 300 135" aria-hidden="true"><rect width="300" height="135" fill="none"/><g stroke="#252525" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M18 116h264" fill="none"/><g transform="translate(0 2)"><path d="M54 83l-4 29m20-29 8 29" stroke-width="9"/><path d="M43 113h14m15 0h14" stroke-width="7"/><path d="M42 62q20-11 40 0l-6 25H48Z" fill="#69bde5"/><path d="M42 65l-13 18m53-18 17-7" fill="none"/><circle cx="62" cy="35" r="26" fill="#f2c58c"/><path d="M36 31q-4-33 26-31 28 1 28 31L73 15l-9 9-9-12-11 20Z" fill="#252525"/><path d="M38 30q-22 5-14 19l15-8" fill="#252525"/><circle cx="53" cy="35" r="2"/><circle cx="73" cy="35" r="2"/><path d="M54 46q9 9 18 0" fill="none"/></g><g transform="translate(115 25) rotate(10)"><path d="M0 10h22v63L11 91 0 73Z" fill="#f4d642"/><path d="M0 10V0h22v10" fill="#e95145"/><path d="M0 73h22l-11 18Z" fill="#f2c58c"/><circle cx="6" cy="29" r="3" fill="#fff"/><circle cx="16" cy="29" r="3" fill="#fff"/><path d="M6 40q5 5 10 0" fill="none"/></g><g class="cm-object">'+art[data.icon]+'</g></g><text x="220" y="130" font-family="Arial,sans-serif" font-weight="900" font-size="10" text-anchor="middle">'+(solved?'FIXED!':data.prop)+'</text></svg>'}
const norm=s=>s.toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
const shuffled=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let generation=0;
function open(i){
 if(window.MKBusy)return;const data=cases[i],zone=M.zones[i],id=zone[0];if(!data)return;
 const run=++generation;body.replaceChildren();dlg.classList.add('comic-mission');if(!dlg.open)dlg.showModal();
 const wrap=e('div',undefined,'cm-shell');body.append(wrap);let step=0;
 function draw(){
 if(run!==generation||!dlg.open)return;wrap.replaceChildren();
 const header=e('div',undefined,'row');header.append(e('h2',data.title),e('span','Mission '+(Math.min(step+1,data.steps.length))+' / '+data.steps.length,'cm-step'));wrap.append(header);
 const strip=e('div',undefined,'cm-strip'),pic=e('div',undefined,'cm-scene'+(step===data.steps.length?' cm-unlocked':'')),bubble=e('div',undefined,'cm-dialogue');pic.innerHTML=scene(data,step===data.steps.length);bubble.append(e('b',step===data.steps.length?'Noel: CASE CLOSED!':'Case '+(i+1)),e('p',step===data.steps.length?'We fixed it!':data.steps[step].say));strip.append(pic,bubble);wrap.append(strip);
 const task=e('div',undefined,'cm-task');wrap.append(task);
 if(step===data.steps.length){
 const saved=M.saveComicCase(id);task.classList.add('cm-solved');task.append(e('h3',saved?'Adventure solved!':'Adventure solved on this screen'),e('p','Adventure completion is separate from exam marks.'));
 const row=e('div',undefined,'row'),back=e('button','Back to the trail','primary'),again=e('button','Play again'),review=e('button','Exam practice');back.onclick=()=>{dlg.close();M.refreshMap()};again.onclick=()=>{step=0;draw()};review.onclick=()=>{dlg.close();M.openQuest(i)};row.append(back,again,review);task.append(row);return;
 }
 if(step===0)task.append(e('p',data.intro,'cm-caption'));
 const q=data.steps[step];task.append(e('h3',q.task));const status=e('p','','cm-status');status.setAttribute('aria-live','polite');const check=e('button','Check clue','primary'),next=e('button','Use clue →','primary'),hint=e('button','Ask Professor Pencil');next.hidden=true;check.disabled=true;let solved=false;
 const actions=e('div',undefined,'row');actions.append(check,hint,next);
 const success=()=>{if(solved)return;solved=true;task.classList.add('cm-solved');pic.classList.add('cm-unlocked');status.textContent='BAM! '+q.after;check.hidden=true;hint.hidden=true;next.hidden=false;task.querySelectorAll('input,button.cm-chip,button.cm-line,button.cm-placed').forEach(b=>b.disabled=true)};
 const fail=()=>{status.textContent='Not yet! '+q.hint};hint.onclick=()=>{status.textContent=q.hint};next.onclick=()=>{if(solved){step++;draw()}};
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
 draw();
}
dlg.addEventListener('close',()=>{if(!dlg.classList.contains('comic-mission')||dlg.open)return;generation++;dlg.classList.remove('comic-mission');dlg.querySelectorAll('.cm-ghost').forEach(n=>n.remove());if(!$('home').classList.contains('hidden'))M.refreshMap()});
window.ELAComic={open};
})();